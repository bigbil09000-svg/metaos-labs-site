import { Controller, Get } from '@nestjs/common';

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
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
