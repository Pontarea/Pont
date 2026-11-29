import type { VercelRequest, VercelResponse } from '@vercel/node';

export function validateCourseInquiry(body: Record<string, unknown>): boolean {
  const courseId = body.courseId;
  return (courseId === 'kapitaenkurs' || courseId === 'hafenmanoever' || courseId === 'frauenkurs')
    && typeof body.name === 'string' && body.name.trim().length > 0 && body.name.length <= 120
    && typeof body.email === 'string' && body.email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
    && Number.isInteger(body.participants) && Number(body.participants) >= 1 && Number(body.participants) <= 6
    && typeof body.dateId === 'string'
    && (body.dateId === 'flexibel' || new RegExp(`^${courseId}-\\d{2}\\.\\d{2}\\.\\d{4}$`).test(body.dateId))
    && typeof body.date === 'string' && body.date.length > 0 && body.date.length <= 200
    && typeof body.course === 'string' && body.course.length > 0 && body.course.length <= 200
    && (body.lang === 'de' || body.lang === 'ru');
}

// Best-effort Rate-Limit (pro Serverless-Instanz): max. 5 Anfragen / 10 Min pro IP
const attempts = new Map<string, { count: number; resetAt: number }>();
function rateLimit(ip: string): boolean {
  const now = Date.now();
  const e = attempts.get(ip);
  if (!e || e.resetAt < now) { attempts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 }); return true; }
  if (e.count >= 5) return false;
  e.count++; return true;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, reason: 'method' });

  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || 'unknown';
  if (!rateLimit(ip)) return res.status(429).json({ ok: false, reason: 'rate_limit' });

  const b = (req.body || {}) as Record<string, unknown>;

  // Honeypot: Bots füllen das versteckte Feld aus → stillschweigend "OK"
  if (str(b.website, 100)) return res.status(200).json({ ok: true });

  const name = str(b.name, 120);
  const phone = str(b.phone, 40);
  const email = str(b.email, 160);
  const course = str(b.course, 200);
  const date = str(b.date, 200);
  const message = str(b.message, 4000);
  const lang = b.lang === 'ru' ? 'ru' : 'de';

  if (!validateCourseInquiry(b)) return res.status(400).json({ ok: false, reason: 'invalid_fields' });
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Preview validation is real; delivery is deliberately disabled on branch deployments.
  if (process.env.VERCEL_ENV === 'preview') return res.status(200).json({ ok: true, preview: true });

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    console.error('[contact] RESEND_API_KEY is not set');
    return res.status(500).json({ ok: false, reason: 'config_error' });
  }
  const to = process.env.CONTACT_TO || 'zambrovskij@gmail.com';

  const rows: [string, string][] = [
    ['Name', name],
    ['Telefon', phone],
    ['E-Mail', email || '—'],
    ['Kurs', course || '—'],
    ['Wunschtermin', date || '—'],
    ['Anzahl der Teilnehmenden', String(b.participants)],
    ['Sprache der Seite', lang === 'ru' ? 'Russisch' : 'Deutsch'],
  ];
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px;">
      <h2 style="color:#0c4a6e;margin:0 0 16px;">⛵ Neue Anfrage über pontarea.de</h2>
      <table style="width:100%;border-collapse:collapse;font-size:15px;">
        ${rows.map(([k, v]) => `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;width:160px;">${k}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;"><strong>${esc(v)}</strong></td></tr>`).join('')}
      </table>
      ${message ? `<h3 style="color:#0c4a6e;margin:24px 0 8px;">Nachricht</h3><p style="white-space:pre-wrap;color:#0f172a;line-height:1.6;">${esc(message)}</p>` : ''}
      ${emailValid ? '<p style="color:#94a3b8;font-size:12px;margin-top:24px;">Du kannst direkt auf diese E-Mail antworten – die Antwort geht an den Kunden.</p>' : ''}
    </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + (message ? `\n\nNachricht:\n${message}` : '');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Pontarea Anfragen <noreply@pontarea.de>',
        to: [to],
        ...(emailValid ? { reply_to: email } : {}),
        subject: `Neue Anfrage: ${name}${course ? ` – ${course}` : ''}`.slice(0, 200),
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error('[contact] Resend error', r.status, await r.text().catch(() => ''));
      return res.status(502).json({ ok: false, reason: 'send_failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] fetch failed', err);
    return res.status(502).json({ ok: false, reason: 'send_failed' });
  }
}
