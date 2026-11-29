import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const courseNames = {
  kapitaenkurs: 'Kapitänkurs B',
  hafenmanoever: 'Hafenmanöver – Aufbaukurs',
  frauenkurs: 'Sie legt selbst an',
};

const line = (max: number) => z.string().trim().min(1).max(max).regex(/^[^\p{Cc}\p{Zl}\p{Zp}]+$/u);
const address = z.object({
  street: line(160),
  postalCode: line(24),
  city: line(100),
  country: line(80),
});
const intake = z.object({
  submissionId: z.uuid(),
  name: line(120),
  email: z.email().max(160),
  address,
  course: z.enum(['kapitaenkurs', 'hafenmanoever', 'frauenkurs']),
  start: z.union([z.literal(''), z.iso.date()]),
  participantNames: z.array(line(120)).min(1).max(6),
  billing: z.object({ name: line(160), address }).optional(),
  lang: z.enum(['de', 'ru']),
});

const confirmation = {
  de: {
    subject: 'Pontarea hat deine Teilnehmerdaten erhalten',
    text: 'Vielen Dank! Wir haben deine Teilnehmerdaten erhalten. Als Nächstes senden wir dir den Vertrag per E-Mail zur Durchsicht. Durch das Absenden des Formulars kommt noch kein Vertrag zustande.',
  },
  ru: {
    subject: 'Pontarea получила твою анкету',
    text: 'Спасибо! Мы получили твою анкету. Следующим письмом мы пришлём договор для ознакомления. Отправка анкеты не заключает договор.',
  },
};

const attempts = new Map<string, number>();
const windowMs = 10 * 60 * 1000;
let windowEnd = 0;
function allowSubmission(ip: string, email: string) {
  const now = Date.now();
  if (now >= windowEnd) {
    attempts.clear();
    windowEnd = now + windowMs;
  }
  const ipKey = 'ip:' + ip;
  const emailKey = 'mail:' + email.toLowerCase();
  const ipCount = attempts.get(ipKey) ?? 0;
  const emailCount = attempts.get(emailKey) ?? 0;
  if (ipCount >= 8 || emailCount >= 4 || attempts.size >= 10_000) return false;
  attempts.set(ipKey, ipCount + 1);
  attempts.set(emailKey, emailCount + 1);
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  if (!/^application\/json(?:\s*;|$)/i.test(String(req.headers['content-type'] ?? ''))) {
    return res.status(415).json({ ok: false });
  }
  if (req.body?.website) return res.status(200).json({ ok: true });
  const production = process.env.VERCEL_ENV === 'production';
  const key = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO?.trim();
  const mail = key && recipient && z.email().safeParse(recipient).success ? { key, recipient } : null;
  if (production && !mail) {
    console.error('[participant-intake] mail is not configured');
    return res.status(503).json({ ok: false });
  }
  const parsed = intake.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, reason: 'invalid_fields' });

  // Review deployments validate fictitious submissions without sending email.
  if (!production || !mail) return res.status(200).json({ ok: true, preview: true });

  const { key: resendKey, recipient: staffAddress } = mail;
  const data = parsed.data;
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  if (!allowSubmission(ip, data.email)) return res.status(429).json({ ok: false, reason: 'rate_limit' });

  const from = 'Pontarea <noreply@pontarea.de>';
  const formatAddress = (value: z.infer<typeof address>) =>
    [value.street, [value.postalCode, value.city].join(' '), value.country].join('\n');
  const notice = confirmation[data.lang];
  const reference = data.submissionId;
  const internalText = [
    `Vorgang: ${reference}`,
    `Kurs: ${courseNames[data.course]}`,
    `Kursbeginn: ${data.start || 'Noch abzustimmen'}`,
    `Vertragspartner: ${data.name}`,
    `E-Mail: ${data.email}`,
    `Anschrift:\n${formatAddress(data.address)}`,
    `Teilnehmende (${data.participantNames.length}):\n${data.participantNames.join('\n')}`,
    data.billing ? `Abweichender Rechnungsempfänger:\n${data.billing.name}\n${formatAddress(data.billing.address)}` : 'Rechnung an Vertragspartner',
    `Sprache: ${data.lang === 'ru' ? 'Russisch' : 'Deutsch'}`,
  ].join('\n\n');

  try {
    const result = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `participant-intake/${reference}`,
        'x-batch-validation': 'strict',
      },
      body: JSON.stringify([
        { from, to: [staffAddress], reply_to: data.email, subject: 'Pontarea: Neue Teilnehmerdaten', text: internalText },
        { from, to: [data.email], reply_to: staffAddress, subject: notice.subject, text: notice.text },
      ]),
      signal: AbortSignal.timeout(10_000),
    });
    if (result.ok) {
      const response = await result.json();
      if (Array.isArray(response.data) && response.data.length === 2 && response.data.every((item: { id?: unknown }) => typeof item?.id === 'string')) {
        return res.status(200).json({ ok: true });
      }
    }
    console.error('[participant-intake] unexpected mail response', result.status);
  } catch {
    console.error('[participant-intake] mail request failed');
  }
  return res.status(502).json({ ok: false });
}
