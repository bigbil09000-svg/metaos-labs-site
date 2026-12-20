import { Controller, Post, Get, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendChatMessageDto } from './dto/send-chat-message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// req.user is what JwtStrategy.validate returns: { id, email, name, createdAt }.
@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private chatService: ChatService) {}

  /**
   * POST /v1/chat
   * Send a chat message to Meta-OS AI
   */
  @Post()
  async sendMessage(@Request() req: any, @Body() dto: SendChatMessageDto) {
    return this.chatService.sendMessage(req.user.id, dto);
  }

  /**
   * GET /v1/chat/history/:sessionId
   * Get the signed-in member's chat history for a session
   */
  @Get('history/:sessionId')
  async getHistory(
    @Request() req: any,
    @Param('sessionId') sessionId: string,
    @Query('limit') limit?: string,
  ) {
    const limitNum = limit ? parseInt(limit, 10) : 50;
    return this.chatService.getHistory(req.user.id, sessionId, limitNum);
  }

  /**
   * DELETE /v1/chat/history/:sessionId
   * Clear the signed-in member's chat history for a session
   */
  @Delete('history/:sessionId')
  async clearHistory(@Request() req: any, @Param('sessionId') sessionId: string) {
    return this.chatService.clearHistory(req.user.id, sessionId);
  }
}
