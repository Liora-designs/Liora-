import { SITE } from "../data/site.js";
// Sends forms to your inbox through FormSubmit (free, no account needed).
// FIRST TIME ONLY: FormSubmit emails you an activation link. Click it once and every
// later submission arrives straight in your inbox (check spam for that first email).
// To use another form service (e.g. Formspree), change ENDPOINT.
export const ENDPOINT = "https://formsubmit.co/ajax/" + SITE.email;

export async function sendToInbox({ subject, name, email, answers }) {
  const fields = {};
  answers.forEach((z, i) => { fields[z.q in fields ? z.q + " (" + (i + 1) + ")" : z.q] = z.a || "-"; });
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", Name: name, Email: email, ...fields }),
  });
  let json = {};
  try { json = await res.json(); } catch (e) {}
  if (!res.ok || json.success === "false" || json.success === false) throw new Error(json.message || "Sending failed");
  return json;
}
export const mailtoFallback = (subject, name, email, text) =>
  "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + text);
