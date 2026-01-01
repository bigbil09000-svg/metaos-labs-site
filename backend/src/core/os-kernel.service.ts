import { Injectable, Logger } from '@nestjs/common';
import { DeepSeekService, DeepSeekTool, DeepSeekToolCall } from '../common/deepseek.service';
import { IntentRouterService } from './intent-router.service';

export interface OSCommand {
  user_id: number;
  input: string;
  context?: Record<string, any>;
}

export interface OSResponse {
  success: boolean;
  output: string;
  actions?: Array<{
    type: string;
    target: string;
    result: any;
  }>;
  metadata?: Record<string, any>;
}

@Injectable()
export class OSKernelService {
  private readonly logger = new Logger(OSKernelService.name);

  // Define OS-level tools available to DeepSeek
  private readonly osTools: DeepSeekTool[] = [
    {
      type: 'function',
      function: {
        name: 'launch_agent',
        description: 'Launch an installed agent/app by name',
        parameters: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'Name of the agent to launch (e.g., "whatsapp", "calendar")',
            },
          },
          required: ['name'],
        },
      },
    },
    {
      type: 'function',
      function: {
        name: 'install_agent',
        description: 'Install a new agent from the marketplace',
        parameters: {
          type: 'object',
          properties: {
            agent_id: {
              type: 'string',
              description: 'Reverse domain agent ID (e.g., "com.metaos.calendar")',
            },
          },
          required: ['agent_id'],
        },
      },
    },
    {
      type: 'function',
      function: {
        name: 'get_system_status',
        description: 'Get system status information',
        parameters: {
          type: 'object',
          properties: {
            metric: {
              type: 'string',
              enum: ['battery', 'storage', 'network', 'all'],
              description: 'Which system metric to check',
            },
          },
          required: ['metric'],
        },
      },
    },
    {
      type: 'function',
      function: {
        name: 'control_device',
        description: 'Control device hardware',
        parameters: {
          type: 'object',
          properties: {
            device: {
              type: 'string',
              enum: ['wifi', 'bluetooth', 'brightness', 'volume'],
              description: 'Device to control',
            },
            action: {
              type: 'string',
              enum: ['on', 'off', 'toggle', 'set'],
              description: 'Action to perform',
            },
            value: {
              type: 'number',
              description: 'Value for set action (0-100)',
            },
          },
          required: ['device', 'action'],
        },
      },
    },
    {
      type: 'function',
      function: {
        name: 'query_data',
        description: 'Query user data (contacts, calendar, files, messages)',
        parameters: {
          type: 'object',
          properties: {
            data_type: {
              type: 'string',
              enum: ['contacts', 'calendar', 'files', 'messages'],
              description: 'Type of data to query',
            },
            query: {
              type: 'string',
              description: 'Search query or filter',
            },
          },
          required: ['data_type'],
        },
      },
    },
  ];

  constructor(
    private readonly deepseekService: DeepSeekService,
    private readonly intentRouter: IntentRouterService,
  ) {}

  /**
   * Main OS execution method - processes all natural language commands
   */
  async executeCommand(command: OSCommand): Promise<OSResponse> {
    this.logger.log(`OS Kernel processing command: "${command.input}" for user ${command.user_id}`);

    try {
      // Step 1: Send to DeepSeek AI with OS tools
      const aiResponse = await this.deepseekService.chat(
        command.input,
        [], // TODO: Add conversation history
        {
          tools: this.osTools,
          tool_choice: 'auto',
        },
      );

      // Step 2: Check if AI wants to call tools
      const toolCalls = this.deepseekService.extractToolCalls(aiResponse);

      if (toolCalls && toolCalls.length > 0) {
        return await this.handleToolCalls(command.user_id, toolCalls, aiResponse);
      }

      // Step 3: No tools called, return text response
      const textResponse = this.deepseekService.extractTextResponse(aiResponse);
      return {
        success: true,
        output: textResponse,
        metadata: {
          mode: 'conversational',
        },
      };
    } catch (error) {
      this.logger.error(`OS Kernel error: ${error.message}`, error.stack);
      return {
        success: false,
        output: `I encountered an error processing your request: ${error.message}`,
        metadata: {
          error: error.message,
        },
      };
    }
  }

  /**
   * Handle tool calls from DeepSeek
   */
  private async handleToolCalls(
    userId: number,
    toolCalls: DeepSeekToolCall[],
    aiResponse: any,
  ): Promise<OSResponse> {
    const actions = [];
    const results = [];

    for (const toolCall of toolCalls) {
      const functionName = toolCall.function.name;
      const functionArgs = JSON.parse(toolCall.function.arguments);

      this.logger.log(`Executing tool: ${functionName} with args: ${JSON.stringify(functionArgs)}`);

      try {
        // Route to Intent Router for execution
        const result = await this.intentRouter.routeIntent({
          type: this.mapToolToIntentType(functionName),
          userId,
          params: functionArgs,
        });

        actions.push({
          type: functionName,
          target: JSON.stringify(functionArgs),
          result,
        });

        results.push(result);
      } catch (error) {
        this.logger.error(`Tool execution error: ${error.message}`);
        actions.push({
          type: functionName,
          target: JSON.stringify(functionArgs),
          result: { error: error.message },
        });
      }
    }

    // Generate natural language response based on tool results
    const output = this.generateResponseFromActions(actions);

    return {
      success: true,
      output,
      actions,
      metadata: {
        mode: 'tool_execution',
        tool_count: toolCalls.length,
      },
    };
  }

  /**
   * Map tool names to intent types
   */
  private mapToolToIntentType(toolName: string): string {
    const mapping: Record<string, string> = {
      launch_agent: 'agent_launch',
      install_agent: 'agent_install',
      get_system_status: 'system_query',
      control_device: 'device_control',
      query_data: 'data_query',
    };

    return mapping[toolName] || 'unknown';
  }

  /**
   * Generate natural language response from action results
   */
  private generateResponseFromActions(actions: any[]): string {
    if (actions.length === 0) {
      return 'No actions were performed.';
    }

    const responses = actions.map((action) => {
      if (action.result.error) {
        return `❌ Failed to ${action.type}: ${action.result.error}`;
      }

      switch (action.type) {
        case 'launch_agent':
          return `✅ Launched ${action.result.name || 'agent'}`;
        case 'install_agent':
          return `✅ Installed ${action.result.name || 'agent'}`;
        case 'get_system_status':
          return `📊 ${JSON.stringify(action.result)}`;
        case 'control_device':
          return `🔧 ${action.result.message || 'Device controlled'}`;
        case 'query_data':
          return `🔍 Found ${action.result.count || 0} results`;
        default:
          return `✅ Action completed`;
      }
    });

    return responses.join('\n');
  }
}
