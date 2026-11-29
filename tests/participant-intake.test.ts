// @vitest-environment node
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it, vi } from 'vitest';
import handler from '../api/participant-intake';

const address = { street: 'Musterstraße 1', postalCode: '00000', city: 'Musterstadt', country: 'Deutschland' };
const sample = {
  submissionId: '4fe090a9-6de9-427d-b68e-c8f565a8a07d',
  name: 'Alex Beispiel', email: 'alex@example.com', address, course: 'hafenmanoever', start: '2027-05-15',
  participantNames: ['Alex Beispiel'], billing: { name: 'Beispielfirma', address }, lang: 'ru',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

async function submit(body: unknown) {
  const res = { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() };
  const req = {
    method: 'POST', body, headers: { 'content-type': 'application/json' }, socket: { remoteAddress: '192.0.2.1' },
  };
  await handler(req as unknown as VercelRequest, res as unknown as VercelResponse);
  return res;
}

describe('participant intake delivery', () => {
  it('sends the data to Pontarea and a personal-data-free Russian receipt to the participant', async () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    vi.stubEnv('CONTACT_TO', 'pontarea@example.com');
    vi.stubEnv('RESEND_API_KEY', 'test-only');
    const fetch = vi.fn(async (_url: string, _options: RequestInit) =>
      Response.json({ data: [{ id: 'staff-id' }, { id: 'participant-id' }] }));
    vi.stubGlobal('fetch', fetch);
    const res = await submit(sample);
    expect(res.json).toHaveBeenCalledWith({ ok: true });
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails/batch');
    expect(options.headers).toMatchObject({ 'Idempotency-Key': `participant-intake/${sample.submissionId}` });
    const [staff, participant] = JSON.parse(String(options.body));
    expect(staff.to).toEqual(['pontarea@example.com']);
    expect(staff.reply_to).toBe('alex@example.com');
    expect(staff.text).toContain('Beispielfirma');
    expect(staff.text).toContain('Teilnehmende (1)');
    expect(participant.to).toEqual(['alex@example.com']);
    expect(participant.text).toContain('договор для ознакомления');
    expect(participant.text).not.toMatch(/Musterstra|Beispielfirma|Alex Beispiel/);
  });

  it('does not send email in preview and rejects invalid addresses', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    expect((await submit(sample)).json).toHaveBeenCalledWith({ ok: true, preview: true });
    expect((await submit({ ...sample, address: { ...address, street: ' ' } })).status).toHaveBeenCalledWith(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('does not report success when the provider accepts fewer than two messages', async () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    vi.stubEnv('RESEND_API_KEY', 'test-only');
    vi.stubEnv('CONTACT_TO', 'pontarea@example.com');
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ data: [{ id: 'staff-id' }] })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await submit({ ...sample, lang: 'de' })).status).toHaveBeenCalledWith(502);
  });
});
