import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PageFaq } from '../src/web/components/PageFaq';
import { LanguageProvider } from '../src/web/contexts/LanguageContext';

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

function renderPage(language: 'ru' | 'de') {
  localStorage.setItem('language', language);
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false })));
  return render(<LanguageProvider>
    <main id="page-content">
      <section id="retreat-logistik">
        <h2>{language === 'ru' ? 'Логистика ретритов' : 'Retreat-Logistik'}</h2>
        <p>{language === 'ru' ? 'Можно организовать трансфер' : 'Wir organisieren auf Wunsch einen Transfer.'}</p>
      </section>
      <PageFaq />
    </main>
  </LanguageProvider>);
}

describe('page search and FAQ', () => {
  it('finds a keyword inside a collapsed answer and opens that answer', async () => {
    renderPage('ru');
    const question = screen.getByRole('button', { name: /В какой марине начинается курс/ });
    expect(question.getAttribute('aria-expanded')).toBe('false');

    const search = screen.getByRole('searchbox', { name: 'Поиск по странице' });
    fireEvent.change(search, { target: { value: 'Шибеник' } });
    const list = await screen.findByRole('list', { name: 'Результаты поиска' });
    const result = within(list).getByRole('link', { name: /В какой марине начинается курс/ });
    expect(result.getAttribute('href')).toBe('#faq-marina');
    fireEvent.click(result);
    expect(question.getAttribute('aria-expanded')).toBe('true');

    fireEvent.change(search, { target: { value: 'трансфер' } });
    const section = await within(list).findByRole('link', { name: /Логистика ретритов/ });
    expect(section.getAttribute('href')).toBe('#retreat-logistik');
  });

  it('finds German text without typing umlauts and handles missing results', async () => {
    renderPage('de');
    const search = screen.getByRole('searchbox', { name: 'Auf der Seite suchen' });
    fireEvent.change(search, { target: { value: 'Prufungsgebuhr' } });
    expect(await screen.findByRole('link', { name: /Wie läuft die Prüfung/ })).toBeTruthy();

    fireEvent.change(search, { target: { value: 'xyz123' } });
    expect(await screen.findByText(/Keine Treffer/)).toBeTruthy();
  });
});
