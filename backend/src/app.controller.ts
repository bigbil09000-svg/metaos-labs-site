import { Controller, Get } from '@nestjs/common';
import { prisma } from './common/db';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      name: 'METAOS LABS Backend',
      version: '0.1.0',
      status: 'running',
      endpoints: {
        auth: '/v1/auth',
        agents: '/v1/agents',
        tools: '/v1/tools',
        approvals: '/v1/approvals',
      },
      documentation: 'https://metaoslabs.com/docs',
    };
  }

  @Get('health')
  async getHealth() {
    try {
      // Test database connection
      await prisma.$queryRaw`SELECT 1`;
      return {
        status: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: 'error',
        database: 'disconnected',
        error: error.message,
        timestamp: new Date().toISOString(),
      };
    }
  }
}
