import { useEffect } from "react";
import { Link, Redirect, useLocation, useParams } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { MelInterestForm } from "../components/MelInterestForm";
import { isPilotLanguage, type PilotLanguage } from "../components/fatherChildContent";
import { melOnBoatContent, melOnBoatPath } from "../components/melOnBoatContent";
import { useLanguage } from "../contexts/LanguageContext";

const h2 = "text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl";
const body = "text-lg leading-relaxed text-gray-700";
const scrollToTop = () => window.scrollTo(0, 0);

/** /mel-on-boat follows the saved language; /de/… and /ru/… are the canonical addresses. */
export default function MelOnBoatPage() {
  const { lang } = useParams<{ lang?: string }>();
  const { language } = useLanguage();
  if (!isPilotLanguage(lang)) return <Redirect to={melOnBoatPath(language)} replace />;
  return <MelPage lang={lang} />;
}

/** Own drawing; the numbers match the task list next to it. */
function BoatGraphic({ label }: { label: string }) {
  const marks = [[262, 150], [70, 262], [190, 232], [262, 288]];
  return (
    <svg viewBox="0 0 420 360" role="img" aria-label={label} className="block h-auto w-full rounded-2xl bg-sky-100">
      <path d="M200 28V250" strokeWidth="5" strokeLinecap="round" className="stroke-slate-700" />
      <path d="M210 40C270 110 312 180 330 236H210Z" strokeWidth="2" strokeLinejoin="round" className="fill-white stroke-slate-500" />
      <path d="M190 48C160 130 110 200 62 240L190 216Z" strokeWidth="2" strokeLinejoin="round" className="fill-sky-200 stroke-slate-500" />
      <path d="M150 256L168 238H300L318 256Z" className="fill-slate-300" />
      <path d="M36 254H380C374 292 350 318 316 318H120C82 312 54 288 36 254Z" className="fill-sky-900" />
      <path d="M0 312Q35 298 70 312T140 312T210 312T280 312T350 312T420 312V360H0Z" className="fill-sky-300" />
      {marks.map(([x, y], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r="17" strokeWidth="3" className="fill-cyan-200 stroke-slate-950" />
          <text x={x} y={y + 6} textAnchor="middle" className="fill-slate-950 text-lg font-bold">{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function MelPage({ lang }: { lang: PilotLanguage }) {
  const { setLanguage } = useLanguage();
  const [, navigate] = useLocation();
  const copy = melOnBoatContent[lang];

  // The address decides the language, so shared links and the back button stay correct.
  useEffect(() => {
    setLanguage(lang);
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = previousLang; };
  }, [lang]);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content") ?? "";
    document.title = copy.metaTitle;
    description?.setAttribute("content", copy.metaDescription);
    return () => {
      document.title = previousTitle;
      description?.setAttribute("content", previousDescription);
    };
  }, [copy]);

  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else scrollToTop();
  }, []);

  return (
    <div className="min-h-screen bg-white motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!">
      {import.meta.env.PONTAREA_PREVIEW && <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-amber-300 bg-amber-100 px-4 py-2 text-center text-sm text-amber-950">{copy.previewBanner}</aside>}

      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/${lang}`} onClick={scrollToTop} className="flex min-h-11 items-center gap-2 text-sm font-bold text-gray-900 hover:text-sky-700 sm:text-base">
            <span aria-hidden="true">←</span>{copy.back}
          </Link>
          <LanguageSwitcher onChange={next => navigate(melOnBoatPath(next), { replace: true })} />
        </div>
      </header>

      <main className="[&_section[id]]:scroll-mt-20">
        <section className="relative overflow-hidden bg-slate-950 py-14 text-slate-50 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(ellipse at 80% 20%, #0e4a64 0%, transparent 60%), linear-gradient(#1e3449 1px, transparent 1px), linear-gradient(90deg, #1e3449 1px, transparent 1px)", backgroundSize: "auto, 36px 36px, 36px 36px" }} />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div className="min-w-0">
              <p className="flex flex-wrap gap-2 text-sm font-bold">
                <span className="rounded-full bg-cyan-200 px-4 py-1.5 text-slate-950">{copy.isNew}</span>
                <span className="rounded-full border border-cyan-200 px-4 py-1.5 text-cyan-200">{copy.announcement}</span>
              </p>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {copy.title} <span className="mt-2 block text-2xl text-cyan-200 sm:text-3xl">{copy.subtitle}</span>
              </h1>
              <p className="mt-5 max-w-2xl leading-relaxed text-slate-200 sm:text-lg">{copy.lead}</p>
              <a href="#interesse" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-cyan-200 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">{copy.cta}</a>
            </div>
            <dl className="divide-y divide-slate-700 rounded-2xl border border-slate-600 bg-slate-900 px-6 py-2">
              {copy.facts.map(([term, value]) => (
                <div key={term} className="py-3">
                  <dt className="text-sm font-semibold text-cyan-200">{term}</dt>
                  <dd className="mt-1 text-slate-50">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="woche" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className={h2}>{copy.week.title}</h2>
              <p className={`mt-4 ${body}`}>{copy.week.text}</p>
              <h3 className="mt-8 text-xl font-bold text-gray-900">{copy.week.tasksTitle}</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-gray-700 marker:font-bold marker:text-sky-800">
                {copy.week.tasks.map(task => <li key={task}>{task}</li>)}
              </ol>
              <p className="mt-6 font-semibold leading-relaxed text-gray-900">{copy.week.limit}</p>
            </div>
            <BoatGraphic label={copy.week.graphicLabel} />
          </div>
        </section>

        <section id="gruppen" className="bg-sky-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className={h2}>{copy.groups.title}</h2>
              {copy.groups.text.map(text => <p key={text} className={`mt-4 ${body}`}>{text}</p>)}
              <h3 className="mt-8 text-xl font-bold text-gray-900">{copy.groups.openTitle}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{copy.groups.open}</p>
            </div>
            <div className="self-start rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-semibold text-sky-800">{copy.contact.title}</h3>
              <p className="mt-1 text-xl font-bold text-gray-900">{copy.contact.name}</p>
              <p className="mt-3 leading-relaxed text-gray-700">{copy.contact.text}</p>
              <a href="https://munich-early-leaders.de/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sky-800 underline">{copy.contact.link}</a>
            </div>
          </div>
        </section>

        <section id="fragen" className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className={h2}>{copy.faqTitle}</h2>
            <Accordion type="multiple" className="mt-6">
              {copy.faq.map(([id, question, answer]) => (
                <AccordionItem key={id} value={id} className="border-b border-sky-200">
                  <AccordionTrigger className="py-4 text-base font-semibold text-slate-900 hover:text-sky-700">{question}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-slate-700">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="interesse" className="bg-gradient-to-b from-sky-50 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <h2 className={h2}>{copy.form.title}</h2>
            <p className={`mb-8 mt-4 ${body}`}>{copy.form.text}</p>
            <MelInterestForm copy={copy} />
          </div>
        </section>
      </main>

      <footer className={`bg-gray-900 pt-10 text-center text-gray-400 ${import.meta.env.PONTAREA_PREVIEW ? "pb-20" : "pb-10"}`}>
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-4 font-semibold text-white">Pontarea – Yachting, Training &amp; Events</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href={`/${lang}`} onClick={scrollToTop} className="hover:text-sky-400">{copy.back}</Link>
            <Link href="/impressum" onClick={scrollToTop} className="hover:text-sky-400">{copy.legal.imprint}</Link>
            <Link href="/agb" onClick={scrollToTop} className="hover:text-sky-400">{copy.legal.terms}</Link>
            <Link href="/datenschutz" onClick={scrollToTop} className="hover:text-sky-400">{copy.legal.privacy}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
