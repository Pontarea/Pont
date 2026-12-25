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
const cta = "inline-flex min-h-12 items-center rounded-lg px-6 py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-4";
const scrollToTop = () => window.scrollTo(0, 0);

/** /mel-on-boat follows the saved language; /de/… and /ru/… are the canonical addresses. */
export default function MelOnBoatPage() {
  const { lang } = useParams<{ lang?: string }>();
  const { language } = useLanguage();
  if (!isPilotLanguage(lang)) return <Redirect to={melOnBoatPath(language)} replace />;
  return <MelPage lang={lang} />;
}

function MelPage({ lang }: { lang: PilotLanguage }) {
  const { setLanguage } = useLanguage();
  const [, navigate] = useLocation();
  const copy = melOnBoatContent[lang];
  const [[dateLabel, date], ...facts] = copy.facts;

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
        <section className="relative overflow-hidden bg-slate-950 py-10 text-slate-50 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(ellipse at 80% 20%, #0e4a64 0%, transparent 60%), linear-gradient(#1e3449 1px, transparent 1px), linear-gradient(90deg, #1e3449 1px, transparent 1px)", backgroundSize: "auto, 36px 36px, 36px 36px" }} />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-x-12">
            <div className="min-w-0 lg:self-end">
              <p className="flex flex-wrap gap-2 text-sm font-bold">
                <span className="rounded-full bg-cyan-200 px-4 py-1.5 text-slate-950">{copy.isNew}</span>
                <span className="rounded-full border border-cyan-200 px-4 py-1.5 text-cyan-200">{copy.announcement}</span>
              </p>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {copy.title} <span className="mt-2 block text-2xl text-cyan-200 sm:text-3xl">{copy.subtitle}</span>
              </h1>
              <p className="mt-5 text-xl font-bold"><span className="sr-only">{dateLabel}: </span><span>{date}</span></p>
              <p className="mt-5 max-w-2xl text-balance text-xl font-bold leading-snug text-cyan-200 sm:text-2xl">{copy.hook}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-200">{copy.lead}</p>
              <a href="#interesse" className={`mt-7 ${cta} bg-cyan-200 text-slate-950 hover:bg-cyan-100 focus-visible:outline-cyan-200`}>{copy.cta}</a>
            </div>
            <figure className="mx-auto w-full max-w-md lg:row-span-2 lg:self-center">
              <img src="/mel/bogdan-skipper-yacht.webp" alt={copy.photos.hero} width={960} height={1200} className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <figcaption className="mt-3 text-sm text-slate-200">{copy.photos.heroCaption}</figcaption>
            </figure>
            <dl className="grid gap-x-8 gap-y-4 border-t border-slate-600 pt-6 sm:grid-cols-3">
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="text-sm font-semibold text-cyan-200">{term}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-50">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="eltern" className="bg-sky-50 py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
            <div>
              <h2 className={h2}>{copy.relief.title}</h2>
              <p className={`mt-4 max-w-3xl ${body}`}>{copy.relief.text}</p>
            </div>
            <a href="#interesse" className={`justify-self-start ${cta} bg-sky-700 text-white hover:bg-sky-800 focus-visible:outline-sky-700`}>{copy.relief.cta}</a>
          </div>
        </section>

        <section id="team" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={h2}>{copy.team.title}</h2>
            <ul className="mt-8 grid gap-6 lg:grid-cols-3">
              {copy.team.people.map(person => (
                <li key={person.name} className="flex flex-col gap-6 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:flex-row lg:flex-col">
                  <img src={`/mel/${person.id}-portrait.webp`} alt={copy.photos[person.id]} width={320} height={400} loading="lazy" className="aspect-[4/5] w-40 shrink-0 self-start rounded-xl object-cover" />
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                    <p className="mt-1 font-semibold text-sky-800">{person.role}</p>
                    <p className="mt-3 leading-relaxed text-gray-700">{person.text}</p>
                    <p className="mt-3 border-t border-sky-100 pt-3 text-sm leading-relaxed text-gray-700">{person.background}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl leading-relaxed text-gray-700">{copy.team.note}</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">{copy.team.network}</p>
            <a href="https://munich-early-leaders.de/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sky-800 underline">{copy.team.link}</a>
          </div>
        </section>

        <section id="woche" className="bg-sky-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className={h2}>{copy.week.title}</h2>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-gray-900">{copy.week.benefit}</p>
              <p className={`mt-4 ${body}`}>{copy.week.text}</p>
              <h3 className="mt-8 text-xl font-bold text-gray-900">{copy.week.tasksTitle}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-gray-700 marker:text-sky-800">
                {copy.week.tasks.map(task => <li key={task}>{task}</li>)}
              </ul>
              <p className="mt-6 font-semibold leading-relaxed text-gray-900">{copy.week.limit}</p>
            </div>
            <div>
              <h2 className={h2}>{copy.plan.title}</h2>
              <p className="mt-4 leading-relaxed text-gray-700">{copy.plan.note}</p>
              <dl className="mt-5 divide-y divide-sky-200 border-y border-sky-200">
                {copy.plan.days.map(([day, text]) => (
                  <div key={day} className="grid gap-x-4 py-2.5 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-bold text-gray-900">{day}</dt>
                    <dd className="text-gray-700">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-white p-6 sm:p-8 lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900">{copy.plan.routeTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {copy.plan.places.map(place => <li key={place} className="rounded-full bg-sky-100 px-4 py-1.5 font-semibold text-sky-950">{place}</li>)}
              </ul>
              <p className="mt-4 max-w-4xl leading-relaxed text-gray-700">{copy.plan.route}</p>
            </div>
          </div>
        </section>

        <section id="gruppen" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className={h2}>{copy.groups.title}</h2>
              {copy.groups.text.map(text => <p key={text} className={`mt-4 ${body}`}>{text}</p>)}
              <h3 className="mt-8 text-xl font-bold text-gray-900">{copy.groups.openTitle}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{copy.groups.open}</p>
            </div>
            <div>
              <h2 className={h2}>{copy.steps.title}</h2>
              <ol className="mt-6 space-y-5">
                {copy.steps.items.map(([title, text], index) => (
                  <li key={title} className="flex gap-4">
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-800 font-bold text-white">{index + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                      <p className="mt-1 leading-relaxed text-gray-700">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href="#interesse" className={`mt-8 ${cta} bg-sky-700 text-white hover:bg-sky-800 focus-visible:outline-sky-700`}>{copy.cta}</a>
            </div>
          </div>
        </section>

        <section id="fragen" className="bg-sky-50 py-16 sm:py-20">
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
            <p className="mt-8 leading-relaxed text-gray-700">
              <a href="https://mentor-in-boat.agency/" target="_blank" rel="noreferrer" className="font-semibold text-sky-800 underline">{copy.faqMore.link}</a>
              <span className="mt-1 block text-sm">{copy.faqMore.text}</span>
            </p>
            <a href="https://munich-early-leaders.de/eltern" target="_blank" rel="noreferrer" className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-sky-300 bg-white p-5 text-lg font-bold leading-snug text-sky-800 shadow-sm hover:border-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 sm:p-6">
              {copy.faqMore.programs}<span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section id="interesse" className="py-16 sm:py-20">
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
