import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Router } from 'wouter';
import App from '../src/web/app';
import { MEL_SUBJECT, melOnBoatContent, melOnBoatPath } from '../src/web/components/melOnBoatContent';

const languages = ['de', 'ru'] as const;
let openedMails: string[];

beforeEach(() => {
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  openedMails = [];
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { openedMails.push(this.href); });
});
afterEach(() => {
  cleanup(); localStorage.clear(); window.history.replaceState({}, '', '/');
  vi.unstubAllGlobals(); vi.unstubAllEnvs();
});

function open(path: string) {
  const fetch = vi.fn(async (_url: string) => ({ ok: false }));
  vi.stubGlobal('fetch', fetch);
  window.history.replaceState({}, '', path);
  render(<Router><App /></Router>);
  return () => fetch.mock.calls.filter(([url]) => !url.startsWith('/api/content'));
}
const field = (name: string) => document.querySelector(`[name="${name}"]`) as HTMLInputElement;
const fillRequired = () => {
  fireEvent.change(field('name'), { target: { value: 'Test & Person' } });
  fireEvent.change(field('email'), { target: { value: 'test@example.com' } });
};
const submit = () => fireEvent.submit(screen.getByRole('form'));

describe('MEL on Boat announcement', () => {
  it.each(languages)('%s: address decides the language and shows date and status', async lang => {
    localStorage.setItem('language', lang === 'de' ? 'ru' : 'de');
    open(melOnBoatPath(lang));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('MEL on Boat');
    await waitFor(() => expect(document.documentElement.lang).toBe(lang));
    expect(document.title).toBe(melOnBoatContent[lang].metaTitle);
    for (const [, value] of melOnBoatContent[lang].facts) expect(screen.getByText(value)).toBeTruthy();
  });

  it('short address follows the saved language and the switch keeps the form values', async () => {
    localStorage.setItem('language', 'ru');
    open('/mel-on-boat');
    await waitFor(() => expect(window.location.pathname).toBe('/ru/mel-on-boat'));
    fillRequired();
    fireEvent.click(screen.getByTitle('Auf Deutsch umschalten'));
    await waitFor(() => expect(window.location.pathname).toBe('/de/mel-on-boat'));
    expect(field('name').value).toBe('Test & Person');
  });

  it.each(languages)('%s: home links to it from the teaser, the mobile menu and the footer', lang => {
    open(`/${lang}`);
    expect(document.querySelectorAll(`a[href="${melOnBoatPath(lang)}"]`)).toHaveLength(3);
    expect(screen.getByRole('heading', { name: melOnBoatContent[lang].teaser.title })).toBeTruthy();
  });

  it.each(languages)('%s: form prepares its own local draft and never claims delivery', lang => {
    const calls = open(melOnBoatPath(lang));
    const { form, mail } = melOnBoatContent[lang];
    expect([...document.querySelectorAll('form [name]')].map(el => el.getAttribute('name'))).toEqual(['name', 'email', 'age', 'experience']);
    expect([...document.querySelectorAll('form [required]')].map(el => el.getAttribute('name'))).toEqual(['name', 'email']);
    fillRequired();
    fireEvent.change(field('age'), { target: { value: 'from13' } });
    fireEvent.change(field('experience'), { target: { value: 'newcomer' } });
    submit();
    expect(openedMails).toHaveLength(1);
    const url = new URL(openedMails[0]);
    expect(url.protocol + url.pathname).toBe('mailto:info@pontarea.de');
    expect(url.searchParams.get('subject')).toBe(MEL_SUBJECT);
    const body = url.searchParams.get('body')!;
    for (const part of ['Test & Person', 'test@example.com', form.ages.from13, form.experiences.newcomer, mail.source]) expect(body).toContain(part);
    expect(body).not.toMatch(/Vater|Папа/);
    expect(screen.getByText(form.opened)).toBeTruthy();
    expect(calls()).toHaveLength(0);
  });

  it('leaves optional values out when none were chosen', () => {
    open('/de/mel-on-boat');
    fillRequired();
    submit();
    const body = new URL(openedMails[0]).searchParams.get('body')!;
    for (const label of ['age', 'experience'] as const) expect(body).not.toContain(melOnBoatContent.de.mail[label]);
  });

  it('preview builds show the draft but do not open a mail program', () => {
    vi.stubEnv('PONTAREA_PREVIEW', 'true');
    const calls = open('/de/mel-on-boat');
    fillRequired();
    submit();
    expect(screen.getByText(melOnBoatContent.de.form.previewOpened)).toBeTruthy();
    expect(openedMails).toHaveLength(0);
    expect(calls()).toHaveLength(0);
  });

  it.each(languages)('%s: no prices, age limits, route or phone contacts', lang => {
    open(melOnBoatPath(lang));
    expect(JSON.stringify(melOnBoatContent[lang]) + document.body.textContent).not.toMatch(/€|EUR\b|Kroatien|Хорват|Marina|WhatsApp|\+49|14 bis 16|14–16/i);
    expect(document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"]')).toHaveLength(0);
  });

  it.each([
    ['de', 'nicht an die Munich Early Leaders gGmbH weiter'],
    ['ru', 'не передаём данные Munich Early Leaders gGmbH'],
  ] as const)('%s: privacy notice covers this inquiry', (lang, sentence) => {
    localStorage.setItem('language', lang);
    open('/datenschutz');
    expect(document.body.textContent).toContain('MEL on Boat');
    expect(document.body.textContent).toContain(sentence);
  });
});
