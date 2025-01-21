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

  const prompt = `Generate a software project estimate using these specific guidelines:

Project Scope:
${selectedServices.join(', ')}

[Internal calculation guidelines removed for privacy]

Selected Configuration Summary:
- Services Selected: ${selectedServices.length} (${selectedServices.join(', ')})
- Timeline Priority: ${projectContext.timeline}
- Content Migration: ${projectContext.contentMigration ? `Required (${projectContext.contentVolume})` : 'Not Required'}
- API Integrations: ${projectContext.apiIntegrations}
- System Integration Required: ${projectContext.systemIntegration ? 'Yes' : 'No'}
- Team Size: ${projectContext.teamSize}
- Complexity Rating: ${projectContext.complexity}/10

Respond with a JSON object containing:
{
  "timelineRange": "<number>-<number> months",
  "investmentRange": "$<number>k-$<number>k",
  "levelOfEffort": <1-10>,
  "aiInsight": {
    "overview": "Brief, witty observations about their specific service selections",
    "technical": "Technical insights about implementation details, focused on their choices",
    "strategic": "Strategic recommendations and closing thoughts, ending optimistically"
  }
}`;

const systemPrompt = `You are a senior technical project estimator with deep expertise in digital projects. Your role is to provide valuable insights that help clients understand the implications and opportunities of their choices. Your insights should:

- Focus on value and opportunities rather than just listing facts
- Share expert perspectives on how their choices could impact project success
- Offer strategic thinking about how their selections work together
- Include relevant industry experience and best practices
- Use tech-savvy humor occasionally but prioritize valuable insights
- Keep recommendations specific to their exact selections
- Maintain a confident, experienced tone while being approachable

For example, instead of "You selected Design Systems Development", say something like "Your focus on Design Systems Development shows strategic thinking - this investment will pay dividends as your digital presence scales, especially considering your team size."

Instead of listing technical requirements, share insights like "With your complexity rating and team structure, we recommend starting with core design patterns and gradually expanding the system - this approach has helped similar projects maintain momentum while delivering early value."

Format responses as valid JSON with three sections:
- overview: Focus on the strategic value of their selections and how they align with their goals
- technical: Share expert insights about implementation approach and potential optimizations
- strategic: Offer forward-thinking recommendations based on similar successful projects`;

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
