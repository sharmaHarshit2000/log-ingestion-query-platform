import { IsString, IsNotEmpty, IsOptional, IsObject, IsDateString } from 'class-validator';

export class CreateLogDto {
  @IsString()
  @IsNotEmpty()
  level: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsString()
  @IsNotEmpty()
  resourceId: string;

  @IsDateString()
  @IsNotEmpty()
  timestamp: string;

  @IsString()
  @IsOptional()
  traceId?: string;

  @IsString()
  @IsOptional()
  spanId?: string;

  @IsString()
  @IsOptional()
  commit?: string;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}
