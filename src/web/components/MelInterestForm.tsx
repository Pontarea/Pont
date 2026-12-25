import { useState } from "react";
import { MEL_SUBJECT, type MelCopy } from "./melOnBoatContent";
import { PILOT_CONTACT } from "./pilotInterestMail";

const inputClass = "mt-2 block w-full rounded-md border border-slate-500 bg-white px-3 py-2.5 text-base font-normal text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-700";
const labelClass = "block font-semibold text-gray-900";

type MelInterest = {
  name: string;
  email: string;
  age: keyof MelCopy["form"]["ages"];
  experience: keyof MelCopy["form"]["experiences"];
};

/** Builds the draft in the browser only. Nothing is transmitted until the visitor sends the e-mail. */
function draftBody(form: MelInterest, { mail, form: labels }: MelCopy) {
  return [
    mail.intro,
    "",
    `${mail.name}: ${form.name.trim()}`,
    `${mail.email}: ${form.email.trim()}`,
    ...(form.age === "none" ? [] : [`${mail.age}: ${labels.ages[form.age]}`]),
    ...(form.experience === "none" ? [] : [`${mail.experience}: ${labels.experiences[form.experience]}`]),
    "",
    mail.source,
  ].join("\n");
}

export function MelInterestForm({ copy }: { copy: MelCopy }) {
  const [form, setForm] = useState<MelInterest>({ name: "", email: "", age: "none", experience: "none" });
  const [drafted, setDrafted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const preview = Boolean(import.meta.env.PONTAREA_PREVIEW);
  const text = copy.form;
  const body = draftBody(form, copy);

  const update = (change: Partial<MelInterest>) => {
    setForm(prev => ({ ...prev, ...change }));
    setDrafted(false);
    setCopyStatus("idle");
  };

  const openDraft = (event: React.FormEvent) => {
    event.preventDefault();
    setDrafted(true);
    if (preview) return;
    const link = document.createElement("a");
    link.href = `mailto:${PILOT_CONTACT}?subject=${encodeURIComponent(MEL_SUBJECT)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
    link.click();
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(`${copy.mail.subjectLabel}: ${MEL_SUBJECT}\n\n${body}`);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <form onSubmit={openDraft} aria-label={text.title} className="space-y-6 rounded-2xl border-2 border-sky-200 bg-white p-6 shadow-lg sm:p-8">
      <label className={labelClass}>{text.name} *
        <input className={inputClass} name="name" autoComplete="name" required maxLength={120} value={form.name} onChange={e => update({ name: e.target.value })} />
      </label>
      <label className={labelClass}>{text.email} *
        <input className={inputClass} name="email" type="email" autoComplete="email" required maxLength={160} value={form.email} onChange={e => update({ email: e.target.value })} />
      </label>
      <div>
        <label className={labelClass}>{text.age}
          <select className={inputClass} name="age" aria-describedby="mel-age-hint" value={form.age} onChange={e => update({ age: e.target.value as MelInterest["age"] })}>
            {Object.entries(text.ages).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <p id="mel-age-hint" className="mt-2 text-sm text-gray-700">{text.ageHint}</p>
      </div>
      <label className={labelClass}>{text.experience}
        <select className={inputClass} name="experience" value={form.experience} onChange={e => update({ experience: e.target.value as MelInterest["experience"] })}>
          {Object.entries(text.experiences).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <div>
        <button type="submit" aria-describedby="mel-submit-hint" className="min-h-12 w-full rounded-lg bg-sky-700 px-4 py-3 font-semibold text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">{text.submit}</button>
        <p id="mel-submit-hint" className="mt-3 font-semibold text-gray-900">{text.submitHint}</p>
      </div>
      <div className="space-y-2 text-sm text-gray-700">
        <p>{text.nonbinding}</p>
        <p>{text.recipient} <strong className="text-gray-900">{PILOT_CONTACT}</strong></p>
        <p>{text.privacy} <a href="/datenschutz" target="_blank" rel="noreferrer" className="text-sky-800 underline">{text.privacyLink}</a></p>
      </div>
      <div role="status" className="empty:hidden">
        {drafted && <p className="rounded-lg bg-amber-100 p-4 text-amber-950">{preview ? text.previewOpened : text.opened}</p>}
      </div>
      {drafted && (
        <div>
          <p className="text-sm text-gray-700">{text.fallback}</p>
          <h3 className="mt-4 font-semibold text-gray-900">{text.draft}</h3>
          <div className="mt-2 rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-gray-900 [overflow-wrap:anywhere]">
            <p className="font-semibold">{copy.mail.subjectLabel}: {MEL_SUBJECT}</p>
            <p className="mt-3 whitespace-pre-line">{body}</p>
          </div>
          <button type="button" onClick={copyDraft} className="mt-4 min-h-11 rounded-lg border-2 border-sky-700 px-5 py-2 font-semibold text-sky-800 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">{text.copy}</button>
          <p role="status" className="mt-3 text-sm font-medium text-gray-900 empty:hidden">
            {copyStatus === "copied" && text.copied}
            {copyStatus === "failed" && text.copyFailed}
          </p>
        </div>
      )}
    </form>
  );
}
