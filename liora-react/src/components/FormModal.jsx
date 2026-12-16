import { useEffect, useRef, useState } from "react";
import { store, copyText } from "../hooks.js";
import { sendToInbox, mailtoFallback } from "../lib/submit.js";
import { answersToText } from "../lib/util.js";

const INPUT_TYPES = { email: "email", phone: "tel", number: "number", url: "url", date: "date" };

function Field({ q, value, onChange, name }) {
  if (q.type === "note") return <p className="nt">{q.label}</p>;
  const opts = q.opts || [];
  let control;
  if (q.type === "long") control = <textarea rows="4" value={value} onChange={(e) => onChange(e.target.value)} />;
  else if (q.type === "select") control = (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Select…</option>{opts.map((o) => <option key={o}>{o}</option>)}
    </select>);
  else if (["radio", "yesno", "rating", "checkbox"].includes(q.type)) {
    const list = q.type === "yesno" ? ["Yes", "No"] : q.type === "rating" ? ["1", "2", "3", "4", "5"] : opts;
    const multi = q.type === "checkbox";
    control = (
      <div className="opts">
        {list.map((o) => (
          <label className="oc" key={o}>
            <input type={multi ? "checkbox" : "radio"} name={name} value={o}
              checked={multi ? value.includes(o) : value === o}
              onChange={() => onChange(multi ? (value.includes(o) ? value.filter((v) => v !== o) : [...value, o]) : o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>);
  } else control = <input type={INPUT_TYPES[q.type] || "text"} value={value} onChange={(e) => onChange(e.target.value)} />;
  return (
    <div className="fq">
      <label>{q.label}{q.req ? " *" : ""}</label>
      {q.help && <small>{q.help}</small>}
      {control}
    </div>
  );
}

export default function FormModal({ cfg, onClose }) {
  const emptyVals = () => cfg.qs.map((q) => (q.type === "checkbox" ? [] : ""));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vals, setVals] = useState(emptyVals);
  const [fb, setFb] = useState(null); // {type:"ok"|"err", msg, mail, text}
  const [sending, setSending] = useState(false);
  const loaded = useRef(false);

  // restore a saved draft (job + general applications)
  useEffect(() => {
    const d = cfg.key && store.get(cfg.key);
    if (d) { try { const v = JSON.parse(d); setName(v.n || ""); setEmail(v.e || ""); if (v.a && v.a.length === cfg.qs.length) setVals(v.a); setFb({ type: "ok", msg: "We restored your saved draft." }); } catch (e) {} }
    loaded.current = true;
  }, []);
  // autosave draft
  useEffect(() => {
    if (!cfg.key || !loaded.current) return;
    const t = setTimeout(() => store.set(cfg.key, JSON.stringify({ n: name, e: email, a: vals })), 400);
    return () => clearTimeout(t);
  }, [name, email, vals]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const asText = (v) => (Array.isArray(v) ? v.join(", ") : v.trim());
  const setVal = (i, v) => setVals((p) => p.map((x, k) => (k === i ? v : x)));

  async function submit() {
    const bad = (m) => setFb({ type: "err", msg: m });
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) return bad("Please enter your name and a valid email.");
    const A = [];
    for (let i = 0; i < cfg.qs.length; i++) {
      const q = cfg.qs[i]; if (q.type === "note") continue;
      const v = asText(vals[i]);
      if (q.req && !v) return bad("Please answer: " + q.label);
      if (v && q.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) return bad("Enter a valid email for: " + q.label);
      A.push({ q: q.label, a: v });
    }
    const subject = cfg.subjectPrefix + cfg.role + " - " + name.trim();
    setSending(true); setFb(null);
    try {
      await sendToInbox({ subject, name: name.trim(), email: email.trim(), answers: A });
      if (cfg.key) store.del(cfg.key);
      setFb({ type: "ok", msg: "Thank you! We’ve received your submission and will get back to you soon." });
      setTimeout(onClose, 3800);
    } catch (e) {
      const text = "Name: " + name + "\nEmail: " + email + "\n" + answersToText(A);
      setFb({ type: "err", msg: "We couldn’t send this automatically. Check your internet connection and try again, or send it by email. Your answers are saved on this device.", mail: mailtoFallback(subject, name, email, answersToText(A)), text });
      setSending(false);
    }
  }

  return (
    <div className="modal on" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="box" role="dialog" aria-modal="true">
        <h3>{cfg.title}</h3>
        <p style={{ color: "var(--mut)", fontSize: 14, margin: "0 0 18px" }}>{cfg.sub}</p>
        <div className="fq"><label>Full name *</label><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>
        <div className="fq"><label>Email *</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
        {cfg.qs.map((q, i) => (<Field key={i} q={q} name={"q" + i} value={vals[i]} onChange={(v) => setVal(i, v)} />))}
        <p style={{ fontSize: 12, color: "var(--mut)", margin: "0 0 12px" }}>By submitting, you agree to our <a href="privacy.html" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>Privacy Policy</a>.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn" type="button" disabled={sending} onClick={submit}>{sending ? "Sending…" : fb && fb.type === "err" && fb.mail ? "Try again" : "Submit"}</button>
          <button className="btn ghost" type="button" onClick={onClose}>Cancel</button>
        </div>
        {fb && (
          <div className={fb.type === "ok" ? "okp" : "errp"}>
            {fb.msg}
            {fb.mail && (<><br /><a href={fb.mail}>Send by email instead</a><button type="button" onClick={() => copyText(fb.text)}>Copy details</button></>)}
          </div>
        )}
      </div>
    </div>
  );
}
