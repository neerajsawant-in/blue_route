import { Router, type Request } from 'express';
import mongoose from 'mongoose';
import { rateLimit } from 'express-rate-limit';
import { contactSchema, enquirySchema, type ApiSuccess, type ContactRequest as ContactBody, type EnquiryRequest } from '@blueroute/shared';
import { validateBody } from '../middleware/validate.js';
import { Enquiry } from '../models/Enquiry.js';
import { ContactRequest } from '../models/ContactRequest.js';
import { logger } from '../config/logger.js';

export const api = Router();

const meta = (req: Request) => ({ ip: req.ip, userAgent: req.get('user-agent') });

// Forms: at most 10 submissions per IP every 15 minutes.
const formLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false,
  message: { ok: false, error: 'Too many submissions — please try again in a few minutes.' } });

api.get('/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'up' : 'down', uptime: Math.round(process.uptime()) });
});

api.post('/enquiries', formLimiter, validateBody(enquirySchema), async (req, res) => {
  const body = req.body as EnquiryRequest;
  const doc = await Enquiry.create({ ...body, meta: meta(req) });
  logger.info({ ref: doc.reference, type: body.type }, 'New import/export enquiry');
  res.status(201).json({ ok: true, id: doc.id as string, reference: doc.reference } satisfies ApiSuccess);
});

api.post('/contact', formLimiter, validateBody(contactSchema), async (req, res) => {
  const body = req.body as ContactBody;
  const doc = await ContactRequest.create({ ...body, meta: meta(req) });
  logger.info({ ref: doc.reference }, 'New contact request');
  res.status(201).json({ ok: true, id: doc.id as string, reference: doc.reference } satisfies ApiSuccess);
});
