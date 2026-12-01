/* Map of AI: interactive map engine.
   Ground: rounded-rectangle region tiles on an endless grid, seen at a fixed isometric angle (never tilts on zoom).
   Region size: a whole number of equal cells, proportional to research papers.
   Icons: flat 2D drawings in a separate screen layer (they never distort), floating just above the ground.
   Focus: the hovered topic and its connections settle onto the ground, everything else hides,
   and evenly dotted straight lines (drawn in screen space) link them. */
import data from '../data/map.json';
import { iconFor } from '../data/icons';
import { fillCard } from './card';
import { initHot } from './hot';
import { initAnalytics, track } from './analytics';
initAnalytics();   // no-op unless PUBLIC_ANALYTICS_* env vars are set at build time

type Region = (typeof data.regions)[number] & { x: number; y: number; w: number; h: number; cells: number };
type Conn = { to: string; relation: string };
type Topic = { id: string; name: string; region: string; icon?: string; u: number; v: number; oneLiner: string;
  connections: Conn[]; a: number; b: number; inRealLife?: string; howItWorks?: string; born?: string; roles?: string[] };

const SVGNS = 'http://www.w3.org/2000/svg';
const CELL = 170, GUT = 14;
const cellPos = (n: number) => n * (CELL + GUT), span = (n: number) => n * CELL + (n - 1) * GUT;
const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6), REF = 0.85;
const NS = 'vector-effect="non-scaling-stroke"';

const REG: Region[] = data.regions.map(r => ({ ...r, x: cellPos(r.col), y: cellPos(r.row), w: span(r.cols), h: span(r.rows), cells: r.cols * r.rows }));
const regById = Object.fromEntries(REG.map(r => [r.id, r]));
const T: Topic[] = (data.topics as any[]).map(t => {
  const r = regById[t.region];
  return { ...t, a: r.x + t.u * r.w, b: r.y + t.v * r.h };
});
const byId: Record<string, Topic> = Object.fromEntries(T.map(t => [t.id, t]));

const $ = (id: string) => document.getElementById(id)!;
const stage = $('stage'), gm = $('gm'), icons = $('icons'), linkSvg = $('links');
let s = 1, ox = 0, oy = 0, fitS = 1;
const P = (a: number, b: number): [number, number] => [(a - b) * C * s + ox, (a + b) * S * s + oy];
const zoomFactor = () => Math.max(0.3, Math.min(1.4, s / REF));
const esc = (x: string) => x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const iconHtml = (t: Topic) => (t as any).iconFile ? `<img src="${(t as any).iconFile}" alt="" />` : iconFor(t.icon);

/* ---------- ground ---------- */
const rr = (r: Region) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${Math.min(44, r.w * 0.2)}"`;
gm.innerHTML =
  `<defs><pattern id="sea" patternUnits="userSpaceOnUse" width="120" height="120"><path d="M0 0H120M0 0V120" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></pattern></defs>
   <rect x="-8000" y="-8000" width="17000" height="17000" fill="url(#sea)"/>` +
  REG.map(r => `${rr(r)} class="tile" fill="${r.color}" stroke="#1d1d1b" ${NS}/>`).join('');
/* region names painted on the floor, sized by the block's share, always inside their own block.
   They live in their own SVG layer ABOVE the icons (same floor transform), so an icon can never cover a name. */
const gt = $('gtitles');
for (const r of REG) {
  let fs = 56 * Math.sqrt(r.cells / 16);
  const pad = Math.max(14, r.w * 0.07);
  const g = document.createElementNS(SVGNS, 'g'); g.setAttribute('class', 'gt');
  const ty = r.cells < 2 ? r.y + r.h - pad - fs * 1.05 : r.y + pad;
  g.innerHTML = `<text x="${r.x + pad}" y="${ty}" dominant-baseline="hanging" font-family="Patrick Hand SC, Ink Free, Segoe Print, cursive" font-size="${fs}" fill="${r.dark}" stroke="${r.dark}" stroke-width="${(fs * 0.035).toFixed(2)}" stroke-linejoin="round" letter-spacing="2">${esc(r.name.toUpperCase())}</text>`;
  gt.appendChild(g);
  const tx = g.firstChild as SVGTextElement; let bb = tx.getBBox(); const room = r.w - 2 * pad - fs * 0.6;
  if (bb.width > room) { fs *= room / bb.width; tx.setAttribute('font-size', String(fs)); bb = tx.getBBox(); }
}

