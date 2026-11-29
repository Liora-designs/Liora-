import { useState } from "react";
import { useScene } from "../hooks.js";
import { PAGES } from "../data/site.js";
import { SERVICES } from "../data/content.js";
import { useApp } from "../context.jsx";

// Home hero: eclipse planet
export function HomeHero() {
  const { openForm } = useApp();
  const [cap, setCap] = useState("HELLO.");
  const [off, setOff] = useState(false);
  const ref = useScene("home", { onCaption: (t) => { setOff(true); setTimeout(() => { setCap(t); setOff(false); }, 450); } });
  return (
    <header className="hero" id="home">
      <canvas ref={ref} />
      <div className="hudl">LIORA / SYSTEM 001</div>
      <div className={"cap" + (off ? " off" : "")}>{cap}</div>
      <div className="hin">
        <h1 className="rv in">Your Partner for <span className="grad">Modern Web Development</span> &amp; Digital Products</h1>
        <div className="rv in">
          <p>At LIORA, we turn your digital vision into reality, delivering stunning, high-performance websites, web apps, SaaS products, software and mobile apps tailored to your business goals.</p>
          <p className="tagl">Reliable. Scalable. Built to perform.</p>
          <div className="cta">
            <button className="btn" onClick={() => openForm("project")}>Start a Project →</button>
            <a className="btn ghost" href="#pricing">View Pricing</a>
          </div>
        </div>
      </div>
      <div className="hud"><i></i>SIGNAL · LIVE</div>
    </header>
  );
}

// Sub-page hero with its own animated scene
export function PageHero({ id }) {
  const m = PAGES[id];
  const ref = useScene(id, id === "services" ? { names: SERVICES.map((s) => s.title) } : {});
  return (
    <div className="phero">
      <canvas ref={ref} />
      <div className="phud">{m.left}</div>
      <div className="hud"><i></i>{m.right}</div>
      <div className="pin">
        <span className="eyebrow">{m.eyebrow}</span>
        <h1 className="rv in">{m.title}</h1>
        <p className="lead rv in">{m.lead}</p>
      </div>
    </div>
  );
}
