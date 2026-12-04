import type { ErrorRequestHandler, RequestHandler } from 'express';
import { logger } from '../config/logger.js';

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' });
};

export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  logger.error({ err }, 'Unhandled error');
  res.status(500).json({ ok: false, error: 'Something went wrong. Please try again or call +91 98922 72769.' });
};
