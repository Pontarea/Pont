import { useLanguage } from '../contexts/LanguageContext';
import { courseBudgetExample } from '../lib/courseBudgetExample';

type Course = 'captain' | 'harbor' | 'womenSolo';

export function CourseBudgetSummary({ course }: { course: Course }) {
  const { t } = useLanguage();
  return <div className="mb-6 rounded-xl bg-sky-50 p-4 text-sm text-gray-700">
    {course === 'captain' && <p className="font-semibold mb-2">{t('pricing.examText')}</p>}
    <p>{t('pricing.cardNote')}</p>
    <a className="inline-block mt-2 text-sky-700 underline" href={`#budget-${course}`}>{t('pricing.details')}</a>
  </div>;
}

export function CourseBudget({ course }: { course: Course }) {
  const { t, language } = useLanguage();
  const rows = ['insurance', 'tax', 'food', 'fuel', 'marina', 'overnights', 'gas', 'personal'];
  return <article id={`budget-${course}`} className="bg-white border border-sky-200 rounded-2xl p-6 scroll-mt-28 min-w-0">
    <h3 className="text-xl font-bold text-gray-900 mb-4">{t(`courses.${course}.title`)}</h3>
    <dl className="space-y-4 text-sm">
      <div><dt className="font-semibold">{t('pricing.fee')}</dt><dd>{t(`courses.${course}.price`)}</dd></div>
      {course === 'captain' && <div><dt className="font-semibold">{t('pricing.exam')}</dt><dd>{t('pricing.examText')}</dd></div>}
      {rows.map(key => <div key={key}><dt className="font-semibold">{t(`pricing.${key}`)}</dt><dd className="text-gray-600 mt-1">{t(`pricing.${key}Text`)}</dd></div>)}
    </dl>
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">
      <p className="font-semibold text-sm">{t('pricing.example')}</p>
      <p className="text-2xl font-bold my-2">{language === 'de' ? 'ca.' : 'около'} {courseBudgetExample[course]} €</p>
      <p className="text-sm text-gray-700">{t('pricing.exampleNote')}</p>
    </div>
  </article>;
}
