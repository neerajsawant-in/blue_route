import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

async function main(): Promise<void> {
  await connectDatabase();
  const server = createApp().listen(env.port, () => logger.info(`API ready on http://localhost:${env.port}`));

  const shutdown = (signal: string): void => {
    logger.info(`${signal} received — shutting down`);
    server.close(() => void disconnectDatabase().finally(() => process.exit(0)));
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err: unknown) => {
  logger.fatal({ err }, 'Failed to start');
  process.exit(1);
});
