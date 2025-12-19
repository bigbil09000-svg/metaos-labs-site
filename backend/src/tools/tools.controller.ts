import { Controller, Post, Body, UseGuards, Req, HttpCode } from '@nestjs/common';
import { ToolsService } from './tools.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ToolCallSchema } from '../common/schemas';

type ToolCallBody = {
  agent_id: string;
  capability: string;
  tool: string;
  args: any;
};

@Controller('tools')
export class ToolsController {
  constructor(private toolsService: ToolsService) {}

  /**
   * THE MOST IMPORTANT ENDPOINT
   * Every OS action goes through here
   * 
   * Demo mode (no auth): For CLI testing and development
   * Authenticated mode: Full platform controls
   */
  @Post('call')
  @HttpCode(200)
  async callTool(@Body() body: ToolCallBody, @Req() req: any) {
    // Check if user is authenticated
    const userId = req.user?.id;

    // Demo mode (no auth) - minimal implementation for CLI testing
    if (!userId) {
      // Handle storage.write tool for demo
      if (body.tool === 'storage.write') {
        const { path, content } = body.args ?? {};
        if (!path) return { status: 'error', error: 'Missing path' };

        // For MVP, echo back. (Later: write to DB / user storage)
        return {
          status: 'ok',
          result: { ok: true, path, bytes: String(content ?? '').length }
        };
      }

      return { status: 'error', error: `Unknown tool: ${body.tool}` };
    }

    // Authenticated mode - full platform controls
    const request = ToolCallSchema.parse(body);
    return this.toolsService.callTool(userId, request);
  }

  @Post('execute-approved/:approvalId')
  @UseGuards(JwtAuthGuard)
  async executeApprovedTool(
    @Req() req: any,
    @Body() body: { approvalId: string },
  ) {
    return this.toolsService.executeApprovedTool(req.user.id, body.approvalId);
  }
}
