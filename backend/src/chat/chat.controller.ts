import { Controller, Post, Get, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendChatMessageDto } from './dto/send-chat-message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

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
    const userId = req.user.userId;
    return this.chatService.sendMessage(userId, dto);
  }

  /**
   * GET /v1/chat/history/:sessionId
   * Get chat history for a session
   */
  @Get('history/:sessionId')
  async getHistory(
    @Param('sessionId') sessionId: string,
    @Query('limit') limit?: string,
  ) {
    const limitNum = limit ? parseInt(limit, 10) : 50;
    return this.chatService.getHistory(sessionId, limitNum);
  }

  /**
   * DELETE /v1/chat/history/:sessionId
   * Clear chat history for a session
   */
  @Delete('history/:sessionId')
  async clearHistory(@Param('sessionId') sessionId: string) {
    return this.chatService.clearHistory(sessionId);
  }
}
