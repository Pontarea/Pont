import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import ParticipantIntake from '../src/web/pages/participant-intake';

vi.mock('../src/web/contexts/LanguageContext', () => ({
  useLanguage: () => ({
    language: 'de', setLanguage: vi.fn(),
    getTranslations: () => ({ courses: {
      captain: { title: 'Kapitänkurs B' }, harbor: { title: 'Hafenmanöver' }, womenSolo: { title: 'Sie legt selbst an' },
    } }),
  }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState({}, '', '/');
});

it('prefills the agreed course and retries the same submission without losing inputs', async () => {
  window.history.replaceState({}, '', '/teilnehmerdaten?lang=ru&course=hafenmanoever&start=2027-05-15');
  const fetch = vi.fn<(_url: string, _options: RequestInit) => Promise<Response>>()
    .mockResolvedValueOnce(Response.json({ ok: false }, { status: 502 }))
    .mockResolvedValueOnce(Response.json({ ok: true, preview: true }));
  vi.stubGlobal('fetch', fetch);
  render(<ParticipantIntake />);
  expect(screen.getByRole('heading').textContent).toBe('Анкета участника яхтенного курса');
  const fields = {
    'Имя и фамилия или название компании': 'Alex Beispiel',
    'Электронная почта': 'alex@example.com',
    'Улица и номер дома': 'Musterstraße 1',
    'Почтовый индекс': '00000',
    'Город': 'Musterstadt',
    'Страна': 'Deutschland',
  };
  for (const [label, value] of Object.entries(fields)) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole('button', { name: 'Отправить анкету' }));
  await screen.findByRole('alert');
  expect((screen.getByLabelText('Электронная почта') as HTMLInputElement).value).toBe('alex@example.com');
  fireEvent.click(screen.getByRole('button', { name: 'Отправить анкету' }));
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Письма не отправлялись.'));
  expect(fetch).toHaveBeenCalledTimes(2);
  const requests = fetch.mock.calls.map(([, options]) => JSON.parse(String(options.body)));
  expect(requests[0]).toMatchObject({ lang: 'ru', course: 'hafenmanoever', start: '2027-05-15', participantNames: ['Alex Beispiel'] });
  expect(requests[1].submissionId).toBe(requests[0].submissionId);
});
