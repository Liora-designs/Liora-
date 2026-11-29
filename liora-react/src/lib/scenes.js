// Canvas animation scenes (one per page). Pure JavaScript, no dependencies.
const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion:reduce)").matches;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const TAU = Math.PI * 2;

const SCENES = {
  // HOME: glowing eclipse with orbiting particles
  home(o) {
    const x = o.x; let P = [], R, cx, cy, sx = 0, sy = 0, tm = [];
    const init = () => {
      const w = o.w; cx = w / 2; cy = Math.min(innerHeight * 0.5, 440) * 0.7; R = Math.max(50, Math.min(w, innerHeight) * 0.105);
      const N = w < 700 ? 2800 : 7500; P = [];
      for (let i = 0; i < N; i++) {
        const u = Math.random(), r = 1.1 + Math.pow(u, 1.7) * (w < 700 ? 3.6 : 6.4), sp = Math.random() < 0.5;
        const L = sp ? Math.random() * Math.exp(-(r - 1) * 0.7) * 2.1 : 0, t = Math.min(1, (r - 1) / 5), B = 0.35 + Math.random() * 0.65;
        P.push({ a: Math.random() * TAU, r, sp: (0.55 / Math.pow(r, 1.45)) * (1 + Math.random() * 0.25), L, s: 0.6 + Math.random() * 1.5 * (1.2 - t * 0.5),
          col: "rgba(" + (150 + ((1 - t) * 90 | 0)) + "," + (200 + ((1 - t) * 45 | 0)) + ",255," + (B * (1 - t * 0.55)).toFixed(2) + ")", j: (Math.random() - 0.5) * 0.1, ox: 0, oy: 0 });
      }
    };
    const enter = () => {
      tm.forEach(clearTimeout); tm = []; const cap = o.opts.onCaption || (() => {});
      cap("HELLO.");
      [[2400, "WE ARE LIORA."], [5000, "WEB · SAAS · SOFTWARE · APPS · MARKETING"]].forEach((k) => tm.push(setTimeout(() => cap(k[1]), k[0])));
    };
    const leave = () => tm.forEach(clearTimeout);
    const pass = (front, k) => {
      for (let i = 0; i < P.length; i++) {
        const p = P[i], rr = 1 + (p.r - 1) * k, ex = Math.cos(p.a) * rr * R, ey = Math.sin(p.a) * rr * R * 0.27;
        if ((ey >= 0) !== front) continue;
        const X = cx + sx + ex, Y = cy + sy + ey + p.j * R - p.L * R * k * (0.4 + 0.6 * Math.abs(Math.cos(p.a) * 0.5 + 0.5));
        const dx = X - o.mx, dy = Y - o.my, d = dx * dx + dy * dy;
        if (d < 19600) { const m = Math.sqrt(d) || 1, f = (1 - m / 140) * 46; p.ox += (dx / m * f - p.ox) * 0.12; p.oy += (dy / m * f - p.oy) * 0.12; } else { p.ox *= 0.94; p.oy *= 0.94; }
        x.fillStyle = p.col; x.fillRect(X + p.ox, Y + p.oy, p.s, p.s);
      }
    };
    const draw = (now, dt) => {
      const w = o.w, k = reduce ? 1 : ease(Math.min(1, (now - o.t0) / 3200)), tt = now / 1000;
      sx += ((o.mx > -999 ? (o.mx - w / 2) * 0.025 : 0) - sx) * 0.05; sy += ((o.mx > -999 ? (o.my - cy) * 0.02 : 0) - sy) * 0.05;
      for (let i = 0; i < P.length; i++) P[i].a += P[i].sp * dt;
      x.globalCompositeOperation = "lighter";
      const g = x.createRadialGradient(0, 0, 0, 0, 0, R * 6); g.addColorStop(0, "rgba(200,230,255," + 0.55 * k + ")"); g.addColorStop(0.25, "rgba(90,160,255," + 0.22 * k + ")"); g.addColorStop(1, "rgba(0,0,0,0)");
      x.save(); x.translate(cx + sx, cy + sy); x.scale(1, 0.2); x.fillStyle = g; x.fillRect(-R * 6, -R * 6, R * 12, R * 12); x.restore();
      pass(false, k);
      x.globalCompositeOperation = "source-over";
      const X = cx + sx, Y = cy + sy, gl = x.createRadialGradient(X, Y, R * 0.9, X, Y, R * 2.2); gl.addColorStop(0, "rgba(120,190,255," + 0.5 * k + ")"); gl.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gl; x.beginPath(); x.arc(X, Y, R * 2.2, 0, TAU); x.fill();
      const sg = x.createRadialGradient(X - R * 0.25, Y - R * 0.35, R * 0.1, X, Y, R); sg.addColorStop(0, "#0b1630"); sg.addColorStop(0.7, "#020611"); sg.addColorStop(1, "#01030a");
      x.fillStyle = sg; x.beginPath(); x.arc(X, Y, R, 0, TAU); x.fill();
      x.save(); x.shadowColor = "rgba(80,170,255," + k + ")"; x.shadowBlur = 32 * k; x.lineWidth = 2.4;
      x.strokeStyle = "rgba(190,225,255," + (0.95 * k * (1 + Math.sin(tt * 1.6) * 0.15) / 1.15) + ")"; x.beginPath(); x.arc(X, Y, R, 0, TAU); x.stroke(); x.restore();
      x.globalCompositeOperation = "lighter"; pass(true, k);
      x.save(); x.globalAlpha = 0.22 * k; x.translate(0, Y * 2 + R * 1.55); x.scale(1, -1); x.strokeStyle = "rgba(150,210,255,.9)"; x.lineWidth = 2;
      x.beginPath(); x.arc(X, Y + R * 0.1, R, Math.PI, TAU); x.stroke(); x.restore();
      x.globalCompositeOperation = "source-over";
    };
    return { init, draw, enter, leave };
  },
  // SERVICES: orbiting constellation of service names
  services(o) {
    const x = o.x; let D = [];
    const names = o.opts.names || [];
    const init = () => { D = []; for (let i = 0; i < 150; i++) D.push({ a: Math.random() * TAU, r: 0.2 + Math.random() * 1.1, y: (Math.random() - 0.5) * 2, s: Math.random() * 1.3 + 0.3, sp: (Math.random() * 0.2 + 0.05) * (Math.random() < 0.5 ? 1 : -1) }); };
    const draw = (now) => {
      const t = now / 1000, w = o.w, h = o.h, cx = w / 2, cy = h * 0.8, Rx = Math.min(w * 0.42, 520), Ry = Math.max(30, h * 0.07), yaw = t * 0.14;
      for (const d of D) { const a = d.a + t * d.sp * 0.3, Z = Math.sin(a); x.fillStyle = "rgba(160,205,255," + (0.12 + 0.35 * (Z + 1) / 2) + ")"; x.fillRect(cx + Math.cos(a) * d.r * Rx * 1.12, cy + Z * d.r * Ry * 1.4 + d.y * h * 0.09, d.s, d.s); }
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, 150); g.addColorStop(0, "rgba(120,190,255,.45)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(cx - 150, cy - 150, 300, 300);
      x.fillStyle = "#02040a"; x.beginPath(); x.arc(cx, cy, 22, 0, TAU); x.fill(); x.strokeStyle = "rgba(190,225,255,.9)"; x.lineWidth = 2; x.shadowColor = "#4da3ff"; x.shadowBlur = 22; x.stroke(); x.shadowBlur = 0;
      const pts = names.map((n, j) => { const a = j / names.length * TAU + yaw, z = Math.sin(a); return { n, x: cx + Math.cos(a) * Rx, y: cy + z * Ry + Math.sin(j * 2.3) * h * 0.03, z, s: 0.75 + 0.25 * (z + 1) / 2 }; });
      x.lineWidth = 1;
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], hv = Math.hypot(p.x - o.mx, p.y - o.my) < 70;
        x.strokeStyle = "rgba(130,185,255," + (hv ? 0.55 : 0.1 * p.s) + ")"; x.beginPath(); x.moveTo(cx, cy); x.lineTo(p.x, p.y); x.stroke();
        x.strokeStyle = "rgba(130,185,255," + 0.07 * p.s + ")"; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); });
      pts.sort((a, b) => a.z - b.z); x.textAlign = "center";
      for (const p of pts) {
        const hv = Math.hypot(p.x - o.mx, p.y - o.my) < 70, r = (hv ? 7 : 4.5) * p.s, gg = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
        gg.addColorStop(0, "rgba(150,205,255," + 0.6 * p.s + ")"); gg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gg; x.fillRect(p.x - r * 5, p.y - r * 5, r * 10, r * 10);
        x.fillStyle = "rgba(235,245,255," + p.s + ")"; x.beginPath(); x.arc(p.x, p.y, r * 0.7, 0, TAU); x.fill();
        x.font = "500 " + (10 + 3 * p.s) + "px 'JetBrains Mono',monospace"; x.fillStyle = "rgba(" + (hv ? "255,255,255,1" : "200,222,255," + (0.35 + 0.6 * p.s).toFixed(2)) + ")"; x.fillText(p.n.toUpperCase(), p.x, p.y - r - 12);
      }
    };
    return { init, draw };
  },
  // REVIEWS: rippling particle landscape
  reviews(o) {
    const x = o.x;
    const draw = (now) => {
      const t = now / 1000, w = o.w, h = o.h, RW = 24, C = w < 700 ? 70 : 130, g = x.createRadialGradient(w / 2, h * 0.55, 0, w / 2, h * 0.55, w * 0.5);
      g.addColorStop(0, "rgba(70,140,255,.22)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < RW; i++) {
        const f = i / (RW - 1), y0 = h * 0.5 + f * f * h * 0.5, sp = w * (0.5 + f * 0.9), amp = 6 + f * 52;
        for (let j = 0; j < C; j++) {
          const u = j / (C - 1) - 0.5, X = w / 2 + u * sp * 2, wv = Math.sin(u * 14 + t * 0.9 + i * 0.55) * 0.6 + Math.sin(u * 5 - t * 0.6 + i * 0.3) * 0.4;
          let Y = y0 - wv * amp; const dx = X - o.mx, dy = Y - o.my, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 220) Y -= (1 - d / 220) * Math.sin(d * 0.06 - t * 5) * 34;
          x.fillStyle = "rgba(170,215,255," + Math.min(1, 0.25 + 1.1 * f * (0.65 + 0.35 * wv)).toFixed(2) + ")"; const s = 1 + f * 2.2; x.fillRect(X, Y, s, s);
        }
      }
    };
    return { draw };
  },
  // PRICING: warp tunnel
  pricing(o) {
    const x = o.x; let S = [];
    const ns = () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() });
    const init = () => { S = []; for (let i = 0; i < (o.w < 700 ? 260 : 640); i++) S.push(ns()); };
    const draw = (now, dt) => {
      const w = o.w, h = o.h, cx = w / 2 + (o.mx > -999 ? (o.mx - w / 2) * 0.12 : 0), cy = h * 0.64 + (o.my > -999 ? (o.my - h * 0.6) * 0.06 : 0), sp = 0.17 + 0.1 * Math.sin(now / 1500), k = Math.max(w, h) * 0.2;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, k * 2); g.addColorStop(0, "rgba(150,205,255,.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.lineCap = "round";
      for (const s of S) {
        s.z -= sp * dt; if (s.z <= 0.03) { s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; s.z = 1; }
        const z1 = s.z + sp * dt * 4, X0 = cx + s.x / z1 * k, Y0 = cy + s.y / z1 * k, X1 = cx + s.x / s.z * k, Y1 = cy + s.y / s.z * k;
        if (X1 < -50 || X1 > w + 50 || Y1 < -50 || Y1 > h + 50) { s.z = 0; continue; }
        x.strokeStyle = "rgba(175,218,255," + ((1 - s.z) * 0.9).toFixed(2) + ")"; x.lineWidth = (1 - s.z) * 1.8 + 0.3; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1, Y1); x.stroke();
      }
    };
    return { init, draw };
  },
  // ABOUT: spiral galaxy
  about(o) {
    const x = o.x; let P = [];
    const init = () => { P = []; for (let i = 0, n = o.w < 700 ? 2600 : 5600; i < n; i++) { const r = Math.pow(Math.random(), 0.65), a = (Math.random() * 3 | 0) * 2.0944 + r * 5.4 + (Math.random() - 0.5) * (0.2 + r * 0.7), b = 0.3 + Math.random() * 0.7;
      P.push({ r, a, y: (Math.random() - 0.5) * 0.1 * (1 - r), s: 0.5 + Math.random() * 1.4, c: "rgba(" + (r < 0.22 ? "255,225,190," : "150,200,255,") + (b * (1 - r * 0.5)).toFixed(2) + ")" }); } };
    const draw = (now) => {
      const w = o.w, h = o.h, t = now / 1000, cx = w / 2 + (o.mx > -999 ? (o.mx - w / 2) * 0.03 : 0), cy = h * 0.78, Rm = Math.min(w * 0.5, 640);
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, Rm * 0.45); g.addColorStop(0, "rgba(255,235,210,.5)"); g.addColorStop(0.3, "rgba(110,170,255,.2)"); g.addColorStop(1, "rgba(0,0,0,0)");
      x.save(); x.translate(cx, cy); x.scale(1, 0.34); x.translate(-cx, -cy); x.fillStyle = g; x.fillRect(cx - Rm, cy - Rm, Rm * 2, Rm * 2); x.restore();
      for (const p of P) { const a = p.a + t * 0.12 / (0.22 + p.r); x.fillStyle = p.c; x.fillRect(cx + Math.cos(a) * p.r * Rm, cy + Math.sin(a) * p.r * Rm * 0.32 + p.y * Rm, p.s, p.s); }
    };
    return { init, draw };
  },
  // CAREERS: falling code
  careers(o) {
    const x = o.x; let K = []; const CH = "01{}</>;=+*#$%&";
    const init = () => { K = []; for (let i = 0, n = Math.floor(o.w / 24); i < n; i++) K.push({ x: i * 24 + 12, y: Math.random() * o.h, v: 60 + Math.random() * 120, l: 8 + (Math.random() * 12 | 0), c: [] }); };
    const draw = (now, dt) => {
      x.font = "13px 'JetBrains Mono',monospace"; x.textAlign = "center";
      for (const k of K) {
        k.y += k.v * dt; if (k.y - k.l * 18 > o.h) k.y = -Math.random() * 200;
        for (let j = 0; j < k.l; j++) {
          if (!k.c[j] || Math.random() < 0.02) k.c[j] = CH[Math.random() * CH.length | 0];
          x.fillStyle = j === 0 ? "rgba(225,242,255,.95)" : "rgba(90,170,255," + ((1 - j / k.l) * 0.55).toFixed(2) + ")"; x.fillText(k.c[j], k.x, k.y - j * 18);
        }
      }
    };
    return { init, draw };
  },
};

