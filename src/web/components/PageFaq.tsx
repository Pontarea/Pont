import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "../contexts/LanguageContext";
import { faqContent } from "./faqContent";

interface SearchEntry {
  id: string;
  title: string;
  text: string;
  faq?: string;
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ß/g, "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function excerpt(text: string, terms: string[]) {
  const parts = text.split(/\n+/).map(part => part.trim()).filter(Boolean);
  const part = parts.find(part => terms.some(term => normalize(part).includes(term))) ?? parts[0] ?? "";
  return part.length > 200 ? `${part.slice(0, 197).trimEnd()}…` : part;
}

export function PageFaq() {
  const { language, t } = useLanguage();
  const copy = faqContent[language];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>(["kurs-b"]);
  const [results, setResults] = useState<SearchEntry[]>([]);
  const search = normalize(query);

  useEffect(() => {
    if (!search) {
      setResults([]);
      return;
    }
    const terms = search.split(" ");
    const questions = copy.groups.flatMap(group =>
      group.items.map(([id, title, text]): SearchEntry => ({ id: `faq-${id}`, title, text, faq: id })),
    );
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#page-content section[id], #page-content [data-search-section][id]"))
      .filter(element => element.id !== "faq")
      .flatMap((element): SearchEntry[] => {
        const title = element.querySelector("h1, h2, h3")?.textContent?.trim();
        return title ? [{ id: element.id, title, text: element.innerText ?? element.textContent ?? "" }] : [];
      });

    const matches = [...questions, ...sections].flatMap(entry => {
      const title = normalize(entry.title);
      const text = normalize(entry.text);
      if (!terms.every(term => title.includes(term) || text.includes(term))) return [];
      const rank = terms.filter(term => title.includes(term)).length;
      return [{ entry: { ...entry, text: excerpt(entry.text, terms) }, rank }];
    });

    setResults(matches.sort((a, b) => b.rank - a.rank).map(result => result.entry));
  }, [search, copy, t]);

  function openQuestion(id: string) {
    setOpen(values => values.includes(id) ? values : [...values, id]);
  }

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">{t("faq.title")}</h2>
          <p className="text-lg text-gray-600">{t("faq.subtitle")}</p>
        </div>

        <div role="search" className="mb-10 scroll-mt-24 rounded-2xl border border-sky-200 bg-sky-50 p-4 sm:p-6">
          <label htmlFor="page-search" className="block text-base font-semibold text-slate-900">{copy.search}</label>
          <div className="relative mt-2">
            <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-sky-700 pointer-events-none" />
            <input
              id="page-search"
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              autoComplete="off"
              placeholder={copy.placeholder}
              className="w-full rounded-xl border border-sky-300 bg-white py-3 pl-11 pr-4 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-sky-700 scroll-mt-28"
            />
          </div>
          <div aria-live="polite" aria-atomic="true">
            {search && results.length === 0 && <p className="mt-4 text-sm text-slate-700">{copy.noResults}</p>}
            {!!search && results.length > 0 && <p className="sr-only">{copy.results}: {results.length}</p>}
          </div>
          {!!search && results.length > 0 && (
            <ul aria-label={copy.results} className="mt-4 max-h-96 overflow-auto divide-y divide-sky-200 rounded-xl border border-sky-200 bg-white">
              {results.map(result => (
                <li key={result.id}>
                  <a href={`#${result.id}`} onClick={() => { if (result.faq) openQuestion(result.faq); }}
                    className="block p-3 text-slate-900 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-700">
                    <span className="block font-semibold text-sky-800">{result.title}</span>
                    {result.text !== result.title && <span className="mt-1 block text-sm text-slate-700">{result.text}</span>}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Accordion type="multiple" value={open} onValueChange={setOpen} className="space-y-8">
          {copy.groups.map(group => (
            <div key={group.title}>
              <h3 className="mb-2 text-xl font-bold text-slate-900">{group.title}</h3>
              {group.items.map(([id, question, answer, link]) => (
                <AccordionItem id={`faq-${id}`} key={id} value={id} className="scroll-mt-28 border-b border-sky-200">
                  <AccordionTrigger className="py-4 text-base font-semibold text-slate-900 hover:text-sky-700">{question}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-slate-700">
                    <p>{answer}</p>
                    {link && <a className="mt-2 inline-block text-sky-800 underline" href={link[0]}>{link[1]}</a>}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </div>
          ))}
        </Accordion>

        <div className="mt-12 rounded-2xl border border-sky-300 bg-sky-50 p-6 text-center sm:p-8">
          <p className="mb-4 font-semibold text-gray-800">{t("faq.moreQuestions")}</p>
          <p className="mb-6 text-gray-700">{t("faq.contactText")}</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href="tel:+491764443667" className="rounded-lg bg-sky-700 px-6 py-3 font-semibold text-white hover:bg-sky-800">{t("faq.callButton")}</a>
            <a href="mailto:info@pontarea.de" className="rounded-lg border-2 border-sky-700 px-6 py-3 font-semibold text-sky-800 hover:bg-white">{t("faq.emailButton")}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
