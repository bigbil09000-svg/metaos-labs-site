import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { DeepSeekService } from '../common/deepseek.service';

@Module({
  controllers: [ChatController],
  providers: [ChatService, DeepSeekService],
  exports: [ChatService],
})
export class ChatModule {}
