import { useState } from "react";
import { HomeHero } from "../components/Heroes.jsx";
import { Ic, Reveal, H2, Counter } from "../components/Bits.jsx";
import { useApp } from "../context.jsx";
import { SERVICES, WIZARD, FAQ, MARQUEE, STATS } from "../data/content.js";
import { PLAN_GROUPS } from "../data/pricing.js";
import { inr } from "../lib/util.js";
import { store } from "../hooks.js";

// "Find your fit": pick a goal, get a recommended service + plan
function Quiz() {
  const { openForm } = useApp();
  const [pick, setPick] = useState(null);
  const w = WIZARD.find((x) => x.id === pick);
  const g = w && PLAN_GROUPS.find((x) => x.id === w.group);
  const p = w && g.plans.find((x) => x.name === w.plan);
  return (
    <Reveal className="wiz">
      <h3>Not sure where to start?</h3>
      <p>Pick what you want to achieve and we’ll point you to the right service and plan.</p>
      <div className="chips">
        {WIZARD.map((o) => (<button key={o.id} className={"chip" + (o.id === pick ? " on" : "")} onClick={() => setPick(o.id)}>{o.label}</button>))}
      </div>
      {w && (
        <div className="wres" key={w.id}>
          <div>
            <small>Recommended for you</small>
            <h4>{w.service} · {w.plan} plan</h4>
            <p>{w.why}</p>
            <small>Starting from {inr(p.price)}{p.plus ? "+" : ""}{g.unit === "one-time" ? "" : " " + g.unit} + GST</small>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn" onClick={() => openForm("project", { role: w.service + " - " + w.plan })}>Get a free quote</button>
            <a className="btn ghost" href="#pricing" onClick={() => store.set("liora_group", w.group)}>See plans</a>
          </div>
        </div>
      )}
    </Reveal>
  );
}

function FaqSection() {
  const { openForm } = useApp();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(-1);
  const list = FAQ.filter((f) => !q || (f[0] + f[1]).toLowerCase().includes(q.toLowerCase()));
  return (
    <section>
      <div className="wrap">
        <span className="eyebrow">FAQ</span>
        <H2>Frequently Asked Questions</H2>
        <div className="faqs" style={{ marginTop: 44 }}>
          <input placeholder="Search questions…" aria-label="Search questions" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="faq">
          {list.map((f, i) => (
            <div key={f[0]} className={"q rv in" + (open === i ? " on" : "")}>
              <button onClick={() => setOpen(open === i ? -1 : i)}>{f[0]}<span>+</span></button>
              <div className="a">{f[1]}</div>
            </div>
          ))}
          {!list.length && (<div className="noresult">No matching questions. <button className="chip" onClick={() => openForm("project")}>Ask us directly</button></div>)}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <div className="marq"><div>{MARQUEE.concat(MARQUEE).map((w, i) => (<span key={i}>{w}</span>))}</div></div>
      <section>
        <div className="wrap">
          <span className="eyebrow">What we build</span>
          <H2>Web Development Solutions</H2>
          <p className="lead">From custom web applications and business websites to SaaS platforms, software, mobile apps and digital marketing, LIORA delivers modern, scalable solutions for your digital success.</p>
          <Quiz />
          <div className="grid">
            {SERVICES.map((s) => (
              <Reveal as="a" key={s.id} className="card" href="#services">
                <Ic k={s.icon} />{s.isNew && <span className="new">NEW</span>}
                <h3 style={{ margin: 0 }}>{s.title}</h3>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 44 }}><a className="btn ghost" href="#services">View all services →</a></div>
          <div className="stats">
            {STATS.map(([n, s, label]) => (<div key={label}><Counter to={n} suffix={s} /><span>{label}</span></div>))}
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
