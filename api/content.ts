import type { VercelRequest, VercelResponse } from '@vercel/node';
import { put, list } from '@vercel/blob';
import { previewContent, upgradeLegacyCourseContent } from '../preview/content';

const BLOB_PATH = 'site/content.json';
const MAX_BYTES = 600_000;

async function verifyToken(token: string, secret: string): Promise<boolean> {
  try {
    const dot = token.lastIndexOf('.');
    if (dot <= 0) return false;
    const payload = Buffer.from(token.slice(0, dot), 'base64url').toString('utf8');
    const sig = Buffer.from(token.slice(dot + 1), 'base64url');
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('HMAC', key, sig, enc.encode(payload));
    if (!ok) return false;
    const parts = payload.split(':');
    if (parts[0] !== 'session' && parts[0] !== 'magic') return false;
    const expiry = parseInt(parts[1]);
    return !isNaN(expiry) && Date.now() < expiry;
  } catch {
    return false;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  // Branch previews use an isolated, reviewed snapshot. Never write production CMS.
  if (process.env.VERCEL_ENV === 'preview') {
    if (req.method === 'GET') return res.status(200).json(previewContent);
    return res.status(403).json({ ok: false, reason: 'preview_read_only' });
  }

  // Neue Blob-Stores nutzen OIDC (BLOB_STORE_ID); ältere den langen Token.
  const blobConfigured = !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

  if (req.method === 'GET') {
    if (!blobConfigured) return res.status(200).json({ configured: false });
    try {
      const { blobs } = await list({ prefix: BLOB_PATH, limit: 1 });
      if (!blobs.length) return res.status(200).json({ configured: true });
      const r = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) return res.status(200).json({ configured: true });
      const data = await r.json();
      return res.status(200).json({ configured: true, ...upgradeLegacyCourseContent(data) });
    } catch (err) {
      console.error('[content] GET failed:', err);
      return res.status(200).json({ configured: true, error: 'read_failed' });
    }
  }

  if (req.method === 'POST') {
    const secret = process.env.ADMIN_JWT_SECRET;
    if (!secret) return res.status(500).json({ ok: false, reason: 'config_error' });

    const auth = (req.headers.authorization as string) || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    if (!token || !(await verifyToken(token, secret))) {
      return res.status(401).json({ ok: false, reason: 'unauthorized' });
    }
    if (!blobConfigured) return res.status(503).json({ ok: false, reason: 'storage_not_configured' });

    const body = req.body as { translations?: unknown; content?: unknown };
    if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, reason: 'bad_body' });

    const data = {
      translations: body.translations && typeof body.translations === 'object' ? body.translations : {},
      content: body.content && typeof body.content === 'object' ? body.content : {},
      updatedAt: Date.now(),
    };
    const json = JSON.stringify(data);
    if (json.length > MAX_BYTES) return res.status(413).json({ ok: false, reason: 'too_large' });

    try {
      await put(BLOB_PATH, json, {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        cacheControlMaxAge: 60,
      });
      return res.status(200).json({ ok: true, updatedAt: data.updatedAt });
    } catch (err) {
      console.error('[content] POST failed:', err);
      return res.status(500).json({ ok: false, reason: 'write_failed' });
    }
  }

  return res.status(405).json({ ok: false, reason: 'method' });
}
