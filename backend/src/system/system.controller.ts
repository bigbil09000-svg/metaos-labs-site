import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { SystemService } from './system.service';
import { ExecuteCommandDto } from './dto/execute-command.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('system')
@UseGuards(JwtAuthGuard)
export class SystemController {
  constructor(private systemService: SystemService) {}

  /**
   * POST /v1/system/command
   * Execute a system command
   */
  @Post('command')
  async executeCommand(@Body() dto: ExecuteCommandDto) {
    return this.systemService.executeCommand(dto);
  }

  /**
   * GET /v1/system/status
   * Get current system status
   */
  @Get('status')
  async getStatus() {
    return this.systemService.getStatus();
  }
}
