import { useRef, useState, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { COURSE_KEYS, isCourseId } from '../../shared/courseInquiry';
import { useLanguage } from '../contexts/LanguageContext';

const copy = {
  de: {
    title: 'Teilnehmerdaten für deinen Segelkurs',
    intro: 'Mit deinen Angaben bereiten wir den Vertrag und die Rechnung vor. Den Vertrag erhältst du anschließend per E-Mail zur Durchsicht. Durch das Absenden kommt noch kein Vertrag zustande.',
    course: 'Kurs', choose: 'Kurs auswählen', start: 'Vereinbarter Kursbeginn (optional)',
    count: 'Anzahl der Teilnehmenden', self: 'Ich nehme selbst teil',
    participant: 'Vor- und Nachname der teilnehmenden Person',
    contact: 'Vertragspartner', name: 'Vor- und Nachname oder Firmenname', email: 'E-Mail-Adresse',
    street: 'Straße und Hausnummer', postalCode: 'Postleitzahl', city: 'Ort', country: 'Land',
    separate: 'Die Rechnung geht an eine andere Person oder Firma', billing: 'Rechnungsempfänger',
    submit: 'Teilnehmerdaten absenden', sending: 'Wird gesendet …',
    success: 'Deine Teilnehmerdaten sind eingegangen. Wir haben dir eine Bestätigung gesendet. Als Nächstes erhältst du den Vertrag per E-Mail zur Durchsicht.',
    preview: 'Das Formular wurde im Test geprüft. Es wurden keine E-Mails gesendet.',
    error: 'Der Versand konnte nicht bestätigt werden. Deine Eingaben sind noch da. Bitte versuche es erneut.',
    rate: 'Zu viele Versuche. Bitte versuche es in ein paar Minuten erneut.',
    privacy: 'Wir verwenden diese Angaben zur Vorbereitung von Vertrag und Rechnung sowie zur Kommunikation per E-Mail. Die Daten werden über Resend per E-Mail an Pontarea übermittelt. Vertragspartner ist CMT EXPERT SERVIS s.r.o.',
    privacyLink: 'Datenschutzhinweise', test: 'Vorschau. Bitte nur fiktive Daten eingeben.',
  },
  ru: {
    title: 'Анкета участника яхтенного курса',
    intro: 'По этим данным мы подготовим договор и счёт. Договор пришлём по электронной почте для ознакомления. Отправка анкеты не заключает договор.',
    course: 'Курс', choose: 'Выбери курс', start: 'Согласованная дата начала (необязательно)',
    count: 'Количество участников', self: 'Я участвую в курсе',
    participant: 'Имя и фамилия участника',
    contact: 'Данные для договора', name: 'Имя и фамилия или название компании', email: 'Электронная почта',
    street: 'Улица и номер дома', postalCode: 'Почтовый индекс', city: 'Город', country: 'Страна',
    separate: 'Счёт нужно выставить на другое лицо или компанию', billing: 'Данные для счёта',
    submit: 'Отправить анкету', sending: 'Отправляем …',
    success: 'Мы получили твою анкету и отправили подтверждение. Следующим письмом пришлём договор для ознакомления.',
    preview: 'Анкета проверена в тестовом режиме. Письма не отправлялись.',
    error: 'Не удалось подтвердить отправку. Введённые данные сохранились в форме. Попробуй ещё раз.',
    rate: 'Слишком много попыток. Попробуй ещё раз через несколько минут.',
    privacy: 'Мы используем эти данные для подготовки договора и счёта и для связи по электронной почте. Данные отправляются в Pontarea по электронной почте через Resend. Сторона договора — CMT EXPERT SERVIS s.r.o.',
    privacyLink: 'Обработка персональных данных', test: 'Предпросмотр. Используй только вымышленные данные.',
  },
};

const control = 'mt-1 block h-12 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-700';
const fields = 'grid min-w-0 gap-4 sm:grid-cols-2 [&>label]:flex [&>label]:min-w-0 [&>label]:flex-col [&>label]:justify-between';
const selectControl = `${control} appearance-none pr-9`;
const selectIcon = 'pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-600';
const previewBuild = import.meta.env.DEV || import.meta.env.PONTAREA_PREVIEW;

type Language = keyof typeof copy;

function AddressFields({ billing = false, labels }: { billing?: boolean; labels: typeof copy[Language] }) {
  const field = (key: string) => billing ? `billing-${key}` : key;
  const section = billing ? 'billing' : 'shipping';
  return (
    <div className={fields}>
      <label className="sm:col-span-2">{labels.street}<input className={control} name={field('street')} autoComplete={`${section} address-line1`} maxLength={160} required /></label>
      <label>{labels.postalCode}<input className={control} name={field('postalCode')} autoComplete={`${section} postal-code`} maxLength={24} required /></label>
      <label>{labels.city}<input className={control} name={field('city')} autoComplete={`${section} address-level2`} maxLength={100} required /></label>
      <label className="sm:col-span-2">{labels.country}<input className={control} name={field('country')} autoComplete={`${section} country-name`} maxLength={80} required /></label>
    </div>
  );
}

export default function ParticipantIntake() {
  const { getTranslations, language: siteLanguage, setLanguage } = useLanguage();
  const [params] = useState(() => new URLSearchParams(window.location.search));
  const lang = params.get('lang');
  const [language, setFormLanguage] = useState<Language>(lang === 'ru' || lang === 'de' ? lang : siteLanguage);
  const labels = copy[language];
  const [count, setCount] = useState(1);
  const [self, setSelf] = useState(true);
  const [billing, setBilling] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'preview' | 'error' | 'rate'>('idle');
  const retry = useRef({ payload: '', key: '' });
  const sending = useRef(false);
  const initialCourse = params.get('course');
  const initialStart = params.get('start') || '';
  const translations = getTranslations(language);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus('sending');
    try {
      const values = new FormData(event.currentTarget);
      const get = (key: string) => String(values.get(key) ?? '').trim();
      const readAddress = (prefix = '') => ({
        street: get(prefix + 'street'),
        postalCode: get(prefix + 'postalCode'),
        city: get(prefix + 'city'),
        country: get(prefix + 'country'),
      });
      const name = get('name');
      const data = {
        name, email: get('email'), address: readAddress(), course: get('course'), start: get('start'),
        participantNames: Array.from({ length: count }, (_, index) => self && index === 0 ? name : get(`participant-${index}`)),
        billing: billing ? { name: get('billing-name'), address: readAddress('billing-') } : undefined,
        lang: language, website: get('website'),
      };
      const payload = JSON.stringify(data);
      if (payload !== retry.current.payload) retry.current = { payload, key: crypto.randomUUID() };
      const response = await fetch('/api/participant-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, submissionId: retry.current.key }),
      });
      if (response.status === 429) {
        setStatus('rate');
        return;
      }
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('send_failed');
      retry.current = { payload: '', key: '' };
      setStatus(result.preview ? 'preview' : 'success');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  const completed = status === 'success' || status === 'preview';
  return (
    <main lang={language} className="min-h-screen bg-slate-50 px-4 py-5 text-slate-900 sm:py-10">
      <div className="mx-auto max-w-xl">
        <header className="mb-6 flex items-center justify-between">
          <a href={`/${language}`} aria-label="Pontarea"><img src="/pontarea-logo.svg" alt="Pontarea" className="h-14 w-14 object-contain" /></a>
          <div className="flex gap-1">
            {(['de', 'ru'] as const).map(option => (
              <button type="button" key={option} aria-pressed={language === option} disabled={status === 'sending'}
                className="min-h-12 min-w-12 rounded-lg border border-transparent px-2 font-semibold aria-pressed:border-sky-800 aria-pressed:bg-sky-50"
                onClick={() => { setFormLanguage(option); setLanguage(option); }}>
                {option.toUpperCase()}
              </button>
            ))}
          </div>
        </header>
        <h1 className="text-3xl font-bold">{labels.title}</h1>
        <p className="mb-6 mt-3 text-slate-700">{labels.intro}</p>
        {previewBuild && <p className="mb-4 rounded-lg bg-amber-100 p-3">{labels.test}</p>}
        <div role="status" aria-live="polite">
          {completed && <p className="rounded-lg bg-emerald-100 p-4">{labels[status]}</p>}
        </div>
        {!completed && (
          <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
            <fieldset disabled={status === 'sending'} className="min-w-0 space-y-6">
              <fieldset className="min-w-0">
                <legend className="mb-3 text-xl font-semibold">{labels.contact}</legend>
                <div className={`${fields} mb-4`}>
                  <label>{labels.name}<input className={control} name="name" autoComplete="name" maxLength={120} required /></label>
                  <label>{labels.email}<input className={control} name="email" type="email" autoComplete="email" autoCapitalize="none" maxLength={160} required /></label>
                </div>
                <AddressFields labels={labels} />
              </fieldset>
              <fieldset className="min-w-0">
                <legend className="mb-3 text-xl font-semibold">{labels.course}</legend>
                <div className={fields}>
                  <label className="sm:col-span-2">{labels.course}
                    <span className="relative block">
                      <select className={selectControl} name="course" defaultValue={isCourseId(initialCourse) ? initialCourse : ''} required>
                        <option value="">{labels.choose}</option>
                        {Object.entries(COURSE_KEYS).map(([id, key]) => <option key={id} value={id}>{translations.courses[key].title}</option>)}
                      </select>
                      <ChevronDown aria-hidden="true" className={selectIcon} />
                    </span>
                  </label>
                  <label>{labels.start}<input className={control} type="date" name="start" defaultValue={/^\d{4}-\d{2}-\d{2}$/.test(initialStart) ? initialStart : ''} /></label>
                  <label>{labels.count}
                    <span className="relative block">
                      <select className={selectControl} value={count} onChange={e => setCount(Number(e.target.value))}>
                        {[1, 2, 3, 4, 5, 6].map(number => <option key={number} value={number}>{number}</option>)}
                      </select>
                      <ChevronDown aria-hidden="true" className={selectIcon} />
                    </span>
                  </label>
                </div>
                <label className="mt-2 flex min-h-12 items-center gap-3"><input type="checkbox" className="size-5" checked={self} onChange={e => setSelf(e.target.checked)} />{labels.self}</label>
                <div className={fields}>
                  {Array.from({ length: count }, (_, index) => self && index === 0 ? null : (
                    <label key={index}>{labels.participant} {index + 1}<input className={control} name={`participant-${index}`} maxLength={120} required /></label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label className="flex min-h-12 items-center gap-3"><input type="checkbox" className="size-5 shrink-0" checked={billing} onChange={e => setBilling(e.target.checked)} />{labels.separate}</label>
                {billing && <fieldset className="mt-3 min-w-0">
                  <legend className="mb-3 text-xl font-semibold">{labels.billing}</legend>
                  <label className="mb-4 block">{labels.name}<input className={control} name="billing-name" maxLength={160} required /></label>
                  <AddressFields labels={labels} billing />
                </fieldset>}
              </div>
              <p className="text-sm text-slate-700">{labels.privacy}{' '}
                <a className="font-medium text-sky-800 underline" href="/datenschutz" target="_blank" rel="noreferrer">{labels.privacyLink}</a>
              </p>
              <div>
                {(status === 'error' || status === 'rate') && <p role="alert" className="mb-3 rounded-lg bg-red-100 p-3 text-red-900">{labels[status]}</p>}
                <button type="submit" className="min-h-12 w-full rounded-lg bg-sky-800 px-4 py-3 font-semibold text-white disabled:opacity-70">
                  {status === 'sending' ? labels.sending : labels.submit}
                </button>
              </div>
            </fieldset>
          </form>
        )}
      </div>
    </main>
  );
}
