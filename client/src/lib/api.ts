import type { ApiResponse } from '@blueroute/shared';

/**
 * Where the Express API lives.
 * - dev: "" (Vite proxies /api to :4000); production with Node: "" (same origin)
 * - static hosting (GitHub Pages): set VITE_API_URL to a hosted API, e.g. https://api.example.com
 */
const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

/** Static build with no API to talk to: forms hand off to the visitor's email app instead. */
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

/** Opens the visitor's email app with the validated form data, laid out as a readable message. */
export function openMailto(to: string, subject: string, data: Record<string, unknown>): void {
  const lines = Object.entries(data)
    .filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => `${LABELS[k] ?? k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`);
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
