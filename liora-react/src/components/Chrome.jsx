import { useEffect, useState } from "react";
import { SITE, PAGES } from "../data/site.js";
import { waLink } from "../lib/util.js";
import { H2, Reveal } from "./Bits.jsx";
import { useApp } from "../context.jsx";

export function Navbar({ route }) {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#home"><img src="/Liora-logo.png" alt="LIORA logo" />LIORA</a>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <div className={"links" + (open ? " on" : "")} onClick={() => setOpen(false)}>
          {SITE.nav.map(([id, label]) => (<a key={id} href={"#" + id} className={route === id ? "act" : ""}>{label}</a>))}
        </div>
      </div>
    </nav>
  );
}

export function CtaSection() {
  const { openForm } = useApp();
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="cta2">
          <div className="orb"></div>
          <H2>Have an idea? Let’s build it.</H2>
          <p className="lead" style={{ marginBottom: 26 }}>Book a free consultation. We’ll discuss your goals, suggest solutions and send a detailed proposal.</p>
          <button className="btn" onClick={() => openForm("project")}>Book a Free Consultation →</button>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="g">
          <div><h3>Visit Our Office</h3><p>{SITE.address}</p></div>
          <div><h3>Contact</h3>
            <p>Email: <a href={"mailto:" + SITE.email}>{SITE.email}</a></p>
            <p>Phone: <a href={"tel:" + SITE.phone}>{SITE.phoneDisplay}</a></p></div>
          <div><h3>Connect with us!</h3>
            <div className="soc">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6c.6-1 2-1.9 3.9-1.9 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" /></svg></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="#fff" /></svg></a>
            </div></div>
        </div>
        <div className="cp"><a href="privacy.html" style={{ color: "#fff" }}>Privacy Policy &amp; Terms</a> · © {new Date().getFullYear()} Liora -- All Rights Reserved</div>
      </div>
    </footer>
  );
}

// WhatsApp button (message changes per page), back-to-top, scroll progress, cursor glow
export function Floating({ route }) {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const bar = document.getElementById("pg"), glow = document.getElementById("glow");
    const onScroll = () => { const h = document.documentElement; bar.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight)) * 100 + "%"; setTop(scrollY > 700); };
    const onMove = (e) => {
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
      const c = e.target.closest && e.target.closest(".card,.team,.plan,.job");
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }
    };
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("mousemove", onMove);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("mousemove", onMove); };
  }, []);
  const msg = (PAGES[route] && PAGES[route].wa) || "Hi LIORA, I'd like to know more";
  return (
    <>
      <a className="wa" href={waLink(SITE.whatsapp, msg)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
      </a>
      <button className={"totop" + (top ? " on" : "")} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}
