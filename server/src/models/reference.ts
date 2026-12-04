import { randomBytes } from 'node:crypto';

/** Human-friendly reference, e.g. BR-EQ-7K3F9Q. */
export const makeReference = (prefix: string): string =>
  `BR-${prefix}-${randomBytes(4).toString('base64url').replace(/[-_]/g, 'X').slice(0, 6).toUpperCase()}`;
