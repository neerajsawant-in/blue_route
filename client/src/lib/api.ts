import type { ApiResponse } from '@blueroute/shared';

/**
 * Where the Express API lives.
 * - dev: "" (Vite proxies /api to :4000); production with Node: "" (same origin)
 * - static hosting (GitHub Pages): set VITE_API_URL to a hosted API, e.g. https://api.example.com
 */
const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

/** Static build with no API to talk to: forms are emailed straight to the company inbox. */
export const STATIC_FORMS = import.meta.env.VITE_STATIC === '1' && !API_URL;

/** POSTs JSON to the Express API. */
export async function postJson(path: string, body: unknown): Promise<ApiResponse> {
  try {
    const res = await fetch(`${API_URL}/api${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => null)) as ApiResponse | null;
    return data ?? { ok: false, error: `Server error (${res.status})` };
  } catch {
    return { ok: false, error: 'Network error — please check your connection.' };
  }
}

const LABELS: Record<string, string> = {
  type: 'Shipment type', services: 'Services', name: 'Name', company: 'Company', phone: 'Phone', email: 'Email',
  street: 'Street address', apartment: 'Apartment / suite', city: 'City', state: 'State / Province', zip: 'ZIP / Postal code',
  country: 'Country', website: 'Website', origin: 'Origin', destination: 'Destination', mode: 'Preferred mode',
  cargo: 'Commodity / cargo', weight: 'Weight (kg)', dimensions: 'Dimensions / volume', readyDate: 'Cargo ready date',
  incoterms: 'Incoterms', message: 'Message',
};

/** Short, readable reference such as BR-M2X7K4, quoted in the email subject and on the confirmation card. */
const makeReference = (): string => `BR-${Date.now().toString(36).slice(-6).toUpperCase()}`;

/**
 * Emails validated form data directly to `to` through FormSubmit (https://formsubmit.co), so static
 * hosting needs no server. The inbox owner confirms the address once, from FormSubmit's first email.
 */
export async function sendToInbox(to: string, subject: string, data: Record<string, unknown>): Promise<ApiResponse> {
  const reference = makeReference();
  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) continue;
    fields[LABELS[k] ?? k] = Array.isArray(v) ? v.join(', ') : String(v);
  }
  const replyTo = typeof data.email === 'string' ? data.email : undefined;
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        Reference: reference,
        ...fields,
        _subject: `${subject} · ${reference}`,
        _template: 'table',
        _captcha: 'false',
        ...(replyTo ? { _replyto: replyTo } : {}),
      }),
    });
    const body = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    if (res.ok && (body?.success === true || body?.success === 'true')) return { ok: true, id: reference, reference };
    return { ok: false, error: body?.message ?? `Couldn’t send (${res.status}). Please email ${to}.` };
  } catch {
    return { ok: false, error: `Network error — please check your connection or email ${to}.` };
  }
}
