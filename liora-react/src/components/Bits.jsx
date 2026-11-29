import { useEffect, useState } from "react";
import { ICONS } from "../data/content.js";
import { useInView, copyText } from "../hooks.js";

export function Ic({ k }) {
  return (<span className="ic"><svg viewBox="0 0 24 24"><path d={ICONS[k]} /></svg></span>);
}

// fades children in when scrolled into view
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, seen] = useInView();
  return <Tag ref={ref} className={"rv " + className + (seen ? " in" : "")} {...rest}>{children}</Tag>;
}

// section heading that reveals word by word
export function H2({ children, style }) {
  const [ref, seen] = useInView();
  const words = String(children).trim().split(/\s+/);
  return (
    <h2 ref={ref} style={style} className={"wsplit" + (seen ? " in" : "")}>
      {words.map((w, i) => (<span key={i} className="w" style={{ transitionDelay: i * 80 + "ms" }}>{w}{" "}</span>))}
    </h2>
  );
}

export function Counter({ to, suffix }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const st = performance.now(); let raf;
    const tick = (now) => { const k = Math.min(1, (now - st) / 1500); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]);
  return <b ref={ref}>{n}{suffix}</b>;
}

export function CopyButton({ text, label = "Copy", done = "Copied!", className = "cpy" }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className={className} onClick={async () => { await copyText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}>
      {ok ? done : label}
    </button>
  );
}
