import { NextResponse, type NextRequest } from 'next/server';
import { contactSchema } from '@/lib/contact-schema';

export const runtime = 'nodejs';

// Simple in-memory rate limit: 5 requests per IP per hour.
// On serverless this is per-instance; swap for Upstash/KV for strict limits.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured (dev)
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const j = (await r.json()) as { success?: boolean };
  return !!j.success;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function sendEmail(d: ReturnType<typeof contactSchema.parse>) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.warn('[contact] RESEND_API_KEY or CONTACT_TO_EMAIL missing; lead not emailed:', d.email);
    // In production, never tell a client "sent" when nothing can deliver it (no email and no lead store):
    // fail so the form shows the error with the WhatsApp fallback.
    if (process.env.NODE_ENV === 'production' && !process.env.SUPABASE_URL) throw new Error('contact delivery not configured');
    return;
  }
  const rows: [string, string][] = [
    ['Name', d.name], ['Email', d.email], ['Phone', d.phone || '-'], ['Company', d.company || '-'],
    ['Needs', d.need.join(', ')], ['Budget', d.budget || '-'], ['Timeline', d.timeline || '-'], ['Locale', d.locale],
  ];
  const html = `<h2>New project brief</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><p style="white-space:pre-wrap">${esc(d.message)}</p>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Solutions Scouts <onboarding@resend.dev>',
      to: [to], reply_to: d.email, subject: `New project brief: ${d.name}`, html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

async function storeLead(d: ReturnType<typeof contactSchema.parse>) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const { token: _t, website: _w, consent: _c, ...row } = d;
  await fetch(`${url}/rest/v1/leads`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  }).catch((e) => console.error('[contact] supabase', e));
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const isForm = !req.headers.get('content-type')?.includes('application/json');
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  let raw: Record<string, unknown>;
  if (isForm) {
    const fd = await req.formData();
    raw = {
      name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone') || '', company: fd.get('company') || '',
      need: fd.getAll('need'), budget: fd.get('budget') || '', timeline: fd.get('timeline') || '', message: fd.get('message'),
      consent: fd.get('consent') === 'on', locale: req.headers.get('referer')?.includes('/ar') ? 'ar' : 'en',
      token: fd.get('cf-turnstile-response') || '', website: fd.get('website') || '',
    };
  } else {
    raw = await req.json().catch(() => ({}));
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  const d = parsed.data;
  if (!(await verifyTurnstile(d.token || undefined, ip))) return NextResponse.json({ ok: false, error: 'captcha' }, { status: 400 });

  try {
    await Promise.all([sendEmail(d), storeLead(d)]);
  } catch (e) {
    console.error('[contact]', e);
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  if (isForm) return NextResponse.redirect(new URL(`/${d.locale}/contact?sent=1`, req.url), 303);
  return NextResponse.json({ ok: true });
}
