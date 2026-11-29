import { useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { Ic, Reveal } from "../components/Bits.jsx";
import { SERVICES, CATS } from "../data/content.js";

export default function Services() {
  const [cat, setCat] = useState("all");
  const list = SERVICES.filter((s) => cat === "all" || s.cat === cat);
  return (
    <>
      <PageHero id="services" />
      <section className="sec">
        <div className="wrap">
          <div className="chips">
            {CATS.map(([id, label]) => (<button key={id} className={"chip" + (cat === id ? " on" : "")} onClick={() => setCat(id)}>{label}</button>))}
          </div>
          <div className="grid">
            {list.map((s) => (
              <Reveal key={s.id} className="card">
                <Ic k={s.icon} />{s.isNew && <span className="new">NEW</span>}
                <h3>{s.title}</h3>
                <ul>{s.points.map((p) => (<li key={p}>{p}</li>))}</ul>
                <span className="tmx">Typical timeline: {s.time}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
