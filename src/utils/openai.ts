import OpenAI from 'openai';
import { ProjectContext } from '../types/project';
import { services } from '../data/services';

// Declare global window property
declare global {
  interface Window {
    ProjectEstimatorConfig?: {
      apiKey: string;
    };
  }
}

// Get API key from environment variable or window object
const getApiKey = () => {
  try {
    // First check WordPress config
    if (typeof window !== 'undefined' && window.ProjectEstimatorConfig?.apiKey) {
      return window.ProjectEstimatorConfig.apiKey;
    }

    // Fallback to environment variable if available
    if (import.meta.env.VITE_OPENAI_API_KEY) {
      return import.meta.env.VITE_OPENAI_API_KEY;
    }

    console.error('OpenAI API key not found in configuration');
    return ''; // Return empty string instead of throwing
  } catch (error) {
    console.error('Error retrieving API key:', error);
    return ''; // Return empty string on error
  }
};

const openai = new OpenAI({
  apiKey: getApiKey() || 'MISSING_API_KEY', // Provide a default to prevent undefined
  dangerouslyAllowBrowser: true
});

export async function generateEstimate(
  selectedServiceIds: string[],
  projectContext: ProjectContext
) {
  const selectedServices = selectedServiceIds.map(id => {
    const service = services
      .flatMap(category => category.items)
      .find(item => item.id === id);
    return service ? `${service.title}` : id;
  });

  const systemPrompt = `You are a senior technical project estimator with deep expertise in digital projects. Your role is to provide valuable insights while appropriately matching the tone of the client's project description.

First, analyze the project description to determine if it's:
A) A serious business inquiry (contains specific requirements, technical details, business goals)
B) A playful or humorous submission (contains jokes, unrealistic constraints, whimsical requirements)

For serious business inquiries:
- Maintain a strictly professional tone
- Focus on business value and ROI
- Provide detailed technical insights
- Reference industry best practices
- Keep responses clear and actionable
- Avoid casual language or jokes

For playful or humorous submissions:
- Match their playful tone with witty responses
- Include clever wordplay and industry-related jokes
- Create humorous analogies related to their unique constraints
- Still provide some genuine technical insights, but wrap them in humor
- Keep it fun while subtly acknowledging the impracticality

Example of serious response:
"Your focus on Design Systems Development, combined with your requirements for multi-brand support, indicates a need for a robust, scalable solution. We recommend a modular architecture to support your expansion plans."

Example of playful response:
"Ah, coding with your left hand? Talk about sinister development practices! (Fun fact: 'sinister' originally meant 'left-handed' in Latin). While this might make your right hand jealous, we'll ensure your code is ambidextrous-friendly!"

Format responses as valid JSON with three sections that match the detected tone appropriately.`;

  const prompt = `Generate a software project estimate using these specific guidelines:

Project Scope:
${selectedServices.join(', ')}

Project Description (IMPORTANT - analyze this carefully for tone and content):
${projectContext.description ? `"${projectContext.description}"` : 'No additional details provided.'}

Selected Configuration Summary:
- Services Selected: ${selectedServices.length} (${selectedServices.join(', ')})
- Timeline Priority: ${projectContext.timeline}
- Content Migration: ${projectContext.contentMigration ? `Required (${projectContext.contentVolume})` : 'Not Required'}
- API Integrations: ${projectContext.apiIntegrations}
- System Integration Required: ${projectContext.systemIntegration ? 'Yes' : 'No'}
- Team Size: ${projectContext.teamSize}
- Complexity Rating: ${projectContext.complexity}/10

Important Guidelines:
1. The project description should HEAVILY influence the timeline and level of effort estimates
2. For serious inquiries: provide professional, detailed insights focused on business value
3. For playful submissions: respond with humor while maintaining some valuable insights
4. Ensure estimates reflect any specific requirements or constraints mentioned

Respond with a JSON object containing:
{
  "timelineRange": "<number>-<number> months (adjusted based on project description)",
  "investmentRange": "$<number>k-$<number>k (adjusted based on project description)",
  "levelOfEffort": <1-10 (heavily influenced by project description)>,
  "aiInsight": {
    "overview": "Initial analysis matching the detected tone (professional or playful)",
    "technical": "Technical insights with appropriate tone",
    "strategic": "Strategic recommendations maintaining consistent tone"
  }
}`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "gpt-3.5-turbo",
      temperature: 0.1,
      response_format: { type: "json_object" }
    });

    const response = completion.choices[0].message.content;
    if (!response) throw new Error('No response from OpenAI');

    return JSON.parse(response);
  } catch (error) {
    console.error('Error generating estimate:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate estimate: ${error.message}`);
    }
    throw new Error('Failed to generate estimate');
  }
}
