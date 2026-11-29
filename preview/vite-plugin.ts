import type { Plugin } from 'vite';
import { previewContent } from './content';
import { validateCourseInquiry } from '../src/shared/courseInquiry';

/** Local preview endpoints only. No credentials, CMS writes or outbound e-mail. */
export function coursePreviewPlugin(): Plugin {
  return {
    name: 'pontarea-courses-2027-preview',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const endpoint = (req.url || '').split('?')[0];
        const send = (code: number, body: unknown) => {
          res.statusCode = code;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(body));
        };
        if (endpoint === '/content') {
          return send(req.method === 'GET' ? 200 : 403, req.method === 'GET' ? previewContent : { ok: false, reason: 'preview_read_only' });
        }
        if (endpoint !== '/contact') return next();
        if (req.method !== 'POST') return send(405, { ok: false });
        try {
          let raw = '';
          for await (const part of req) { raw += part; if (raw.length > 20_000) return send(413, { ok: false }); }
          const body = JSON.parse(raw);
          if (!validateCourseInquiry(body)) return send(400, { ok: false, reason: 'invalid_fields' });
          return send(200, { ok: true, preview: true });
        } catch { return send(400, { ok: false }); }
      });
    },
  };
}
