import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { LanguageProvider } from '../src/web/contexts/LanguageContext';
import { LanguageSwitcher } from '../src/web/components/LanguageSwitcher';
import { CourseInquiryForm } from '../src/web/components/CourseInquiryForm';
import { previewContent } from '../preview/content';
import handler from '../api/contact';
import contentHandler from '../api/content';
import HomePage from '../src/web/pages/index';
import { faqContent } from '../src/web/components/faqContent';

afterEach(() => { cleanup(); localStorage.clear(); window.history.replaceState({}, '', '/'); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

function renderForm(lang: 'de' | 'ru') {
  localStorage.setItem('language', lang);
  return render(<LanguageProvider><LanguageSwitcher /><CourseInquiryForm /></LanguageProvider>);
}
function mockFetch(ok: boolean, result: object = { ok: true, preview: true }) {
  return vi.fn(async (url: string) => ({ ok: url.startsWith('/api/content') || ok, headers: new Headers({ 'content-type': 'application/json' }), json: async () => url.startsWith('/api/content') ? previewContent : result }));
}
function fill() {
  fireEvent.change(document.querySelector('[name="name"]')!, { target: { value: 'Test Person' } });
  fireEvent.change(document.querySelector('[name="email"]')!, { target: { value: 'test@example.com' } });
  fireEvent.change(document.querySelector('[name="participants"]')!, { target: { value: '2' } });
}

describe('DE/RU course inquiry', () => {
  it.each(['de', 'ru'] as const)('%s: FAQ and search data do not advertise the retired course', lang => {
    expect(JSON.stringify(faqContent[lang])).not.toMatch(/Sie legt selbst an|Я швартуюсь сама|Она швартуется сама|frauenkurs|kurs-ona/iu);
  });
  for (const lang of ['de', 'ru'] as const) {
    it(`${lang}: both active courses select the correct course/date and accept optional phone`, async () => {
      const fetch = mockFetch(true); vi.stubGlobal('fetch', fetch); renderForm(lang);
      for (const [pkg, date] of [['kapitaenkurs','kapitaenkurs-08.05.2027'],['hafenmanoever','hafenmanoever-15.05.2027']]) {
        act(() => window.dispatchEvent(new CustomEvent('pontarea:preselect', { detail: { pkg, date } })));
        await waitFor(() => expect((document.querySelector('[name="courseId"]') as HTMLSelectElement).value).toBe(pkg));
        expect((document.querySelector('[name="dateId"]') as HTMLSelectElement).value).toBe(date);
        const options = [...document.querySelectorAll('[name="dateId"] option')].map(o => (o as HTMLOptionElement).value);
        expect(options).toEqual([date, 'flexibel']);
        fill();
        fireEvent.submit(screen.getByRole('form'));
        await screen.findByText(lang === 'de' ? /Testanfrage angenommen/ : /Тестовая заявка принята/);
        const request = fetch.mock.calls.filter(call => call[0] === '/api/contact').at(-1) as unknown as [string, RequestInit];
        expect(JSON.parse(request[1].body as string)).toMatchObject({ courseId: pkg, dateId: date, participants: 2, lang, email: 'test@example.com', phone: '' });
      }
    });
    it(`${lang}: failure keeps values, language switching keeps IDs, retry works`, async () => {
      const fetch = mockFetch(false, { ok: false }); vi.stubGlobal('fetch', fetch); renderForm(lang);
      act(() => window.dispatchEvent(new CustomEvent('pontarea:preselect', { detail: { pkg: 'kapitaenkurs', date: 'kapitaenkurs-08.05.2027' } })));
      fill();
      fireEvent.submit(screen.getByRole('form'));
      await screen.findByRole('alert');
      fireEvent.click(screen.getByTitle(lang === 'de' ? 'Переключить на русский' : 'Auf Deutsch umschalten'));
      expect((document.querySelector('[name="name"]') as HTMLInputElement).value).toBe('Test Person');
      expect((document.querySelector('[name="dateId"]') as HTMLSelectElement).value).toBe('kapitaenkurs-08.05.2027');
      expect((document.querySelector('[name="participants"]') as HTMLInputElement).value).toBe('2');
      vi.stubGlobal('fetch', mockFetch(true));
      fireEvent.submit(screen.getByRole('form'));
      await screen.findByText(lang === 'de' ? /Тестовая заявка принята/ : /Testanfrage angenommen/);
    });
  }
  it.each(['de', 'ru'] as const)('%s: a retired inquiry link and event cannot preselect the old course', lang => {
    window.history.replaceState({}, '', '/' + lang + '?course=frauenkurs#kontakt');
    vi.stubGlobal('fetch', mockFetch(true)); renderForm(lang);
    const select = document.querySelector('[name="courseId"]') as HTMLSelectElement;
    expect([...select.options].map(o => o.value)).toEqual(['', 'kapitaenkurs', 'hafenmanoever']);
    act(() => window.dispatchEvent(new CustomEvent('pontarea:preselect', { detail: { pkg: 'frauenkurs' } })));
    expect(select.value).toBe('');
  });
  it('messenger link uses the same form, and changing course resets an incompatible date', async () => {
    window.history.replaceState({}, '', '/ru?course=hafenmanoever#kontakt');
    vi.stubGlobal('fetch', mockFetch(true)); renderForm('ru');
    expect((document.querySelector('[name="courseId"]') as HTMLSelectElement).value).toBe('hafenmanoever');
    fireEvent.change(document.querySelector('[name="dateId"]')!, { target: { value: 'hafenmanoever-15.05.2027' } });
    fireEvent.change(document.querySelector('[name="courseId"]')!, { target: { value: 'kapitaenkurs' } });
    expect((document.querySelector('[name="dateId"]') as HTMLSelectElement).value).toBe('flexibel');
    expect((document.querySelector('[name="email"]') as HTMLInputElement).required).toBe(true);
    expect((document.querySelector('[name="phone"]') as HTMLInputElement).required).toBe(false);
  });
  it('the two public course buttons connect to the shared form and the packet overrides old CMS values', async () => {
    vi.stubGlobal('fetch', mockFetch(true));
    Element.prototype.scrollIntoView = vi.fn();
    localStorage.setItem('language', 'de');
    render(<LanguageProvider><HomePage /></LanguageProvider>);
    await waitFor(() => expect(document.querySelector('#kurs-kapitaen')).not.toBeNull());
    expect(document.querySelector('#kurs-ona')).toBeNull();
    const buttons = [...document.querySelectorAll('#kurse button')].filter(button => button.textContent === 'Kursangebot anfragen');
    expect(buttons).toHaveLength(2);
    for (const [index, courseId] of ['kapitaenkurs','hafenmanoever'].entries()) {
      fireEvent.click(buttons[index]);
      expect((document.querySelector('[name="courseId"]') as HTMLSelectElement).value).toBe(courseId);
    }
    expect(document.querySelector('#kurse')!.textContent).not.toContain('01.05.2027');
    expect(document.querySelector('#kosten')!.textContent).not.toContain('€42');
    expect(document.querySelector('#faq')!.textContent).not.toContain('€200–250');
    expect(document.querySelector('#retreat-anfrage form')).not.toBeNull();
  });
});

describe('real delivery handler with mocked Resend', () => {
  function response() {
    const res: any = { code: 0, body: null, setHeader: vi.fn(), status(code: number) { res.code = code; return res; }, json(body: unknown) { res.body = body; return res; } }; return res;
  }
  const valid = { name: 'Test Person', email: 'test@example.com', phone: '', courseId: 'kapitaenkurs', course: 'Kapitänkurs B', dateId: 'kapitaenkurs-08.05.2027', date: '08.05.2027', participants: 2, lang: 'de' };
  let ip = 0;
  const req = (body: object) => ({ method: 'POST', headers: { 'x-forwarded-for': `test-${++ip}` }, body }) as any;
  it('rejects missing e-mail, invalid participant count and mismatched course/date without sending', async () => {
    const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    for (const body of [{ ...valid, email: '' }, { ...valid, participants: 7 }, { ...valid, dateId: 'hafenmanoever-15.05.2027' }, { ...valid, courseId: '' }, { ...valid, courseId: 'frauenkurs', dateId: 'flexibel' }]) {
      const res = response(); await handler(req(body), res); expect(res.code).toBe(400);
    }
    expect(fetch).not.toHaveBeenCalled();
  });
  it('delivers DE/RU details including participant count and reply address only after provider acceptance', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-only'); vi.stubEnv('VERCEL_ENV', 'production');
    const fetch = vi.fn(async () => ({ ok: true })); vi.stubGlobal('fetch', fetch);
    for (const lang of ['de','ru']) {
      const res = response(); await handler(req({ ...valid, lang }), res);
      expect(res.body).toEqual({ ok: true });
      const mail = JSON.parse((fetch.mock.calls.at(-1) as any)[1].body);
      expect(mail.reply_to).toBe('test@example.com');
      expect(mail.text).toContain('Anzahl der Teilnehmenden: 2');
      expect(mail.text).toContain(lang === 'ru' ? 'Russisch' : 'Deutsch');
      expect(mail.text).toContain('08.05.2027');
    }
  });
  it('provider failure returns an error and previews never contact provider', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-only'); vi.stubEnv('VERCEL_ENV', 'production');
    const fetch = vi.fn(async () => ({ ok: false, status: 502, text: async () => 'test failure' })); vi.stubGlobal('fetch', fetch);
    const res = response(); await handler(req(valid), res); expect(res.code).toBe(502);
    fetch.mockClear(); vi.stubEnv('VERCEL_ENV', 'preview');
    const preview = response(); await handler(req(valid), preview);
    expect(preview.body).toEqual({ ok: true, preview: true }); expect(fetch).not.toHaveBeenCalled();
  });
  it('preview CMS is isolated and read-only', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    const read = response(); await contentHandler({ method: 'GET' } as any, read);
    expect(read.body).toEqual({ configured: true, preview: true });
    expect(previewContent.translations.ru.courses.womenSolo.title).toBe('Я швартуюсь сама');
    expect(previewContent.translations.de.courses.harbor.dates).toBe('15.05.2027');
    const write = response(); await contentHandler({ method: 'POST', body: {} } as any, write);
    expect(write.code).toBe(403); expect(fetch).not.toHaveBeenCalled();
  });
});
