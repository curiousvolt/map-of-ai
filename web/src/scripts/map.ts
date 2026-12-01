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

/* ---------- render loop ---------- */
let raf = 0;
let fly: { s0: number; ox0: number; oy0: number; sc: number; ox1: number; oy1: number; t0: number; D: number } | null = null;
let inertia: { vx: number; vy: number; t0: number; last: number } | null = null;
const draw = () => {
  const floor = `matrix(${C * s} ${S * s} ${-C * s} ${S * s} ${ox} ${oy})`;
  gm.setAttribute('transform', floor); gt.setAttribute('transform', floor);
  const z = zoomFactor();
  const mob = innerWidth <= 640;
  stage.style.setProperty('--tw', Math.max(mob ? 0.9 : 1, Math.min(mob ? 1.35 : 2.4, (mob ? 1.35 : 2.4) * s / REF)).toFixed(2) + 'px');
  stage.classList.toggle('far', z < 0.8);   // zoomed out: icons only; names appear as you zoom in
  for (const [e, t] of its) { const [x, y] = P(t.a, t.b); e.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`; e.style.zIndex = String(Math.round(y)); }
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
  drawLines();
}
function drawLines() {
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) { linkSvg.innerHTML = ''; return; }
  const z = zoomFactor(), trim = 26 * Math.max(0.7, z), dot = Math.max(3, 4 * z), step = Math.max(9, 13 * z);
  const [x0, y0] = P(t.a, t.b);
  linkSvg.innerHTML = t.connections.filter(c => byId[c.to]).map(c => {
    const u = byId[c.to], [x9, y9] = P(u.a, u.b), dx = x9 - x0, dy = y9 - y0, L = Math.hypot(dx, dy) || 1;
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
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
start(); addEventListener('resize', start);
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
/* drag to pan (with gentle inertia), pinch to zoom */
const pts = new Map<number, [number, number]>();
let last: number | null = null, down: [number, number] | null = null, dragged = false, suppressClick = false;
let vx = 0, vy = 0, lastMove = 0;
stage.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  suppressClick = false;
  inertia = fly = null;
  if (!pts.size) { down = [e.clientX, e.clientY]; dragged = false; vx = 0; vy = 0; lastMove = performance.now(); }
  else { dragged = true; vx = 0; vy = 0; }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  stage.classList.add('drag');
});
addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return;
  const prev = pts.get(e.pointerId)!;
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) {
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1];
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) >= 8) dragged = true;
    ox += dx; oy += dy; req();
    const now = performance.now(), dt = now - lastMove;
    if (dt > 0) {
      const clampV = (v: number) => Math.max(-2.5, Math.min(2.5, v));
      vx = dt > 100 ? 0 : clampV(vx * 0.5 + (dx / dt) * 0.5);
      vy = dt > 100 ? 0 : clampV(vy * 0.5 + (dy / dt) * 0.5);
      lastMove = now;
    }
  } else if (pts.size === 2) {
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
    stage.classList.remove('drag');
    if (dragged) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      const now = performance.now();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce && now - lastMove < 80 && Math.hypot(vx, vy) > 0.05) {
        inertia = { vx, vy, t0: now, last: now };
        req();
      }
    }
    down = null; dragged = false; vx = 0; vy = 0;
  }
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('blur', () => { pts.clear(); last = null; down = null; dragged = false; vx = 0; vy = 0; inertia = null; stage.classList.remove('drag'); });
stage.addEventListener('dblclick', e => e.preventDefault());
stage.addEventListener('dragstart', e => e.preventDefault());

/* ---------- topic card ---------- */
const card = $('card');
function openTopic(id: string, flyToTarget = false) {
  const t = byId[id]; if (!t) return;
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
  if (flyToTarget) flyTo(t.a, t.b, Math.max(s, 1));
}
function closeTopic() {
  card.classList.remove('open'); card.setAttribute('aria-hidden', 'true');
  selected = null; hot = null;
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
