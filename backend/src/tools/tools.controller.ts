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
   * Demo tool handlers (no authentication required)
   * For CLI testing and development
   */
  private handleDemoTool(tool: string, args: any) {
    switch (tool) {
      // Storage Tools
      case 'storage.write': {
        const { path, content } = args ?? {};
        if (!path) return { status: 'error', error: 'Missing path' };
        return {
          status: 'ok',
          result: { ok: true, path, bytes: String(content ?? '').length }
        };
      }

      case 'storage.read': {
        const { path } = args ?? {};
        if (!path) return { status: 'error', error: 'Missing path' };
        return {
          status: 'ok',
          result: { 
            ok: true, 
            path, 
            content: `Demo content from ${path}`,
            bytes: 100
          }
        };
      }

      case 'storage.list': {
        const { path } = args ?? {};
        return {
          status: 'ok',
          result: {
            ok: true,
            items: [
              { name: 'note1.md', path: `${path}/note1.md`, size: 245, created: Date.now() },
              { name: 'note2.md', path: `${path}/note2.md`, size: 512, created: Date.now() },
            ]
          }
        };
      }

      case 'storage.delete': {
        const { path } = args ?? {};
        if (!path) return { status: 'error', error: 'Missing path' };
        return {
          status: 'ok',
          result: { ok: true, path, deleted: true }
        };
      }

      case 'storage.search': {
        const { query, path } = args ?? {};
        if (!query) return { status: 'error', error: 'Missing query' };
        return {
          status: 'ok',
          result: {
            ok: true,
            matches: [
              { path: 'metaos://notes/result1.md', snippet: `...${query} found here...`, score: 0.95 },
              { path: 'metaos://notes/result2.md', snippet: `Another match for ${query}...`, score: 0.82 },
            ]
          }
        };
      }

      // Web Tools
      case 'web.search': {
        const { query, limit = 5 } = args ?? {};
        if (!query) return { status: 'error', error: 'Missing query' };
        return {
          status: 'ok',
          result: {
            ok: true,
            results: Array.from({ length: limit }, (_, i) => ({
              title: `Search Result ${i + 1} for "${query}"`,
              url: `https://example.com/result${i + 1}`,
              snippet: `This is a demo search result about ${query}...`
            }))
          }
        };
      }

      case 'web.fetch': {
        const { url } = args ?? {};
        if (!url) return { status: 'error', error: 'Missing url' };
        return {
          status: 'ok',
          result: {
            ok: true,
            url,
            title: 'Demo Page Title',
            content: '<html><body><h1>Demo HTML Content</h1><p>This is demo content from the fetched URL.</p></body></html>',
            text: 'Demo Page Title\n\nThis is demo content from the fetched URL.',
            statusCode: 200
          }
        };
      }

      case 'web.screenshot': {
        const { url, width = 1280, height = 720 } = args ?? {};
        if (!url) return { status: 'error', error: 'Missing url' };
        return {
          status: 'ok',
          result: {
            ok: true,
            url,
            imageUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            width,
            height,
            format: 'png'
          }
        };
      }

      // System Tools
      case 'terminal.exec': {
        const { command } = args ?? {};
        if (!command) return { status: 'error', error: 'Missing command' };
        return {
          status: 'approval_required',
          message: `Agent wants to execute: ${command}`,
          approvalId: 'demo-approval-' + Math.random().toString(36).substring(7),
          preview: { command, risk: 'high' }
        };
      }

      case 'process.start': {
        const { command, background = true } = args ?? {};
        if (!command) return { status: 'error', error: 'Missing command' };
        return {
          status: 'ok',
          result: {
            ok: true,
            processId: 'demo-pid-' + Math.random().toString(36).substring(7),
            command,
            background
          }
        };
      }

      case 'process.kill': {
        const { processId } = args ?? {};
        if (!processId) return { status: 'error', error: 'Missing processId' };
        return {
          status: 'ok',
          result: { ok: true, processId, killed: true }
        };
      }

      // Integration Tools
      case 'email.send': {
        const { to, subject, body } = args ?? {};
        if (!to || !subject) return { status: 'error', error: 'Missing to or subject' };
        return {
          status: 'approval_required',
          message: `Send email to ${to}: "${subject}"?`,
          approvalId: 'demo-approval-' + Math.random().toString(36).substring(7),
          preview: { to, subject, bodyPreview: body?.substring(0, 100) }
        };
      }

      case 'calendar.create_event': {
        const { title, start, end } = args ?? {};
        if (!title || !start) return { status: 'error', error: 'Missing title or start time' };
        return {
          status: 'ok',
          result: {
            ok: true,
            eventId: 'demo-event-' + Math.random().toString(36).substring(7),
            title,
            start,
            end: end || new Date(new Date(start).getTime() + 3600000).toISOString()
          }
        };
      }

      case 'slack.send_message': {
        const { channel, message } = args ?? {};
        if (!channel || !message) return { status: 'error', error: 'Missing channel or message' };
        return {
          status: 'ok',
          result: {
            ok: true,
            channel,
            messageId: 'demo-msg-' + Math.random().toString(36).substring(7),
            timestamp: Date.now()
          }
        };
      }

      default:
        return { status: 'error', error: `Unknown tool: ${tool}` };
    }
  }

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
      return this.handleDemoTool(body.tool, body.args);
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