/* ---------- icons ---------- */
const its: [HTMLElement, Topic][] = T.map(t => {
  const e = document.createElement('div'); e.className = 'it'; e.dataset.id = t.id;
  e.innerHTML = `<div class="sh"></div><button class="sz" aria-label="${esc(t.name)}: ${esc(t.oneLiner)}"><div class="fl"><div class="lift"><span class="lbl">${esc(t.name)}</span>${iconHtml(t)}<span class="cl"></span></div></div></button>`;
  icons.appendChild(e); return [e, t];
});
const elById = new Map(its.map(([e, t]) => [t.id, e]));

/* ---------- learner settings & custom layout ---------- */
const SETTINGS_KEY = 'mapofai:settings', LAYOUT_KEY = 'mapofai:layout';
type MapSettings = {
  showTopicNames: boolean;
  showSectionNames: boolean;
  rearrangeIcons: boolean;
  spreadFocus: boolean;
  reduceMotion: boolean;
};
const defaultSettings = (): MapSettings => ({
  showTopicNames: true,
  showSectionNames: true,
  rearrangeIcons: false,
  spreadFocus: true,
  reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
});
function loadSettings(): MapSettings {
  const def = defaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return def;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return def;
    return {
      showTopicNames: typeof p.showTopicNames === 'boolean' ? p.showTopicNames : def.showTopicNames,
      showSectionNames: typeof p.showSectionNames === 'boolean' ? p.showSectionNames : def.showSectionNames,
      rearrangeIcons: typeof p.rearrangeIcons === 'boolean' ? p.rearrangeIcons : def.rearrangeIcons,
      spreadFocus: typeof p.spreadFocus === 'boolean' ? p.spreadFocus : def.spreadFocus,
      reduceMotion: typeof p.reduceMotion === 'boolean' ? p.reduceMotion : def.reduceMotion,
    };
  } catch { return def; }
}
function saveSettings(st: MapSettings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(st)); } catch { /* ignore */ }
}
const layoutOff = new Map<string, [number, number]>();
function loadLayout() {
  try {
    const raw = localStorage.getItem(LAYOUT_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return;
    for (const [id, v] of Object.entries(p)) {
      if (byId[id] && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0]) && Number.isFinite(v[1])) {
        layoutOff.set(id, [v[0], v[1]]);
      }
    }
  } catch { /* ignore */ }
}
function saveLayout() {
  try {
    const obj: Record<string, [number, number]> = {};
    for (const [id, [da, db]] of layoutOff) obj[id] = [Math.round(da * 100) / 100, Math.round(db * 100) / 100];
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(obj));
  } catch { /* ignore */ }
}
const settings: MapSettings = loadSettings();
loadLayout();

/* ---------- focus collision spread + manual nudge offsets ---------- */
const MAX_AUTO = 60, MAX_NUDGE = 120, LONG_PRESS_MS = 350, COLLISION_PAD = 6;
const autoOff = new Map<string, [number, number]>();
const userOff = new Map<string, [number, number]>();
const basePos = (t: Topic): [number, number] => {
  const lo = layoutOff.get(t.id);
  return P(t.a + (lo?.[0] ?? 0), t.b + (lo?.[1] ?? 0));
};
const getOff = (id: string): [number, number] => {
  const u = userOff.get(id), a = autoOff.get(id);
  return [(u?.[0] ?? 0) + (a?.[0] ?? 0), (u?.[1] ?? 0) + (a?.[1] ?? 0)];
};
const pos = (t: Topic): [number, number] => {
  const [x, y] = basePos(t), [dx, dy] = getOff(t.id);
  return [x + dx, y + dy];
};
function applySettingsClasses() {
  stage.classList.toggle('hide-labels', !settings.showTopicNames);
  stage.classList.toggle('hide-titles', !settings.showSectionNames);
  stage.classList.toggle('rearrange', settings.rearrangeIcons);
  document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion);
}
applySettingsClasses();

