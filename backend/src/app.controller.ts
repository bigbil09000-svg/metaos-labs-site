import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { prisma } from './common/db';

@Controller()
export class AppController {
  constructor(private configService: ConfigService) {}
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
      
      // Test if users table exists
      const userCount = await prisma.users.count();
      
      return {
        status: 'ok',
        database: 'connected',
        tables: 'ok',
        userCount,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: error instanceof Error && error.message.includes('relation') ? 'ok' : 'error',
        database: error instanceof Error && error.message.includes('relation') ? 'connected' : 'disconnected',
        tables: error instanceof Error && error.message.includes('relation') ? 'missing' : 'unknown',
        error: error.message,
        timestamp: new Date().toISOString(),
      };
    }
  }

  @Get('config-check')
  async getConfigCheck() {
    return {
      hasJwtSecret: !!this.configService.get('JWT_SECRET'),
      hasDatabaseUrl: !!this.configService.get('DATABASE_URL'),
      nodeEnv: this.configService.get('NODE_ENV'),
      port: this.configService.get('PORT'),
    };
  }
}
