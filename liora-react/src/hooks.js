import { useEffect, useRef, useState } from "react";
import { createScene } from "./lib/scenes.js";

export const ROUTES = ["home", "reviews", "services", "about", "pricing", "careers"];

export function useRoute() {
  const read = () => { const h = (location.hash || "").slice(1); return ROUTES.includes(h) ? h : "home"; };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo({ top: 0, behavior: "instant" }); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

// true once the element has scrolled into view (used for fade-in reveals)
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

export function useScene(name, opts) {
  const ref = useRef(null);
  useEffect(() => {
    const s = createScene(name, ref.current, opts || {});
    s.start();
    return () => s.stop();
  }, [name]);
  return ref;
}

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
export { store };

export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (x) {} a.remove(); }
}
