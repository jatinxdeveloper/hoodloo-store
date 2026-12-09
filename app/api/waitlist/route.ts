import { createClient } from '@supabase/supabase-js';
import { waitlistSchema } from '@/lib/waitlist-schema';
import { brand } from '@/lib/config';

const attempts = new Map<string, { count: number; expires: number }>();
function reply(message: string, status: number, extra: Record<string, unknown> = {}) {
  return Response.json({ message, ...extra }, { status, headers: { 'Cache-Control': 'no-store' } });
}
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowedOrigin = brand.siteUrl || new URL(request.url).origin;
  if (origin && origin !== allowedOrigin) return reply('This request could not be verified. Please reload the page.', 403);
  if (!request.headers.get('content-type')?.includes('application/json')) return reply('Send a JSON request.', 415);
  if (Number(request.headers.get('content-length') || 0) > 4096) return reply('Request is too large.', 413);
  // Lightweight per-instance limiter; use a trusted edge limiter for multi-instance production.
  const now = Date.now();
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const attempt = attempts.get(ip) || { count: 0, expires: now + 60_000 };
  if (attempt.count >= 8) return reply('Too many attempts. Please wait a minute and try again.', 429);
  attempt.count++;
  if (attempts.size < 10000 || attempts.has(ip)) attempts.set(ip, attempt);
  let input: unknown;
  try {
    // Bound the streamed body as well as Content-Length (which clients can omit).
    const reader = request.body?.getReader();
    if (!reader) return reply('Request body is missing.', 400);
    const chunks: Uint8Array[] = []; let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) { await reader.cancel(); return reply('Request is too large.', 413); }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch { return reply('Unable to read your submission. Please try again.', 400); }
  const parsed = waitlistSchema.safeParse(input);
  if (!parsed.success) return reply('Check your details and try again.', 400, { errors: parsed.error.flatten().fieldErrors });
  const { firstName, email, phone, consent, startedAt } = parsed.data;
  if (now - startedAt < 1500 || startedAt > now) return reply('Please take a moment, then try again.', 400);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  // A real privacy contact is required before accepting personal information.
  if (!url || !key || !brand.email) return reply('The inner circle is opening soon. Signups are not available yet — please check back.', 503);
  try {
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from('waitlist').insert({ first_name: firstName, email, phone: phone ? `+91${phone}` : null, consent, consent_version: '2026-12-09' }).abortSignal(AbortSignal.timeout(10_000));
    if (error?.code === '23505') return reply("You're already on the list. We'll keep you posted.", 409);
    if (error) return reply('We could not save your details. Please try again later.', 503);
    return reply("You're on the list.", 201);
  } catch { return reply('We could not save your details. Please try again later.', 503); }
}
