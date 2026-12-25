import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Router } from 'wouter';
import App from '../src/web/app';
import { fatherChildContent, pilotPath } from '../src/web/components/fatherChildContent';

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

describe('father and child announcement', () => {
  it.each(languages)('%s: address decides the language, even against the saved one', async lang => {
    localStorage.setItem('language', lang === 'de' ? 'ru' : 'de');
    open(pilotPath(lang));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(fatherChildContent[lang].title);
    await waitFor(() => expect(document.documentElement.lang).toBe(lang));
    expect(document.title).toBe(fatherChildContent[lang].metaTitle);
  });

  it('short and unknown-language addresses lead to the saved language', async () => {
    localStorage.setItem('language', 'ru');
    open('/vater-kind');
    await waitFor(() => expect(window.location.pathname).toBe('/ru/vater-kind'));
    cleanup();
    open('/fr/vater-kind');
    await waitFor(() => expect(window.location.pathname).toBe('/ru/vater-kind'));
  });

  it('language switch changes the address and keeps the form values', async () => {
    open('/de/vater-kind');
    fillRequired();
    fireEvent.change(field('month'), { target: { value: 'august' } });
    fireEvent.click(screen.getByTitle('Переключить на русский'));
    await waitFor(() => expect(window.location.pathname).toBe('/ru/vater-kind'));
    expect(field('name').value).toBe('Test & Person');
    expect(field('month').value).toBe('august');
  });

  it.each(languages)('%s: every home link is marked as an announcement', lang => {
    open(`/${lang}`);
    const links = [...document.querySelectorAll(`a[href="${pilotPath(lang)}"]`)];
    expect(links).toHaveLength(3); // desktop, mobile, footer
    for (const link of links) expect(link.textContent).toContain(fatherChildContent[lang].announcement);
  });

  it.each(languages)('%s: form prepares a local draft to the published address and never claims delivery', lang => {
    const calls = open(pilotPath(lang));
    const { form, mail } = fatherChildContent[lang];
    expect([...document.querySelectorAll('form [name]')].map(el => el.getAttribute('name'))).toEqual(['name', 'email', 'month', 'age']);
    expect([...document.querySelectorAll('form [required]')].map(el => el.getAttribute('name'))).toEqual(['name', 'email']);
    fillRequired();
    fireEvent.change(field('month'), { target: { value: 'september' } });
    fireEvent.change(field('age'), { target: { value: 'from10' } });
    submit();
    expect(openedMails).toHaveLength(1);
    const url = new URL(openedMails[0]);
    expect(url.protocol + url.pathname).toBe('mailto:info@pontarea.de');
    expect([...url.searchParams.keys()]).toEqual(['subject', 'body']);
    const body = url.searchParams.get('body')!;
    for (const part of ['Test & Person', 'test@example.com', form.months.september, form.ages.from10, mail.source]) expect(body).toContain(part);
    expect(screen.getByText(form.opened)).toBeTruthy();
    expect(screen.getByText(form.submitHint)).toBeTruthy();
    expect(calls()).toHaveLength(0);
  });

  it('leaves the age group out when none was chosen', () => {
    open('/de/vater-kind');
    fillRequired();
    submit();
    expect(new URL(openedMails[0]).searchParams.get('body')).not.toContain(fatherChildContent.de.mail.age);
  });

  it('preview builds show the draft but do not open a mail program', () => {
    vi.stubEnv('PONTAREA_PREVIEW', 'true');
    const calls = open('/de/vater-kind');
    fillRequired();
    submit();
    expect(screen.getByText(fatherChildContent.de.form.previewOpened)).toBeTruthy();
    expect(openedMails).toHaveLength(0);
    expect(calls()).toHaveLength(0);
  });

  it('copies text and the link in the current language without any request', async () => {
    const writeText = vi.fn(async (_text: string) => {});
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: { writeText } }));
    const calls = open('/ru/vater-kind');
    fireEvent.click(screen.getByRole('button', { name: fatherChildContent.ru.mothers.copy }));
    await screen.findByText(fatherChildContent.ru.mothers.copied);
    expect(writeText.mock.calls[0][0]).toMatch(/\/ru\/vater-kind$/);
    expect(calls()).toHaveLength(0);
  });

  it.each(languages)('%s: no dates, prices, capacity, distances or phone contacts', lang => {
    open(pilotPath(lang));
    const text = JSON.stringify(fatherChildContent[lang]) + document.body.textContent;
    expect(text).not.toMatch(/\d{1,2}\.\d{2}\.|€|EUR\b|\bKabine|кают|\d+ ?(km|км|Minuten|минут)|Ždrelac|WhatsApp|\+49/i);
    expect(text).toContain(lang === 'de' ? 'Voraussichtlich August oder September 2027' : 'Предположительно август или сентябрь 2027');
    expect(document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"]')).toHaveLength(0);
  });

  it.each([
    ['de', 'Name des Elternteils und E-Mail-Adresse', 'bis zu 6 Monate nach Abschluss der Kommunikation'],
    ['ru', 'Имя родителя и адрес электронной почты', 'не дольше 6 месяцев'],
  ] as const)('%s: privacy notice and form cover the non-binding interest e-mail', (lang, data, retention) => {
    localStorage.setItem('language', lang);
    open('/datenschutz');
    for (const text of [data, retention, '2027']) expect(document.body.textContent).toContain(text);
    const { privacy } = fatherChildContent[lang].form;
    for (const text of ['info@pontarea.de', retention]) expect(privacy).toContain(text);
  });

  it('states the agreed qualifications without calling Dasha a psychologist', () => {
    expect(fatherChildContent.de.team.concept.join(' ')).toContain('Wir sind beide zertifizierte Verfahrensbeistände und verfügen über eine akademische Ausbildung.');
    expect(JSON.stringify(fatherChildContent)).not.toMatch(/\bBindung|привязанност|Psychologin\b|\bпсихолог\b|\bMBA\b|\bDr\./iu);
  });
});
