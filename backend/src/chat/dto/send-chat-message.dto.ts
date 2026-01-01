import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SendChatMessageDto {
  @IsNotEmpty()
  @IsString()
  message: string;

  @IsOptional()
  @IsString()
  session_id?: string = 'default';

  @IsOptional()
  @IsString()
  message_type?: string = 'text';
}
