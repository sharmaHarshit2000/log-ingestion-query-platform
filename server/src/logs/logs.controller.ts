import { Controller, Post, Get, Body, Query, UseGuards, Req, HttpCode, HttpStatus, InternalServerErrorException } from '@nestjs/common';
import { LogsService } from './logs.service';
import { RolesGuard } from '../auth/roles.guard';
import { CreateLogDto } from './dto/create-log.dto';
import { QueryLogDto } from './dto/query-log.dto';

@Controller()
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Post('/logs')
  @HttpCode(HttpStatus.ACCEPTED)
  async ingestLog(@Body() body: CreateLogDto) {
    console.log(`📥 Received new log from API: "${body.message}". Pushing to BullMQ...`);
    await this.logsService.addLogToQueue(body);
    return { message: 'Log accepted for processing' };
  }

  @Get('/search')
  @UseGuards(RolesGuard)
  async searchLogs(@Query() query: QueryLogDto, @Req() req: any) {
    try {
      const role = req.user.role;
      return await this.logsService.searchLogs(query, role);
    } catch (error) {
      console.error('Search Error:', error);
      throw new InternalServerErrorException('Internal server error while searching');
    }
  }
}
