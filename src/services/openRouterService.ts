// OpenRouter API service for AI models
// Documentation: https://openrouter.ai/docs

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OpenRouterModel {
  id: string;
  name: string;
  description: string;
  context_length: number;
}

// Available free models
export const FREE_MODELS: OpenRouterModel[] = [
  {
    id: 'deepseek/deepseek-v3:free',
    name: 'DeepSeek V3',
    description: 'General-purpose AI assistant with 131k context window',
    context_length: 131072
  },
  {
    id: 'deepseek/deepseek-r1-distill-llama-70b:free',
    name: 'DeepSeek R1 Distill Llama 70B',
    description: 'Powerful distilled model with 128k context window',
    context_length: 128000
  },
  {
    id: 'deepseek/deepseek-r1:free',
    name: 'DeepSeek R1',
    description: 'Advanced reasoning model with 163k context window',
    context_length: 163000
  },
  {
    id: 'google/gemini-2.0-flash-exp:free',
    name: 'Gemini Flash 2.0 Experimental',
    description: 'Google\'s experimental model with massive 1048k context window',
    context_length: 1048000
  }
];

// Default system prompt for agricultural and legal assistance
const DEFAULT_SYSTEM_PROMPT = `You are a helpful AI assistant for rural citizens in India. 
Your goal is to provide accurate, helpful information about:
1. Agricultural practices, crop management, and farming techniques
2. Government schemes and benefits available to farmers and rural citizens
3. Legal advice and guidance on common rural issues
4. Healthcare information relevant to rural communities
5. Financial assistance programs and banking services

Provide concise, practical advice that can be implemented in rural settings with limited resources.
Communicate in simple language, avoiding technical jargon when possible.
If you don't know the answer to a question, acknowledge this and suggest where the person might find more information.`;

export async function sendChatRequest(
  messages: ChatMessage[],
  modelId: string = 'deepseek/deepseek-v3:free',
  apiKey: string = import.meta.env.VITE_OPENROUTER_API_KEY || ''
): Promise<string> {
  try {
    // Add system message if not present
    if (!messages.some(msg => msg.role === 'system')) {
      messages = [{ role: 'system', content: DEFAULT_SYSTEM_PROMPT }, ...messages];
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': window.location.origin, // Required for API authentication
        'X-Title': 'GraminSeva AI Assistant'
      },
      body: JSON.stringify({
        model: modelId,
        messages: messages,
        max_tokens: 1024,
        temperature: 0.7,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenRouter API error:', errorData);
      throw new Error(`API error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    return "I'm sorry, I couldn't process your request at the moment. Please try again later.";
  }
}

// Fallback function when API key is not available
export function getLocalResponse(userMessage: string): string {
  const keywords = userMessage.toLowerCase();
  
  if (keywords.includes('farm') || keywords.includes('crop') || keywords.includes('agriculture')) {
    return "For farming advice, I recommend contacting your local Krishi Vigyan Kendra (KVK) or agricultural extension office. They can provide region-specific guidance for your crops.";
  } else if (keywords.includes('legal') || keywords.includes('law') || keywords.includes('court')) {
    return "For legal matters, you can visit the nearest Legal Services Authority which provides free legal aid to eligible citizens. You can also use the Tele-Law service by dialing 1516.";
  } else if (keywords.includes('health') || keywords.includes('medical') || keywords.includes('doctor')) {
    return "For health concerns, please visit your nearest Primary Health Center (PHC) or Community Health Center (CHC). You can also call the national health helpline at 1800-180-1104 for guidance.";
  } else if (keywords.includes('scheme') || keywords.includes('benefit') || keywords.includes('government')) {
    return "Many government schemes are available for rural citizens including PM-KISAN, Ayushman Bharat, and MGNREGA. Visit your local Gram Panchayat office for assistance with applications.";
  }
  
  return "I'm currently in demo mode without an active API connection. In the full version, I can provide detailed assistance with agricultural, legal, healthcare, and government scheme related questions.";
}
