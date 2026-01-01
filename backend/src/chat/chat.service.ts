import { Injectable, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { DeepSeekService } from '../common/deepseek.service';
import { SendChatMessageDto } from './dto/send-chat-message.dto';

const prisma = new PrismaClient();

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(private deepSeekService: DeepSeekService) {}

  /**
   * Send a chat message and get AI response
   */
  async sendMessage(userId: string, dto: SendChatMessageDto) {
    try {
      // Get recent conversation history for context
      const recentMessages = await prisma.chat_messages.findMany({
        where: { session_id: dto.session_id },
        orderBy: { timestamp: 'desc' },
        take: 10,
      });

      // Format conversation history for DeepSeek
      const conversationHistory = this.deepSeekService.formatConversationHistory(
        recentMessages.reverse().map(msg => ({
          message: msg.message,
          response: msg.response,
        })),
      );

      // Get AI response from DeepSeek
      const aiResponse = await this.deepSeekService.chat(
        dto.message,
        conversationHistory,
      );

      // Store in database
      const chatMessage = await prisma.chat_messages.create({
        data: {
          session_id: dto.session_id || 'default',
          user_id: userId,
          message: dto.message,
          response: aiResponse,
          message_type: dto.message_type || 'text',
        },
      });

      this.logger.log(`Chat message stored for session: ${dto.session_id}`);

      return chatMessage;
    } catch (error) {
      this.logger.error(`Chat error: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Get chat history for a session
   */
  async getHistory(sessionId: string, limit: number = 50) {
    try {
      const messages = await prisma.chat_messages.findMany({
        where: { session_id: sessionId },
        orderBy: { timestamp: 'desc' },
        take: limit,
      });

      return messages.reverse(); // Return chronological order
    } catch (error) {
      this.logger.error(`Failed to get chat history: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Delete chat history for a session
   */
  async clearHistory(sessionId: string) {
    try {
      await prisma.chat_messages.deleteMany({
        where: { session_id: sessionId },
      });

      this.logger.log(`Chat history cleared for session: ${sessionId}`);
      return { message: 'Chat history cleared' };
    } catch (error) {
      this.logger.error(`Failed to clear chat history: ${error.message}`, error.stack);
      throw error;
    }
  }
}
