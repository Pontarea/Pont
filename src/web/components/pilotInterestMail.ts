import type { PilotCopy } from "./fatherChildContent";

/** General address published in the imprint and the privacy notice. */
export const PILOT_CONTACT = "info@pontarea.de";

export type PilotInterest = {
  name: string;
  email: string;
  month: keyof PilotCopy["form"]["months"];
  age: keyof PilotCopy["form"]["ages"];
};

/** Builds the draft in the browser only. Nothing is transmitted until the visitor sends the e-mail. */
export function pilotInterestMail(form: PilotInterest, { mail, form: labels }: PilotCopy) {
  const body = [
    mail.intro,
    "",
    `${mail.name}: ${form.name.trim()}`,
    `${mail.email}: ${form.email.trim()}`,
    `${mail.month}: ${labels.months[form.month]}`,
    ...(form.age === "none" ? [] : [`${mail.age}: ${labels.ages[form.age]}`]),
    "",
    mail.source,
  ].join("\n");
  const href = `mailto:${PILOT_CONTACT}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  return { body, href };
}
