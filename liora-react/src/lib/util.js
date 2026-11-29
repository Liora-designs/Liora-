import { GST_RATE, EST_TYPES, EST_ADDONS } from "../data/pricing.js";
export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export const withGst = (n, on) => (on ? n * (1 + GST_RATE) : n);
const pad = (n) => (n < 10 ? "0" + n : "" + n);
export const today = () => { const d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
export const fmtDate = (s) => new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const daysLeft = (s) => Math.round((new Date(s + "T00:00:00") - new Date(today() + "T00:00:00")) / 864e5);
export const isClosed = (j) => j.status === "closed" || !!(j.deadline && j.deadline < today());
export function deadlineText(j) {
  if (j.status === "closed") return "Applications closed";
  if (isClosed(j)) return "Deadline passed (" + fmtDate(j.deadline) + ")";
  if (!j.deadline) return "Open until filled";
  const n = daysLeft(j.deadline);
  return "Apply by " + fmtDate(j.deadline) + (n <= 7 ? " · " + (n === 0 ? "closes today" : n + " day" + (n > 1 ? "s" : "") + " left") : "");
}
export function estimate(typeId, addonIds) {
  const t = EST_TYPES.find((x) => x.id === typeId) || EST_TYPES[0];
  const add = EST_ADDONS.filter((a) => addonIds.includes(a.id)).reduce((s, a) => s + a.price, 0);
  return { low: t.low + add, high: t.high + add * 1.5, label: t.label };
}
// Is the office open right now (India time)?
export function officeStatus(o, now = new Date()) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: o.tz, weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(now);
  const g = (t) => p.find((x) => x.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday"));
  const h = +g("hour") % 24, m = +g("minute");
  return { open: o.days.includes(day) && h >= o.open && h < o.close, time: pad(h) + ":" + pad(m) + " IST" };
}
export const waLink = (phone, text) => "https://wa.me/" + phone + (text ? "?text=" + encodeURIComponent(text) : "");
export const answersToText = (A) => A.map((z) => z.q + ": " + z.a).join("\n");

export const hasDetails = (j) => !!(j.about || j.salary || j.experience || (j.responsibilities && j.responsibilities.length) || (j.requirements && j.requirements.length) || (j.perks && j.perks.length));