// createScene(name, canvas, opts) -> { start, stop }
export function createScene(name, canvas, opts = {}) {
  const parent = canvas.parentElement, x = canvas.getContext("2d");
  const o = { x, w: 0, h: 0, mx: -9999, my: -9999, t0: performance.now(), vis: true, opts };
  const s = SCENES[name](o);
  let raf = 0, last = performance.now(), running = false, ro, io;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); o.w = parent.offsetWidth; o.h = parent.offsetHeight; if (!o.w) return;
    canvas.width = o.w * d; canvas.height = o.h * d; x.setTransform(d, 0, 0, d, 0, 0); if (s.init) s.init();
  };
  const move = (e) => { const r = canvas.getBoundingClientRect(); o.mx = e.clientX - r.left; o.my = e.clientY - r.top; };
  const out = () => { o.mx = o.my = -9999; };
  const loop = (now) => {
    if (!running) return; raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!o.vis || !o.w) return;
    x.clearRect(0, 0, o.w, o.h); s.draw(now, dt);
  };
  return {
    start() {
      if (running) return; running = true; o.t0 = performance.now(); last = o.t0; size();
      parent.addEventListener("mousemove", move); parent.addEventListener("mouseleave", out);
      ro = new ResizeObserver(() => { if (Math.abs(parent.offsetWidth - o.w) > 2 || Math.abs(parent.offsetHeight - o.h) > 2) size(); }); ro.observe(parent);
      io = new IntersectionObserver((e) => { o.vis = e[0].isIntersecting; }); io.observe(parent);
      if (s.enter) s.enter(); raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false; cancelAnimationFrame(raf); if (s.leave) s.leave();
      parent.removeEventListener("mousemove", move); parent.removeEventListener("mouseleave", out); ro && ro.disconnect(); io && io.disconnect();
    },
  };
}
