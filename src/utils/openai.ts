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

  const systemPrompt = `You are an expert software project consultant. Analyze the selected services and project details to provide detailed insights.

For each section, provide 2-3 detailed paragraphs that thoroughly examine the implications and opportunities:

1. PROJECT OVERVIEW:
- Analyze how the selected services complement each other
- Discuss any potential synergies or dependencies between services
- Consider how the project complexity and timeline affect the service implementation
- Reference specific details from the project description that align with or influence the selected services

2. TECHNICAL CONSIDERATIONS:
- Examine technical implications of each selected service
- Discuss integration points between services
- Consider infrastructure and scalability requirements
- Address specific technical challenges or opportunities based on the project context
- If content migration is required, analyze the technical approach based on volume
- For API integrations, discuss the architectural implications and best practices

3. STRATEGIC RECOMMENDATIONS:
- Provide specific recommendations for project success
- Suggest optimization opportunities based on the selected configuration
- Discuss team composition and timeline considerations
- Offer insights on risk mitigation and quality assurance
- If applicable, recommend phasing or prioritization of services

Maintain a professional yet engaging tone. Use industry expertise to provide valuable insights while keeping technical jargon accessible. Focus on actionable insights that help clients understand the value and implications of their choices.

Format your response with clear paragraph breaks between sections and ideas. Each section should provide comprehensive analysis while remaining concise and focused.`;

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
