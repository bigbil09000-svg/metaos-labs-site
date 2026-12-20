import { Injectable, Logger } from '@nestjs/common';
import { DeepSeekService } from '../common/deepseek.service';
import { UnauthorizedError } from '../common/errors';
import { prisma } from '../common/db';
import { SendChatMessageDto } from './dto/send-chat-message.dto';

/**
 * Chat history belongs to one member. Every query is scoped to the signed-in
 * user's id as well as the session name, so members never see, continue or
 * clear each other's conversations (the site uses one session name for everyone).
 */
@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(private deepSeekService: DeepSeekService) {}

  /**
   * Send a chat message and get AI response
   */
  async sendMessage(userId: string, dto: SendChatMessageDto) {
    const sessionId = dto.session_id || 'default';
    const scope = this.scope(userId, sessionId);
    try {
      // Get this member's recent conversation in the session for context
      const recentMessages = await prisma.chat_messages.findMany({
        where: scope,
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
          ...scope,
          message: dto.message,
          response: aiResponse,
          message_type: dto.message_type || 'text',
        },
      });

      this.logger.log(`Chat message stored for session: ${sessionId}`);

      return chatMessage;
    } catch (error) {
      this.logger.error(`Chat error: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Get the member's chat history for a session
   */
  async getHistory(userId: string, sessionId: string, limit: number = 50) {
    const scope = this.scope(userId, sessionId);
    try {
      const messages = await prisma.chat_messages.findMany({
        where: scope,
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
   * Delete the member's chat history for a session
   */
  async clearHistory(userId: string, sessionId: string) {
    const scope = this.scope(userId, sessionId);
    try {
      await prisma.chat_messages.deleteMany({
        where: scope,
      });

      this.logger.log(`Chat history cleared for session: ${sessionId}`);
      return { message: 'Chat history cleared' };
    } catch (error) {
      this.logger.error(`Failed to clear chat history: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Prisma ignores filters that are undefined, so a missing user id would match
   * every member's messages. Refuse instead of falling back to the whole table.
   */
  private scope(userId: string, sessionId: string) {
    if (!userId) {
      throw new UnauthorizedError('Please sign in to use chat');
    }
    return { session_id: sessionId, user_id: userId };
  }
}
