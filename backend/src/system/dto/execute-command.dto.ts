import { IsNotEmpty, IsString, IsOptional, IsObject } from 'class-validator';

export class ExecuteCommandDto {
  @IsNotEmpty()
  @IsString()
  command: string;

  @IsOptional()
  @IsObject()
  parameters?: Record<string, any> = {};
}
