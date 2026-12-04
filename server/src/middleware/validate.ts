import type { RequestHandler } from 'express';
import { fieldErrors, type z } from '@blueroute/shared';

/** Validates `req.body` against a Zod schema; on success the parsed value replaces the body. */
export const validateBody =
  <S extends z.ZodType>(schema: S): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(422).json({ ok: false, error: 'Please check the highlighted fields.', fields: fieldErrors(result.error) });
      return;
    }
    req.body = result.data;
    next();
  };
