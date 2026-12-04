import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

let memoryServer: { stop: () => Promise<boolean> } | null = null;

/** Connects to MONGODB_URI, or to an in-memory MongoDB in development. */
export async function connectDatabase(): Promise<void> {
  let uri = env.mongoUri;
  if (!uri) {
    if (env.isProd) throw new Error('MONGODB_URI is required in production');
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const server = await MongoMemoryServer.create();
    memoryServer = server;
    uri = server.getUri('blueroute');
    logger.warn('MONGODB_URI not set — using an in-memory MongoDB (data is lost on restart)');
  }
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  logger.info({ db: mongoose.connection.name }, 'MongoDB connected');
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  await memoryServer?.stop();
}