function spreadFocus() {
  autoOff.clear();
  if (!settings.spreadFocus) return;
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) return;
  const seen = new Set<string>([t.id]);
  const focusIds = [t.id];
  for (const c of t.connections) {
    if (byId[c.to] && !seen.has(c.to)) { seen.add(c.to); focusIds.push(c.to); }
  }
  if (focusIds.length < 2) return;
  const z = zoomFactor();
  const items = focusIds.map(fid => {
    const u = byId[fid], el = elById.get(fid)!, [bx, by] = basePos(u), uo = userOff.get(fid);
    const lbl = el.querySelector('.lbl') as HTMLElement, cl = el.querySelector('.cl') as HTMLElement;
    const lblW = lbl.offsetWidth || 80;
    const hasCl = fid !== id && !!cl.textContent;
    const clW = hasCl ? (cl.offsetWidth || 70) : 0, clH = hasCl ? (cl.offsetHeight || 20) : 0;
    const l = Math.min(-46, lblW > 92 ? -46 : -lblW / 2, -clW / 2) * z;
    const r = Math.max(46, lblW > 92 ? -46 + lblW : lblW / 2, clW / 2) * z;
    return {
      id: fid, bx: bx + (uo?.[0] ?? 0), by: by + (uo?.[1] ?? 0),
      l, r, top: -78 * z, bot: (clH > 0 ? 12 + clH : 4) * z,
      ax: 0, ay: 0, pinned: userOff.has(fid) || (nudgeActive && nudgeId === fid),
    };
  });
  const clampAuto = (it: { ax: number; ay: number }) => {
    const len = Math.hypot(it.ax, it.ay);
    if (len > MAX_AUTO) { it.ax *= MAX_AUTO / len; it.ay *= MAX_AUTO / len; }
  };
  for (let iter = 0; iter < 8; iter++) {
    let moved = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const A = items[i], B = items[j];
        if (A.pinned && B.pinned) continue;
        const ax0 = A.bx + A.ax, ay0 = A.by + A.ay, bx0 = B.bx + B.ax, by0 = B.by + B.ay;
        const ovX = Math.min(ax0 + A.r, bx0 + B.r) - Math.max(ax0 + A.l, bx0 + B.l) + COLLISION_PAD;
        const ovY = Math.min(ay0 + A.bot, by0 + B.bot) - Math.max(ay0 + A.top, by0 + B.top) + COLLISION_PAD;
        if (ovX > 0 && ovY > 0) {
          moved = true;
          const acx = ax0 + (A.l + A.r) / 2, acy = ay0 + (A.top + A.bot) / 2;
          const bcx = bx0 + (B.l + B.r) / 2, bcy = by0 + (B.top + B.bot) / 2;
          const wA = A.pinned ? 0 : B.pinned ? 1 : 0.5, wB = B.pinned ? 0 : A.pinned ? 1 : 0.5;
          if (ovX < ovY) {
            const dir = acx === bcx ? (i % 2 ? 1 : -1) : (acx < bcx ? -1 : 1), push = ovX * 0.52;
            A.ax += dir * push * wA * 2; B.ax -= dir * push * wB * 2;
          } else {
            const dir = acy === bcy ? (i % 2 ? 1 : -1) : (acy < bcy ? -1 : 1), push = ovY * 0.52;
            A.ay += dir * push * wA * 2; B.ay -= dir * push * wB * 2;
          }
          if (!A.pinned) clampAuto(A);
          if (!B.pinned) clampAuto(B);
        }
      }
    }
    if (!moved) break;
  }
  for (const it of items) { if (it.ax || it.ay) autoOff.set(it.id, [it.ax, it.ay]); }
}
function applyOffsets() {
  for (const [e, t] of its) {
    const [dx, dy] = getOff(t.id);
    e.style.translate = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
  }
}

