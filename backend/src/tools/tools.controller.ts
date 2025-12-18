import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ToolsService } from './tools.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ToolCallSchema } from '../common/schemas';

@Controller('tools')
@UseGuards(JwtAuthGuard)
export class ToolsController {
  constructor(private toolsService: ToolsService) {}

  /**
   * THE MOST IMPORTANT ENDPOINT
   * Every OS action goes through here
   */
  @Post('call')
  async callTool(@Body() body: unknown, @Req() req: any) {
    const request = ToolCallSchema.parse(body);
    return this.toolsService.callTool(req.user.id, request);
  }

  @Post('execute-approved/:approvalId')
  async executeApprovedTool(
    @Req() req: any,
    @Body() body: { approvalId: string },
  ) {
    return this.toolsService.executeApprovedTool(req.user.id, body.approvalId);
  }
}
