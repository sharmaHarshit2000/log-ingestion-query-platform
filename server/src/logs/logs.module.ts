import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { LogsController } from './logs.controller';
import { LogsService } from './logs.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'logs',
    }),
    ElasticsearchModule.register({
      node: process.env.ELASTIC_URL || 'http://localhost:9200',
    }),
  ],
  controllers: [LogsController],
  providers: [LogsService],
})
export class LogsModule {}
