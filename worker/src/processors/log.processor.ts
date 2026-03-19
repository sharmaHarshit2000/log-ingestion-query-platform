import { Job } from 'bullmq';
import { Log, ILog } from '../models/log.model.js';
import { elasticClient } from '../config/elastic.js';

export const processLog = async (job: Job<ILog>) => {
  try {
    const logData = job.data;
    
    if (typeof logData.timestamp === 'string') {
      logData.timestamp = new Date(logData.timestamp);
    }

    await Log.create(logData);

    await elasticClient.index({
      index: 'logs',
      document: logData
    });

    return { success: true };
  } catch (error: any) {
    console.error(`Failed to process job ${job.id}:`, error.message);
    throw error;
  }
};
