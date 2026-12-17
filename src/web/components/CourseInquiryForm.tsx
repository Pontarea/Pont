import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { COURSE_KEYS, PUBLIC_COURSE_IDS, isPublicCourseId } from '../../shared/courseInquiry';

const emptyForm = { name: '', email: '', phone: '', courseId: '', dateId: 'flexibel', participants: '1', message: '' };

export function CourseInquiryForm() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [preview, setPreview] = useState(false);
  const courseKey = isPublicCourseId(form.courseId) ? COURSE_KEYS[form.courseId] : null;
  const dates = courseKey ? t(`courses.${courseKey}.dates`).split(',').map(s => s.trim()).filter(s => /^\d{2}\.\d{2}\.\d{4}$/.test(s) && s.split('.').reverse().join('') >= new Date().toISOString().slice(0, 10).replace(/-/g, '')) : [];
  const dateId = dates.some(d => `${form.courseId}-${d}` === form.dateId) ? form.dateId : 'flexibel';

  useEffect(() => {
    const preselect = (courseId: string, date?: string) => {
      if (!isPublicCourseId(courseId)) return;
      setForm(prev => ({ ...prev, courseId, dateId: date || 'flexibel' }));
      setStatus('idle');
    };
    const handler = (event: Event) => {
      const { pkg, date } = (event as CustomEvent<{ pkg?: string; date?: string }>).detail || {};
      if (pkg) preselect(pkg, date);
    };
    window.addEventListener('pontarea:preselect', handler);
    const params = new URLSearchParams(window.location.search);
    const course = params.get('course');
    if (course && isPublicCourseId(course)) {
      preselect(course, params.get('date') ?? undefined);
      document.getElementById('kontakt')?.scrollIntoView();
    }
    return () => window.removeEventListener('pontarea:preselect', handler);
  }, []);

  const update = (key: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value, ...(key === 'courseId' ? { dateId: 'flexibel' } : {}) }));
    if (status !== 'sending') setStatus('idle');
  };
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending' || !courseKey) return;
    const website = new FormData(event.currentTarget).get('website') || '';
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, dateId, participants: Number(form.participants), course: t(`courses.${courseKey}.title`), date: dateId === 'flexibel' ? t('contact.dateFlexibel') : dateId.slice(form.courseId.length + 1), lang: language, website }),
      });
      const result = await res.json();
      if (!res.ok || result.ok !== true) throw new Error('send_failed');
      setPreview(result.preview === true);
      setStatus('success');
      // Keep the submitted values available for review and language switching.
    } catch { setStatus('error'); }
  };
  const inputClass = 'block w-full mt-2 rounded-md border border-sky-300 bg-white px-3 py-2 text-gray-900';
  return <form onSubmit={submit} className="bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg" aria-label={t('contact.title')}>
    <div aria-live="polite" role="status">
      {status === 'success' && <p className="mb-6 p-4 bg-green-100 text-green-900 rounded-lg">{t(preview ? 'contact.previewSuccess' : 'contact.success')}</p>}
      {status === 'error' && <p role="alert" className="mb-6 p-4 bg-red-100 text-red-900 rounded-lg">{t('contact.error')}</p>}
    </div>
    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
    <fieldset disabled={status === 'sending'} className="space-y-6">
      <label className="block font-semibold">{t('contact.course')} *
        <select name="courseId" required className={inputClass} value={form.courseId} onChange={e => update('courseId', e.target.value)}>
          <option value="">{t('contact.coursePlaceholder')}</option>
          {PUBLIC_COURSE_IDS.map(id => <option key={id} value={id}>{t(`courses.${COURSE_KEYS[id]}.title`)} — {t(`courses.${COURSE_KEYS[id]}.price`)}</option>)}
        </select>
      </label>
      <label className="block font-semibold">{t('contact.date')}
        <select name="dateId" className={inputClass} value={dateId} onChange={e => update('dateId', e.target.value)}>
          {dates.map(date => <option key={date} value={`${form.courseId}-${date}`}>{date}</option>)}
          <option value="flexibel">{t('contact.dateFlexibel')}</option>
        </select>
      </label>
      <label className="block font-semibold">{t('contact.participants')} *<input className={inputClass} name="participants" type="number" min="1" max="6" step="1" required value={form.participants} onChange={e => update('participants', e.target.value)} /></label>
      <label className="block font-semibold">{t('contact.name')} *<input className={inputClass} name="name" autoComplete="name" maxLength={120} required value={form.name} onChange={e => update('name', e.target.value)} placeholder={t('contact.namePlaceholder')} /></label>
      <label className="block font-semibold">{t('contact.email')} *<input className={inputClass} name="email" type="email" autoComplete="email" maxLength={160} required value={form.email} onChange={e => update('email', e.target.value)} placeholder={t('contact.emailPlaceholder')} /></label>
      <label className="block font-semibold">{t('contact.phone')}<input className={inputClass} name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={e => update('phone', e.target.value)} /></label>
      <label className="block font-semibold">{t('contact.message')}<textarea className={inputClass} name="message" rows={4} maxLength={4000} value={form.message} onChange={e => update('message', e.target.value)} /></label>
      <div className="space-y-2 text-sm text-gray-700">
        <p>{t('contact.organizer')}</p>
        <p>{t('contact.nonbinding')}</p>
        <p>{t('contact.privacyText')} <a className="text-sky-700 underline" href="/datenschutz" target="_blank" rel="noreferrer">{t('contact.privacy')}</a></p>
      </div>
      <button type="submit" className="w-full rounded-lg bg-sky-600 px-4 py-3 text-white font-semibold disabled:opacity-60">{t(status === 'sending' ? 'contact.sending' : 'contact.submit')}</button>
    </fieldset>
  </form>;
}
