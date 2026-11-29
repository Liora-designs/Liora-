import { useEffect, useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { Reveal, CopyButton } from "../components/Bits.jsx";
import { TEAM, MISSION, VALUES } from "../data/content.js";
import { SITE } from "../data/site.js";
import { officeStatus } from "../lib/util.js";

function OfficeBadge() {
  const [s, setS] = useState(() => officeStatus(SITE.office));
  useEffect(() => { const t = setInterval(() => setS(officeStatus(SITE.office)), 30000); return () => clearInterval(t); }, []);
  return (<span className={"ob" + (s.open ? " open" : "")}><i></i>{s.open ? "We’re open now" : "We’re closed now"} · {s.time} · {SITE.office.label}</span>);
}

export default function About() {
  return (
    <>
      <PageHero id="about" />
      <section className="sec">
        <div className="wrap wide">
          <div className="grid team1">
            {TEAM.map((t) => (
              <Reveal key={t.name} className="team">
                <div className="av">{t.initial}</div><h3>{t.name}</h3><div className="r">{t.role}</div><p>{t.bio}</p>
              </Reveal>
            ))}
          </div>
          <div className="two mv">
            <div><h3>Our Mission</h3><p>{MISSION}</p></div>
            <div><h3>Our Values</h3><ul className="vals">{VALUES.map((v) => (<li key={v}>{v}</li>))}</ul></div>
          </div>
          <div style={{ textAlign: "center", marginTop: 60 }}><OfficeBadge /></div>
          <div className="contact" style={{ marginTop: 24 }}>
            <div><h3>Email</h3><p><a href={"mailto:" + SITE.email}>{SITE.email}</a></p><CopyButton text={SITE.email} /></div>
            <div><h3>Phone</h3><p><a href={"tel:" + SITE.phone}>{SITE.phoneDisplay}</a></p><CopyButton text={SITE.phone} /></div>
            <div><h3>Office</h3><p>{SITE.address}</p><CopyButton text={SITE.address} /></div>
            <div><h3>Hours</h3><p>{SITE.office.label}</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
