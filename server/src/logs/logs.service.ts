import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { ElasticsearchService } from '@nestjs/elasticsearch';

@Injectable()
export class LogsService {
  constructor(
    @InjectQueue('logs') private logsQueue: Queue,
    private readonly elasticsearchService: ElasticsearchService,
  ) {}

  async addLogToQueue(logData: any) {
    await this.logsQueue.add('processLog', logData, {
      removeOnComplete: true,
      removeOnFail: false,
    });
  }

  async searchLogs(query: any, role?: string) {
    const {
      q,
      level,
      message,
      resourceId,
      timestamp,
      startTime,
      endTime,
      traceId,
      spanId,
      commit,
      parentResourceId,
      page = 1,
      limit = 50,
    } = query;

    const must: any[] = [];

    if (message) {
      if (
        message.startsWith('/') &&
        message.endsWith('/') &&
        message.length > 2
      ) {
        must.push({ regexp: { message: message.slice(1, -1) } });
      } else {
        must.push({
          query_string: { default_field: 'message', query: `*${message}*` },
        });
      }
    }
    if (q) {
      must.push({ query_string: { query: `*${q}*` } });
    }

    if (level) must.push({ term: { level } });
    if (resourceId) must.push({ term: { resourceId } });
    if (traceId) must.push({ term: { traceId } });
    if (spanId) must.push({ term: { spanId } });
    if (commit) must.push({ term: { commit } });
    if (timestamp) must.push({ term: { timestamp } });
    if (parentResourceId)
      must.push({ term: { 'metadata.parentResourceId': parentResourceId } });

    if (startTime || endTime) {
      const rangeParams: any = {};
      if (startTime) rangeParams.gte = startTime;
      if (endTime) rangeParams.lte = endTime;
      must.push({ range: { timestamp: rangeParams } });
    }

    const searchParams: any = {
      index: 'logs',
      from: (parseInt(page as string, 10) - 1) * parseInt(limit as string, 10),
      size: parseInt(limit as string, 10),
      sort: [{ timestamp: { order: 'desc' } }],
      query: { bool: { must: must.length > 0 ? must : [{ match_all: {} }] } },
    };

    if (role === 'viewer') {
      searchParams.query.bool.must_not = [{ term: { level: 'error' } }];
    }

    try {
      const { hits } = await this.elasticsearchService.search(searchParams);
      return hits.hits.map((hit: any) => hit._source);
    } catch (error: any) {
      if (error && error.meta && error.meta.statusCode === 404) {
        return [];
      }
      throw error;
    }
  }
}