/* ---------- render loop ---------- */
let raf = 0, movingT = 0;
let fly: { s0: number; ox0: number; oy0: number; sc: number; ox1: number; oy1: number; t0: number; D: number } | null = null;
let inertia: { vx: number; vy: number; t0: number; last: number } | null = null;
const draw = () => {
  const floor = `matrix(${C * s} ${S * s} ${-C * s} ${S * s} ${ox} ${oy})`;
  gm.setAttribute('transform', floor); gt.setAttribute('transform', floor);
  const z = zoomFactor();
  const mob = innerWidth <= 640;
  stage.style.setProperty('--tw', Math.max(mob ? 0.9 : 1, Math.min(mob ? 1.35 : 2.4, (mob ? 1.35 : 2.4) * s / REF)).toFixed(2) + 'px');
  stage.classList.toggle('far', z < 0.8);   // zoomed out: icons only; names appear as you zoom in
  if (selected ?? hot) spreadFocus();
  else autoOff.clear();
  // Tablet flicker fix: no per-icon GPU layers (2D translate, no will-change) and skip icons off screen,
  // so zoomed-in large screens don't run out of graphics memory while dragging.
  const W = innerWidth, H = innerHeight, m = 140 * z;
  for (const [e, t] of its) {
    const [x, y] = basePos(t), [dx, dy] = getOff(t.id);
    const off = x + dx < -m || x + dx > W + m || y + dy < -m || y + dy > H + m * 0.5;
    if (off) { if (e.style.display !== 'none') e.style.display = 'none'; continue; }
    if (e.style.display) e.style.display = '';
    e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${z.toFixed(3)})`;
    e.style.translate = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
    e.style.zIndex = String(Math.round(y + dy));
  }
  stage.classList.add('moving'); clearTimeout(movingT); movingT = window.setTimeout(() => stage.classList.remove('moving'), 220);
  if (selected ?? hot) drawLines();
};
const frame = (now: number) => {
  raf = 0;
  if (fly) {
    const p = Math.min(1, (now - fly.t0) / fly.D), e = 1 - Math.pow(1 - p, 3);
    s = fly.s0 + (fly.sc - fly.s0) * e;
    ox = fly.ox0 + (fly.ox1 - fly.ox0) * e;
    oy = fly.oy0 + (fly.oy1 - fly.oy0) * e;
    if (p >= 1) fly = null;
  } else if (inertia) {
    const dt = Math.min(32, Math.max(0, now - inertia.last));
    inertia.last = now;
    const elapsed = now - inertia.t0, D = 400;
    if (elapsed >= D) {
      inertia = null;
    } else {
      const decay = 1 - elapsed / D;
      ox += inertia.vx * dt * decay;
      oy += inertia.vy * dt * decay;
    }
  }
  draw();
  if (fly || inertia) req();
};
const req = () => { if (!raf) raf = requestAnimationFrame(frame); };

/* ---------- focus + links ---------- */
let hot: string | null = null, selected: string | null = null, tIn = 0, tOut = 0;
function drawLinks() {
  const id = selected ?? hot, t = id ? byId[id] : null;
  stage.classList.toggle('focusing', !!id);
  for (const [e, u] of its) {
    const on = !!id && u.id === id, lk = t?.connections.find(c => c.to === u.id);
    e.classList.toggle('focus', on); e.classList.toggle('linked', !!lk); e.classList.toggle('dim', !!id && !on && !lk);
    (e.querySelector('.cl') as HTMLElement).textContent = lk ? lk.relation : '';
  }
  if (id) spreadFocus();
  else autoOff.clear();
  applyOffsets();
  drawLines();
}
function drawLines() {
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) { linkSvg.innerHTML = ''; return; }
  const z = zoomFactor(), trim = 26 * Math.max(0.7, z), dot = Math.max(3, 4 * z), step = Math.max(9, 13 * z);
  const [x0, y0] = pos(t);
  linkSvg.innerHTML = t.connections.filter(c => byId[c.to]).map(c => {
    const u = byId[c.to], [x9, y9] = pos(u), dx = x9 - x0, dy = y9 - y0, L = Math.hypot(dx, dy) || 1;
    const k = Math.min(trim, L * 0.35) / L, x1 = x0 + dx * k, y1 = y0 + dy * k, x2 = x9 - dx * k, y2 = y9 - dy * k;
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(len / step)), gap = len / n;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="${dot + 5}" stroke-linecap="round" opacity=".7"/>
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1d1d1b" stroke-width="${dot}" stroke-linecap="round" stroke-dasharray="0 ${gap.toFixed(3)}"/>`;
  }).join('');
}
icons.addEventListener('pointerover', e => {
  if (selected) return;
  const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null; if (!it) return;
  clearTimeout(tOut); clearTimeout(tIn);
  tIn = window.setTimeout(() => {
    if (selected) return;
    if (hot !== it.dataset.id) { hot = it.dataset.id!; drawLinks(); }
  }, hot ? 0 : 60);
});
icons.addEventListener('pointerout', e => {
  const it = (e.target as HTMLElement).closest('.it'); if (!it || it.contains(e.relatedTarget as Node)) return;
  clearTimeout(tIn); clearTimeout(tOut);
  if (selected) { hot = null; return; }
  tOut = window.setTimeout(() => { hot = null; if (!selected) drawLinks(); }, 160);
});

