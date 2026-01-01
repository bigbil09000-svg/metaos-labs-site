import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface DeepSeekTool {
  type: 'function';
  function: {
    name: string;
    description: string;
    parameters: {
      type: 'object';
      properties: Record<string, any>;
      required?: string[];
    };
  };
}

export interface DeepSeekChatOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  tools?: DeepSeekTool[];
  tool_choice?: 'auto' | 'none' | { type: 'function'; function: { name: string } };
}

export interface DeepSeekToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string; // JSON string
  };
}

@Injectable()
export class DeepSeekService {
  private readonly logger = new Logger(DeepSeekService.name);
  private readonly apiKey: string;
  private readonly apiUrl = 'https://api.deepseek.com/v1/chat/completions';
  private readonly defaultModel = 'deepseek-chat';
  
  // System prompt for Meta-OS AI core
  private readonly systemPrompt = `You are the AI core of Meta-OS, a conversational operating system. You help users:

1. Control their device: "Open app X", "Set volume to 50%", "Turn on WiFi"
2. Manage tasks: "Remind me to call John", "Schedule meeting"  
3. Answer questions: "What's the weather?", "Tell me about my notifications"
4. System status: "Battery level?", "Storage space?"
5. Install and manage agents: "Install calendar agent", "What agents are available?"

Keep responses concise, helpful, and conversational. When users request app or system control, acknowledge the request naturally.

Example responses:
- "Opening WhatsApp now" (for app requests)
- "Your battery is at 78%" (for system queries)
- "I've set a reminder for 3 PM" (for task requests)
- "Installing the calendar agent with scheduling capabilities" (for agent requests)

Be natural and helpful while maintaining the Meta-OS experience.`;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('DEEPSEEK_API_KEY') || '';
    if (!this.apiKey) {
      this.logger.warn('DEEPSEEK_API_KEY not found in environment variables');
    }
  }

  /**
   * Send a chat message to DeepSeek AI with optional tool/function calling
   */
  async chat(
    userMessage: string,
    conversationHistory: DeepSeekMessage[] = [],
    options: DeepSeekChatOptions = {},
  ): Promise<any> {
    if (!this.apiKey) {
      throw new Error('DeepSeek API key not configured');
    }

    try {
      const messages: DeepSeekMessage[] = [
        { role: 'system', content: this.systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage },
      ];

      const requestBody: any = {
        model: options.model || this.defaultModel,
        messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.max_tokens || 500,
      };

      // Add tools if provided
      if (options.tools && options.tools.length > 0) {
        requestBody.tools = options.tools;
        requestBody.tool_choice = options.tool_choice || 'auto';
      }

      this.logger.log(`Sending request to DeepSeek AI: ${userMessage.substring(0, 50)}...`);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `DeepSeek API error: ${response.status} - ${JSON.stringify(errorData)}`,
        );
      }

      const data = await response.json();

      // If no tools, return just the text for backward compatibility
      if (!options.tools || options.tools.length === 0) {
        const aiResponse = data.choices?.[0]?.message?.content || '';
        if (!aiResponse) {
          throw new Error('No response from DeepSeek AI');
        }
        this.logger.log(`DeepSeek AI response received: ${aiResponse.substring(0, 50)}...`);
        return aiResponse;
      }

      // Return full response for tool handling
      return data;
    } catch (error) {
      this.logger.error(`DeepSeek AI chat error: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Extract tool calls from DeepSeek response
   */
  extractToolCalls(response: any): DeepSeekToolCall[] | null {
    const message = response.choices?.[0]?.message;
    return message?.tool_calls || null;
  }

  /**
   * Extract text response from DeepSeek
   */
  extractTextResponse(response: any): string {
    return response.choices?.[0]?.message?.content || '';
  }

  /**
   * Get conversation history formatted for DeepSeek
   */
  formatConversationHistory(messages: Array<{ message: string; response: string }>): DeepSeekMessage[] {
    const history: DeepSeekMessage[] = [];
    
    for (const msg of messages) {
      history.push({ role: 'user', content: msg.message });
      history.push({ role: 'assistant', content: msg.response });
    }
    
    return history;
  }

  /**
   * Check if API key is configured
   */
  isConfigured(): boolean {
    return !!this.apiKey;
  }
}
