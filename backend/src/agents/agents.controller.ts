import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AgentsService } from './agents.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('agents')
export class AgentsController {
  constructor(private agentsService: AgentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async publishAgent(@Body() manifest: unknown) {
    return this.agentsService.publishAgent(manifest);
  }

  @Get()
  async listAgents() {
    return this.agentsService.listAgents();
  }

  // Must stay above @Get(':id'), or "installed" would be treated as an agent id.
  @Get('installed')
  @UseGuards(JwtAuthGuard)
  async getInstalledAgents(@Req() req: any) {
    return this.agentsService.getInstalledAgents(req.user.id);
  }

  @Get(':id')
  async getAgent(@Param('id') id: string) {
    return this.agentsService.getAgent(id);
  }

  @Post(':id/install')
  @UseGuards(JwtAuthGuard)
  async installAgent(@Param('id') id: string, @Req() req: any) {
    await this.agentsService.installAgent(req.user.id, id);
    return { message: 'Agent installed successfully' };
  }

  @Post(':id/capabilities/:capability/grant')
  @UseGuards(JwtAuthGuard)
  async grantCapability(
    @Param('id') agentId: string,
    @Param('capability') capability: string,
    @Req() req: any,
  ) {
    await this.agentsService.grantCapability(req.user.id, agentId, capability);
    return { message: 'Capability granted' };
  }

  @Post(':id/capabilities/:capability/revoke')
  @UseGuards(JwtAuthGuard)
  async revokeCapability(
    @Param('id') agentId: string,
    @Param('capability') capability: string,
    @Req() req: any,
  ) {
    await this.agentsService.revokeCapability(req.user.id, agentId, capability);
    return { message: 'Capability revoked' };
  }
}
