import { useEffect, useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { Ic, Reveal } from "../components/Bits.jsx";
import { REVIEWS, PROJECTS } from "../data/content.js";
import { useApp } from "../context.jsx";

export default function Reviews() {
  const { openForm } = useApp();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + REVIEWS.length) % REVIEWS.length);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);
  useEffect(() => {
    const k = (e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i]);
  return (
    <>
      <PageHero id="reviews" />
      <section className="sec">
        <div className="wrap">
          <div className="ph3">Client Reviews</div>
          <div className="slides" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {REVIEWS.map((r, k) => (
              <div key={k} className={"slide" + (k === i ? " on" : "")}><q>“{r.q}”</q><b>- {r.by}</b></div>
            ))}
          </div>
          <div className="rnav">
            <button className="ar" aria-label="Previous review" onClick={() => go(i - 1)}>←</button>
            <div className="dots">{REVIEWS.map((_, k) => (<button key={k} aria-label={"Review " + (k + 1)} className={k === i ? "on" : ""} onClick={() => go(k)} />))}</div>
            <button className="ar" aria-label="Next review" onClick={() => go(i + 1)}>→</button>
          </div>
          <div className="rcta"><button className="btn ghost" onClick={() => openForm("review")}>Share your experience</button></div>
          <div className="ph3">Projects</div>
          <Reveal className="pj3">{PROJECTS.map(([k, label]) => (<div key={label}><Ic k={k} />{label}</div>))}</Reveal>
        </div>
      </section>
    </>
  );
}
