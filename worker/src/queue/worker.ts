import { Worker, Job } from "bullmq";
import { processLog } from "../processors/log.processor.js";
import { ILog } from "../models/log.model.js";
import dotenv from "dotenv";
dotenv.config();

const connection = {
  host: process.env.REDIS_HOST || "localhost",
  port: 6379,
};

export const startWorker = () => {
  const worker = new Worker<ILog>(
    "logs",
    async (job: Job<ILog>) => {
      if (job.name === "processLog") {
        console.log(`Processing job ${job.id}`);
        console.log("Data:", job.data);
        await processLog(job);
        console.log(`Completed job ${job.id}`);
      }
    },
    {
      connection,
      concurrency: 50,
    },
  );

  worker.on("completed", (job: Job<ILog>) => {
    console.log(`[BullMQ] Successfully processed log job ${job.id}`);
  });

  worker.on("failed", (job: Job<ILog> | undefined, err: Error) => {
    if (job) {
      console.error(`Job ${job.id} failed with error ${err.message}`);
    } else {
      console.error(`Job failed with error ${err.message}`);
    }
  });

  console.log('BullMQ Worker started and listening for "logs" queue.');
};