/* ---------- camera ---------- */
const bounds = () => {
  const u: number[] = [], v: number[] = [];
  REG.forEach(r => [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].forEach(([x, y]) => { u.push((x - y) * C); v.push((x + y) * S); }));
  return [Math.min(...u), Math.max(...u), Math.min(...v) - 120, Math.max(...v) + 50];
};
const fitAll = () => {
  const W = innerWidth, H = innerHeight, [u0, u1, v0, v1] = bounds();
  s = fitS = Math.min((W - 64) / (u1 - u0), (H - 170) / (v1 - v0));
  ox = W / 2 - s * (u0 + u1) / 2; oy = (H + 20) / 2 - s * (v0 + v1) / 2; req();
};
const lookAt = (a: number, b: number, sc: number) => { s = sc; ox = innerWidth / 2 - (a - b) * C * s; oy = innerHeight / 2 + 30 - (a + b) * S * s; req(); };
/* smooth camera move */
const flyTo = (a: number, b: number, sc: number) => {
  inertia = null;
  const reduce = settings.reduceMotion;
  const ox1 = innerWidth / 2 - (a - b) * C * sc, oy1 = innerHeight / 2 + 30 - (a + b) * S * sc;
  if (reduce) { fly = null; s = sc; ox = ox1; oy = oy1; req(); return; }
  fly = { s0: s, ox0: ox, oy0: oy, sc, ox1, oy1, t0: performance.now(), D: 650 };
  req();
};
const flyToRegion = (r: Region) => {
  const ext = Math.max(r.w, r.h) * 2 * C;
  flyTo(r.x + r.w / 2, r.y + r.h / 2, Math.min(1.4, Math.max(REF * 0.82, (Math.min(innerWidth, innerHeight * 1.6) - 120) / ext)));   // close enough that names show
};
const start = () => {
  fly = inertia = null;
  fitAll();
  if (innerWidth < 700) { const r = REG[0]; lookAt(r.x + r.w * 0.65, r.y + r.h * 0.72, 0.62); }
  else if (innerHeight > innerWidth && s < 0.6) { const [u0, u1, v0, v1] = bounds(); lookAt(((u0 + u1) / 2 / C + (v0 + v1) / 2 / S) / 2, ((v0 + v1) / 2 / S - (u0 + u1) / 2 / C) / 2, 0.64); }
};
// Re-fit only when the width changes (rotation, window resize). On tablets and phones the address bar
// shows and hides while dragging, which fires height-only resizes; re-fitting then made the map jump and flicker.
let lastW = innerWidth;
start();
addEventListener('resize', () => { if (Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; start(); } else req(); });
const zoomAt = (f: number, cx: number, cy: number) => { const ns = Math.min(1.6, Math.max(fitS * 0.7, s * f)), k = ns / s; ox = cx - (cx - ox) * k; oy = cy - (cy - oy) * k; s = ns; req(); };
stage.addEventListener('wheel', e => {
  e.preventDefault();
  inertia = fly = null;
  const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
  const rawDx = e.deltaX * scale, rawDy = e.deltaY * scale;
  const dx = Math.max(-120, Math.min(120, rawDx));
  const dy = Math.max(-120, Math.min(120, rawDy));
  if (!e.ctrlKey && e.deltaMode === 0 && e.deltaX !== 0 && Math.abs(rawDy) < 60 && Math.abs(rawDx) < 60) {
    ox -= dx; oy -= dy; req();
  } else {
    zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.004 : 0.0015)), e.clientX, e.clientY);
  }
}, { passive: false });
/* drag to pan (with gentle inertia), pinch to zoom, or nudge a focused icon */
const pts = new Map<number, [number, number]>();
let last: number | null = null, down: [number, number] | null = null, dragged = false, suppressClick = false;
let vx = 0, vy = 0, lastMove = 0;
let nudgeId: string | null = null, nudgeActive = false, nudgeTimer = 0;
const screenToFloor = (dx: number, dy: number): [number, number] => [
  (dx / (C * s) + dy / (S * s)) / 2,
  (dy / (S * s) - dx / (C * s)) / 2,
];
const endNudge = () => {
  clearTimeout(nudgeTimer);
  nudgeTimer = 0;
  if (nudgeActive && settings.rearrangeIcons) saveLayout();
  if (nudgeId) elById.get(nudgeId)?.classList.remove('nudging');
  nudgeId = null;
  nudgeActive = false;
};
const activateNudge = (id: string) => {
  nudgeId = id;
  nudgeActive = true;
  elById.get(id)?.classList.add('nudging');
  const a = autoOff.get(id);
  if (a) {
    if (settings.rearrangeIcons) {
      const [da, db] = screenToFloor(a[0], a[1]);
      const lo = layoutOff.get(id) ?? [0, 0];
      layoutOff.set(id, [lo[0] + da, lo[1] + db]);
    } else {
      const u = userOff.get(id) ?? [0, 0];
      let ux = u[0] + a[0], uy = u[1] + a[1];
      const len = Math.hypot(ux, uy);
      if (len > MAX_NUDGE) { ux *= MAX_NUDGE / len; uy *= MAX_NUDGE / len; }
      userOff.set(id, [ux, uy]);
    }
    autoOff.delete(id);
  }
};
stage.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  suppressClick = false;
  inertia = fly = null;
  if (!pts.size) {
    down = [e.clientX, e.clientY]; dragged = false; vx = 0; vy = 0; lastMove = performance.now();
    endNudge();
    if (settings.rearrangeIcons || selected) {
      const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null;
      const hitId = it?.dataset.id;
      const canDrag = settings.rearrangeIcons
        ? !!hitId && !it!.classList.contains('dim')
        : !!hitId && (it!.classList.contains('focus') || it!.classList.contains('linked'));
      if (canDrag) {
        nudgeId = hitId!;
        if (e.pointerType !== 'mouse') {
          nudgeTimer = window.setTimeout(() => {
            nudgeTimer = 0;
            if (nudgeId === hitId && pts.size === 1 && !dragged) {
              dragged = true;
              activateNudge(hitId!);
            }
          }, LONG_PRESS_MS);
        }
      }
    }
  } else {
    endNudge();
    dragged = true; vx = 0; vy = 0;
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  stage.classList.add('drag');
});
addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return;
  const prev = pts.get(e.pointerId)!;
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) {
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1];
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) >= 8 && !dragged) {
      dragged = true;
      if (nudgeId && !nudgeActive) {
        if (e.pointerType === 'mouse') activateNudge(nudgeId);
        else endNudge();
      }
    }
    if (nudgeActive && nudgeId) {
      if (settings.rearrangeIcons) {
        const [da, db] = screenToFloor(dx, dy);
        const lo = layoutOff.get(nudgeId) ?? [0, 0];
        layoutOff.set(nudgeId, [lo[0] + da, lo[1] + db]);
      } else {
        const u = userOff.get(nudgeId) ?? [0, 0];
        let ux = u[0] + dx, uy = u[1] + dy;
        const len = Math.hypot(ux, uy);
        if (len > MAX_NUDGE) { ux *= MAX_NUDGE / len; uy *= MAX_NUDGE / len; }
        userOff.set(nudgeId, [ux, uy]);
      }
      req();
      return;
    }
    ox += dx; oy += dy; req();
    const now = performance.now(), dt = now - lastMove;
    if (dt > 0) {
      const clampV = (v: number) => Math.max(-2.5, Math.min(2.5, v));
      vx = dt > 100 ? 0 : clampV(vx * 0.5 + (dx / dt) * 0.5);
      vy = dt > 100 ? 0 : clampV(vy * 0.5 + (dy / dt) * 0.5);
      lastMove = now;
    }
  } else if (pts.size === 2) {
    endNudge();
    dragged = true;
    const [p, q] = [...pts.values()], dist = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (last) zoomAt(dist / last, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    last = dist;
  }
});
const up = (e: PointerEvent) => {
  if (!pts.has(e.pointerId)) return;
  pts.delete(e.pointerId); last = null;
  if (!pts.size) {
    const wasNudge = nudgeActive;
    endNudge();
    stage.classList.remove('drag');
    if (dragged) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      if (!wasNudge) {
        const now = performance.now();
        const reduce = settings.reduceMotion;
        if (!reduce && now - lastMove < 80 && Math.hypot(vx, vy) > 0.05) {
          inertia = { vx, vy, t0: now, last: now };
          req();
        }
      }
    }
    down = null; dragged = false; vx = 0; vy = 0;
  }
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('blur', () => { endNudge(); pts.clear(); last = null; down = null; dragged = false; vx = 0; vy = 0; inertia = null; stage.classList.remove('drag'); });
stage.addEventListener('dblclick', e => e.preventDefault());
stage.addEventListener('dragstart', e => e.preventDefault());

