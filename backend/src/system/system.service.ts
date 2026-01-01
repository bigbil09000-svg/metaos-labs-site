import { Injectable, Logger } from '@nestjs/common';
import { ExecuteCommandDto } from './dto/execute-command.dto';

@Injectable()
export class SystemService {
  private readonly logger = new Logger(SystemService.name);

  /**
   * Mock system command execution for demo purposes
   */
  async executeCommand(dto: ExecuteCommandDto) {
    const cmd = dto.command.toLowerCase();

    this.logger.log(`Executing system command: ${cmd}`);

    try {
      // Simulate different system commands
      if (cmd.includes('open')) {
        const appName = cmd.replace('open', '').trim();
        return {
          success: true,
          message: `Opening ${appName}`,
          data: { action: 'open_app', app: appName },
        };
      }

      if (cmd.includes('volume')) {
        const level = dto.parameters?.level || 50;
        return {
          success: true,
          message: `Volume adjusted to ${level}%`,
          data: { action: 'volume', level },
        };
      }

      if (cmd.includes('battery')) {
        return {
          success: true,
          message: 'Battery at 78%',
          data: { action: 'battery', level: 78, charging: false },
        };
      }

      if (cmd.includes('wifi')) {
        return {
          success: true,
          message: 'WiFi status checked',
          data: {
            action: 'wifi',
            status: 'connected',
            network: 'Home-WiFi',
            signal: 'strong',
          },
        };
      }

      if (cmd.includes('brightness')) {
        const level = dto.parameters?.level || 75;
        return {
          success: true,
          message: `Brightness set to ${level}%`,
          data: { action: 'brightness', level },
        };
      }

      if (cmd.includes('bluetooth')) {
        return {
          success: true,
          message: 'Bluetooth enabled',
          data: { action: 'bluetooth', enabled: true },
        };
      }

      // Default response
      return {
        success: true,
        message: 'Command acknowledged',
        data: { action: 'generic', command: cmd },
      };
    } catch (error) {
      this.logger.error(`System command failed: ${error.message}`, error.stack);
      return {
        success: false,
        message: `Command failed: ${error.message}`,
      };
    }
  }

  /**
   * Get mock system status
   */
  async getStatus() {
    return {
      battery: {
        level: 78,
        charging: false,
        timeRemaining: '4h 23m',
      },
      wifi: {
        connected: true,
        network: 'Home-WiFi',
        signal: 'strong',
      },
      storage: {
        used: 45,
        total: 128,
        unit: 'GB',
        percentage: 35,
      },
      memory: {
        used: 60,
        total: 100,
        unit: 'GB',
        percentage: 60,
      },
      apps_running: 12,
      notifications: 3,
      bluetooth: {
        enabled: true,
        devices: 2,
      },
      display: {
        brightness: 75,
        autoRotate: true,
      },
    };
  }
}
