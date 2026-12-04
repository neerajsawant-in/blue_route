import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { pinoHttp } from 'pino-http';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { api } from './routes/api.js';
import { errorHandler, notFound } from './middleware/errors.js';

export function createApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
  app.use(cors({ origin: env.corsOrigins }));
  app.use(compression());
  app.use(express.json({ limit: '50kb' }));
  app.use(
    pinoHttp({
      logger,
      autoLogging: { ignore: (req) => !req.url?.startsWith('/api') },
      // One compact line per request (no headers — they can carry personal data).
      serializers: {
        req: (req: { method: string; url: string }) => ({ method: req.method, url: req.url }),
        res: (res: { statusCode: number }) => ({ status: res.statusCode }),
      },
    }),
  );

  app.use('/api', api);
  app.use('/api', notFound);

  // Production: serve the built React app and let React Router handle routes.
  const clientDist = resolve(import.meta.dirname, '../../client/dist');
  if (existsSync(clientDist)) {
    app.use(express.static(clientDist, { maxAge: '1y', index: false, setHeaders: (res, path) => {
      if (path.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    } }));
    app.get('/{*splat}', (_req, res) => res.sendFile(resolve(clientDist, 'index.html')));
  }

  app.use(errorHandler);
  return app;
}
