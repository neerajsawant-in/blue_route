/**
 * Shared contracts between the React client and the Express API.
 * One Zod schema validates the form in the browser and the request on the server.
 */
import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Air Freight', 'Sea Freight', '3PL', 'Domestic & Interstate Transport', 'Warehousing & Storage',
  'Supply Chain Solutions', 'E-Commerce Logistics', 'Customs Clearance Management', 'Brokerage', 'Others',
] as const;

export const TRANSPORT_MODES = ['Air', 'Sea — FCL', 'Sea — LCL', 'Road', 'Rail', 'Multimodal', 'Not sure'] as const;
export const INCOTERMS = ['EXW', 'FOB', 'CIF', 'CFR', 'DAP', 'DDP', 'Not sure'] as const;

const optionalText = (max = 200) => z.string().trim().max(max).optional().or(z.literal('').transform(() => undefined));
const phone = z.string().trim().refine((v) => v.replace(/\D/g, '').length >= 10, 'Invalid phone');

export const contactSchema = z.object({
  services: z.array(z.enum(SERVICE_OPTIONS)).default([]),
  name: z.string().trim().min(2, 'Required').max(120),
  phone,
  email: z.email('Invalid email').trim(),
  street: optionalText(),
  apartment: optionalText(),
  city: z.string().trim().min(1, 'Required').max(120),
  state: z.string().trim().min(1, 'Required').max(120),
  zip: z.string().trim().min(3, 'Required').max(20),
  country: z.string().trim().min(2, 'Required').max(80),
  website: optionalText(300),
  message: z.string().trim().min(5, 'Required').max(4000),
});

export const enquirySchema = z.object({
  type: z.enum(['Import', 'Export']),
  services: z.array(z.enum(SERVICE_OPTIONS)).default([]),
  name: z.string().trim().min(2, 'Required').max(120),
  company: optionalText(),
  phone,
  email: z.email('Invalid email').trim(),
  origin: z.string().trim().min(2, 'Required').max(160),
  destination: z.string().trim().min(2, 'Required').max(160),
  mode: z.enum(TRANSPORT_MODES).optional().or(z.literal('').transform(() => undefined)),
  cargo: optionalText(),
  weight: z.coerce.number().nonnegative().optional().or(z.literal('').transform(() => undefined)),
  dimensions: optionalText(),
  readyDate: optionalText(30),
  incoterms: z.enum(INCOTERMS).optional().or(z.literal('').transform(() => undefined)),
  message: z.string().trim().min(5, 'Required').max(4000),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactRequest = z.output<typeof contactSchema>;
export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryRequest = z.output<typeof enquirySchema>;

export interface ApiSuccess { ok: true; id: string; reference: string }
export interface ApiError { ok: false; error: string; fields?: Record<string, string> }
export type ApiResponse = ApiSuccess | ApiError;

/** Flattens Zod issues to `{ field: firstMessage }` for form display. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    out[key] ??= issue.message;
  }
  return out;
}

export { z };
