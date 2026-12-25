import { useEffect } from "react";
import { Link, Redirect, useLocation, useParams } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { PilotInterestForm } from "../components/PilotInterestForm";
import { PilotAreaMap } from "../components/PilotAreaMap";
import { PilotShare } from "../components/PilotShare";
import { fatherChildContent, isPilotLanguage, pilotPath, type PilotLanguage } from "../components/fatherChildContent";
import { useLanguage } from "../contexts/LanguageContext";

const h2 = "text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl";
const body = "text-lg leading-relaxed text-gray-700";
const scrollToTop = () => window.scrollTo(0, 0);

/** /vater-kind follows the saved language; /de/… and /ru/… are the canonical addresses. */
export default function FatherChildPage() {
  const { lang } = useParams<{ lang?: string }>();
  const { language } = useLanguage();
  if (!isPilotLanguage(lang)) return <Redirect to={pilotPath(language)} replace />;
  return <PilotPage lang={lang} />;
}

function PilotPage({ lang }: { lang: PilotLanguage }) {
  const { setLanguage } = useLanguage();
  const [, navigate] = useLocation();
  const copy = fatherChildContent[lang];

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

  const anchors = [
    ["#team", copy.nav.team],
    ["#idee", copy.nav.idea],
    ["#stand", copy.nav.status],
    ["#gebiet", copy.nav.area],
    ["#fragen", copy.nav.faq],
  ];

  return (
    <div className="min-h-screen bg-white motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!">
      {import.meta.env.PONTAREA_PREVIEW && <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-amber-300 bg-amber-100 px-4 py-2 text-center text-sm text-amber-950">{copy.previewBanner}</aside>}

      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/${lang}`} onClick={scrollToTop} className="flex min-h-11 items-center gap-2 text-sm font-bold text-gray-900 hover:text-sky-700 sm:text-base">
            <span aria-hidden="true">←</span>{copy.back}
          </Link>
          <nav aria-label={copy.navLabel} className="hidden items-center gap-6 lg:flex">
            {anchors.map(([href, label]) => <a key={href} href={href} className="text-sm font-medium text-gray-700 hover:text-sky-700">{label}</a>)}
          </nav>
          <LanguageSwitcher onChange={next => navigate(pilotPath(next), { replace: true })} />
        </div>
      </header>

      <main className="[&_section[id]]:scroll-mt-20">
        <section className="relative overflow-hidden bg-slate-950 py-14 text-slate-50 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(ellipse at 80% 20%, #0e4a64 0%, transparent 60%), linear-gradient(#1e3449 1px, transparent 1px), linear-gradient(90deg, #1e3449 1px, transparent 1px)", backgroundSize: "auto, 36px 36px, 36px 36px" }} />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.7fr_1fr] lg:items-end">
            <div className="min-w-0">
              <p className="flex flex-wrap gap-2 text-sm font-bold">
                <span className="rounded-full bg-cyan-200 px-4 py-1.5 text-slate-950">{copy.badge}</span>
                <span className="rounded-full border border-cyan-200 px-4 py-1.5 text-cyan-200">{copy.announcement}</span>
              </p>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{copy.title}</h1>
              <p className="mt-5 max-w-2xl text-xl font-semibold leading-snug text-cyan-200 sm:text-2xl">{copy.claim}</p>
              <p className="mt-5 max-w-2xl leading-relaxed text-slate-200 sm:text-lg">{copy.lead}</p>
              <a href="#interesse" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-cyan-200 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">{copy.cta}</a>
            </div>
            <div className="min-w-0 rounded-2xl border border-slate-600 bg-slate-900/95 p-5 sm:p-6">
              <h2 className="text-lg font-bold">{copy.factsTitle}</h2>
              <dl className="mt-3 divide-y divide-slate-700 text-sm">
                {copy.facts.map(([term, detail]) => (
                  <div key={term} className="py-3 last:pb-0">
                    <dt className="font-semibold text-cyan-200">{term}</dt>
                    <dd className="mt-0.5 text-slate-200">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="team" className="bg-gradient-to-b from-sky-50 to-white pb-20 pt-16 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              {/* Two courses that meet and carry on side by side */}
              <svg viewBox="0 0 240 48" aria-hidden="true" className="mx-auto h-12 w-60" fill="none" strokeWidth="3" strokeLinecap="round">
                <path d="M4 6C70 6 90 20 130 20S200 14 236 14" className="stroke-sky-800" />
                <path d="M4 42C70 42 90 28 130 28S200 22 236 22" className="stroke-sky-400" />
              </svg>
              <h2 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">{copy.team.guiding}</h2>
              <p className="mx-auto mt-6 max-w-2xl text-balance text-xl leading-relaxed text-sky-900 sm:text-2xl">{copy.team.motivation}</p>
            </div>
            <h3 className="mt-16 text-balance text-center text-2xl font-bold text-gray-900">{copy.team.title}</h3>
            <p className="mx-auto mt-3 max-w-2xl text-balance text-center leading-relaxed text-gray-700">{copy.team.text}</p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {copy.team.profiles.map(({ name, perspective, benefit, background }) => (
                <li key={name} className="flex flex-col rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
                  <h4 className="text-xl font-bold text-gray-900">{name}</h4>
                  <p className="mt-1 font-semibold text-sky-800">{perspective}</p>
                  <p className="mb-6 mt-4 text-lg leading-relaxed text-gray-800">{benefit}</p>
                  <p className="border-t border-sky-100 pt-4 text-sm leading-relaxed text-gray-600">{background}</p>
                </li>
              ))}
            </ul>
            <div className="mx-auto mt-14 max-w-3xl">
              <h3 className="text-xl font-bold text-gray-900">{copy.team.conceptTitle}</h3>
              {copy.team.concept.map(text => <p key={text} className="mt-3 leading-relaxed text-gray-700">{text}</p>)}
              <p className="mt-6 text-sm leading-relaxed text-gray-600">{copy.team.limits}</p>
            </div>
          </div>
        </section>

        <section id="idee" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className={h2}>{copy.idea.title}</h2>
              {copy.idea.text.map(text => <p key={text} className={`mt-5 ${body}`}>{text}</p>)}
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-gray-900">{copy.idea.examplesTitle}</h3>
              {copy.idea.examples.map(([title, text]) => (
                <div key={title} className="mt-5 border-t border-sky-200 pt-5">
                  <h4 className="font-bold text-sky-800">{title}</h4>
                  <p className="mt-1 leading-relaxed text-gray-700">{text}</p>
                </div>
              ))}
              <p className="mt-6 rounded-lg bg-white p-4 font-semibold leading-relaxed text-gray-900">{copy.idea.limit}</p>
            </div>
          </div>
        </section>

        <section id="an-bord" className="bg-slate-900 py-16 text-slate-50 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.onboard.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-200">{copy.onboard.text}</p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {copy.onboard.points.map(([title, text]) => (
                <div key={title} className="border-t border-slate-600 pt-4">
                  <h3 className="text-lg font-bold text-cyan-200">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-200">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stand" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={h2}>{copy.status.title}</h2>
            <p className={`mt-4 max-w-3xl ${body}`}>{copy.status.text}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {[{ title: copy.status.plannedTitle, items: copy.status.planned }, { title: copy.status.openTitle, items: copy.status.open }].map(({ title, items }) => (
                <div key={title} className="rounded-2xl border border-sky-200 bg-sky-50 p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-sky-700">
                    {items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-gray-700">{copy.status.cost}</p>
            <p className="mt-6 max-w-3xl border-l-4 border-sky-700 pl-5 leading-relaxed text-gray-700">{copy.status.separate}</p>
          </div>
        </section>

        <section id="gebiet" className="bg-sky-50 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className={h2}>{copy.area.title}</h2>
              <p className={`mt-4 ${body}`}>{copy.area.text}</p>
              <h3 className="mt-8 text-xl font-bold text-gray-900">{copy.area.goalsTitle}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-sky-700">
                {copy.area.goals.map(goal => <li key={goal}>{goal}</li>)}
              </ul>
              <p className="mt-6 leading-relaxed text-gray-700">{copy.area.note}</p>
            </div>
            <figure className="min-w-0">
              <PilotAreaMap copy={copy.area} />
              <figcaption className="mt-3 text-sm text-gray-600">{copy.area.mapNote}</figcaption>
            </figure>
          </div>
        </section>

        <section id="weitergeben" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-balance text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">{copy.mothers.title}</h2>
              <p className={`mt-4 ${body}`}>{copy.mothers.text}</p>
            </div>
            <PilotShare key={lang} copy={copy.mothers} language={lang} />
          </div>
        </section>

        <section id="nach-der-reise" className="bg-sky-50 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className={h2}>{copy.after.title}</h2>
            <p className={`mt-4 ${body}`}>{copy.after.text}</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-gray-700 marker:text-sky-700">
              {copy.after.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </section>

        <section id="fragen" className="py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className={h2}>{copy.faqTitle}</h2>
            <Accordion type="multiple" className="mt-8">
              {copy.faq.map(([id, question, answer]) => (
                <AccordionItem key={id} value={id} className="border-b border-sky-200">
                  <AccordionTrigger className="py-4 text-base font-semibold text-slate-900 hover:text-sky-700">{question}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-slate-700">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="interesse" className="bg-gradient-to-b from-white via-sky-50 to-white py-20 sm:py-24">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <h2 className={h2}>{copy.form.title}</h2>
            <p className={`mb-8 mt-4 ${body}`}>{copy.form.text}</p>
            <PilotInterestForm copy={copy} />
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
