import { Injectable, Logger } from '@nestjs/common';
import { AgentsService } from '../agents/agents.service';
import { SystemService } from '../system/system.service';

export interface Intent {
  type: string;
  userId: number;
  params: Record<string, any>;
}

@Injectable()
export class IntentRouterService {
  private readonly logger = new Logger(IntentRouterService.name);

  constructor(
    private readonly agentsService: AgentsService,
    private readonly systemService: SystemService,
  ) {}

  /**
   * Route intents to appropriate OS subsystems
   */
  async routeIntent(intent: Intent): Promise<any> {
    this.logger.log(`Routing intent: ${intent.type} with params: ${JSON.stringify(intent.params)}`);

    try {
      switch (intent.type) {
        case 'agent_launch':
          return await this.handleAgentLaunch(intent);

        case 'agent_install':
          return await this.handleAgentInstall(intent);

        case 'system_query':
          return await this.handleSystemQuery(intent);

        case 'device_control':
          return await this.handleDeviceControl(intent);

        case 'data_query':
          return await this.handleDataQuery(intent);

        default:
          throw new Error(`Unknown intent type: ${intent.type}`);
      }
    } catch (error) {
      this.logger.error(`Intent routing error: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Handle agent launch intent
   */
  private async handleAgentLaunch(intent: Intent): Promise<any> {
    const { name } = intent.params;

    // TODO: Actually launch the agent process
    this.logger.log(`Launching agent: ${name}`);

    return {
      success: true,
      name,
      message: `Agent ${name} launched successfully`,
    };
  }

  /**
   * Handle agent installation intent
   */
  private async handleAgentInstall(intent: Intent): Promise<any> {
    const { agent_id } = intent.params;

    try {
      // Use existing AgentsService to get agent info
      const agent = await this.agentsService.getAgent(agent_id);

      if (!agent) {
        throw new Error(`Agent not found: ${agent_id}`);
      }

      // Install agent for user (converts userId to string)
      await this.agentsService.installAgent(String(intent.userId), agent_id);

      const agentName = agent.manifest?.name || agent_id;

      return {
        success: true,
        agent_id,
        name: agentName,
        message: `Agent ${agentName} installed successfully`,
      };
    } catch (error) {
      throw new Error(`Failed to install agent: ${error.message}`);
    }
  }

  /**
   * Handle system status query intent
   */
  private async handleSystemQuery(intent: Intent): Promise<any> {
    const { metric } = intent.params;

    // Use existing SystemService
    const status = await this.systemService.getStatus();

    if (metric === 'all') {
      return status;
    }

    // Type-safe metric access
    const validMetrics = ['battery', 'wifi', 'storage', 'network', 'bluetooth', 'apps', 'display'];
    if (validMetrics.includes(metric) && status[metric as keyof typeof status]) {
      return { [metric]: status[metric as keyof typeof status] };
    }

    throw new Error(`Unknown metric: ${metric}`);
  }

  /**
   * Handle device control intent
   */
  private async handleDeviceControl(intent: Intent): Promise<any> {
    const { device, action, value } = intent.params;

    // Build command string for SystemService
    let command = '';

    if (action === 'set' && value !== undefined) {
      command = `${device} ${value}`;
    } else if (action === 'on') {
      command = `${device} on`;
    } else if (action === 'off') {
      command = `${device} off`;
    } else if (action === 'toggle') {
      // Get current status and toggle
      const status = await this.systemService.getStatus();
      const deviceStatus = status[device as keyof typeof status] as any;
      const currentState = deviceStatus?.enabled;
      command = `${device} ${currentState ? 'off' : 'on'}`;
    }

    const result = await this.systemService.executeCommand({ command });

    return {
      success: true,
      device,
      action,
      value,
      message: result.message,
    };
  }

  /**
   * Handle data query intent
   */
  private async handleDataQuery(intent: Intent): Promise<any> {
    const { data_type, query } = intent.params;

    // TODO: Implement actual data querying
    this.logger.log(`Querying ${data_type} with query: ${query}`);

    // Mock response for now
    return {
      success: true,
      data_type,
      query,
      count: 0,
      results: [],
      message: `Query for ${data_type} completed (implementation pending)`,
    };
  }
}
