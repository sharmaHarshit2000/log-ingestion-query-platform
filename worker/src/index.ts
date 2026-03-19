import dotenv from 'dotenv';
dotenv.config();

import { connectDB } from './config/db.js';
import { startWorker } from './queue/worker.js';

const start = async () => {
  try {
    console.log('Initializing Worker Service...');
    await connectDB();
    startWorker();
  } catch (err) {
    console.error('Worker failed to start:', err);
    process.exit(1);
  }
};

start();