/* ---------- topic card ---------- */
const card = $('card');
function openTopic(id: string, flyToTarget = false) {
  const t = byId[id]; if (!t) return;
  if (selected !== t.id) { userOff.clear(); autoOff.clear(); endNudge(); }
  selected = t.id;
  hot = null;
  clearTimeout(tIn); clearTimeout(tOut);
  const reg = regById[t.region];
  card.style.setProperty('--tint', reg.color);
  fillCard(t as any, reg.name, id => byId[id]?.name, iconHtml(t));   // card layout lives in card.ts (owner: S7a)
  card.classList.add('open'); card.setAttribute('aria-hidden', 'false');
  track('open_topic', { id: t.id });
  history.replaceState(null, '', `#t=${t.id}`);
  drawLinks();
  if (flyToTarget) {
    const lo = layoutOff.get(t.id);
    flyTo(t.a + (lo?.[0] ?? 0), t.b + (lo?.[1] ?? 0), Math.max(s, 1));
  }
}
function closeTopic() {
  card.classList.remove('open'); card.setAttribute('aria-hidden', 'true');
  selected = null; hot = null;
  userOff.clear(); autoOff.clear(); endNudge();
  clearTimeout(tIn); clearTimeout(tOut);
  history.replaceState(null, '', location.pathname);
  drawLinks();
}
stage.addEventListener('click', e => {
  if (suppressClick) { suppressClick = false; return; }
  const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null;
  if (it) openTopic(it.dataset.id!);
  else if (selected) closeTopic();
});
$('cx').addEventListener('click', closeTopic);
$('crel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('[data-go]') as HTMLElement | null; if (b) openTopic(b.dataset.go!, true); });
addEventListener('keydown', e => {
  const active = document.activeElement as HTMLElement | null;
  const tag = active?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active?.isContentEditable) return;
  if (e.key === 'Escape' && (card.classList.contains('open') || selected)) { closeTopic(); return; }
  const PAN = 80;
  if (e.key === 'ArrowLeft') { e.preventDefault(); inertia = fly = null; ox += PAN; req(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); inertia = fly = null; ox -= PAN; req(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); inertia = fly = null; oy += PAN; req(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); inertia = fly = null; oy -= PAN; req(); }
  else if (e.key === '+' || e.key === '=') { e.preventDefault(); inertia = fly = null; zoomAt(1.2, innerWidth / 2, innerHeight / 2); }
  else if (e.key === '-' || e.key === '_') { e.preventDefault(); inertia = fly = null; zoomAt(1 / 1.2, innerWidth / 2, innerHeight / 2); }
});

