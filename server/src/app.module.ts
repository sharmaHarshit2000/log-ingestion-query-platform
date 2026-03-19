import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { LogsModule } from './logs/logs.module';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: 6379,
      },
    }),
    ElasticsearchModule.register({
      node: process.env.ELASTIC_URL || 'http://localhost:9200',
    }),
    LogsModule,
  ],
})
export class AppModule {}
