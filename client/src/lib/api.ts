import type { ApiResponse } from '@blueroute/shared';

/** POSTs JSON to the Express API (proxied to :4000 in dev, same origin in production). */
export async function postJson(path: string, body: unknown): Promise<ApiResponse> {
  try {
    const res = await fetch(`/api${path}`, {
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