/* ---------- public API for the page chrome ----------
   The bottom bar and the site-wide search are owned by the UI layer (web/src/scripts/chrome/*), not by this engine.
   They talk to the map only through window.mapApi (also delivered with the 'map:ready' event). */
const mapApi = {
  regions: REG.map(r => ({ id: r.id, name: r.name, color: r.color })),
  meta: data.meta,
  flyToRegion: (id: string) => { const r = regById[id]; if (r) flyToRegion(r); },
  openTopic: (id: string) => openTopic(id, true),
  zoomIn: () => zoomAt(1.25, innerWidth / 2, innerHeight / 2),
  zoomOut: () => zoomAt(0.8, innerWidth / 2, innerHeight / 2),
  fitAll,
  getSettings: () => ({ ...settings }),
  setSetting: <K extends keyof MapSettings>(key: K, val: MapSettings[K]) => {
    settings[key] = val;
    saveSettings(settings);
    applySettingsClasses();
    if (key === 'spreadFocus') drawLinks();
    else req();
  },
  resetLayout: () => {
    layoutOff.clear();
    try { localStorage.removeItem(LAYOUT_KEY); } catch { /* ignore */ }
    drawLinks();
    req();
  },
};
(window as any).mapApi = mapApi;
window.dispatchEvent(new CustomEvent('map:ready', { detail: mapApi }));

/* ---------- topic lookup (used by ?q= deep links) ---------- */
const find = (term: string) => {
  const k = term.trim().toLowerCase(); if (!k) return [];
  return T.map(t => {
    const hay = [t.name, ...((t as any).subTerms ?? [])].join(' ').toLowerCase();
    const score = t.name.toLowerCase().startsWith(k) ? 0 : hay.includes(k) ? 1 : -1;
    return { t, score };
  }).filter(x => x.score >= 0).sort((a, b) => a.score - b.score).slice(0, 8).map(x => x.t);
};

/* ---------- "Hot right now" toggle (hot.ts, owner S7e): glow sits on the floating drawing ---------- */
const iconEl = new Map(its.map(([e, t]) => [t.id, e.querySelector('.lift') as HTMLElement]));
initHot({ stage, getIconEl: id => iconEl.get(id), onToggle: on => track('hot_toggle', { on }) });

/* ---------- deep links: /#t=<topic>  or  /?q=<name> ---------- */
const deep = () => {
  const m = location.hash.match(/t=([\w-]+)/);
  const qp = new URLSearchParams(location.search).get('q');
  const id = m?.[1] ?? (qp ? find(qp)[0]?.id : undefined);
  if (id && byId[id]) setTimeout(() => openTopic(id, true), 150);
};
deep();
