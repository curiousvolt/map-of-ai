/* Map of AI: interactive map engine.
   Ground: rounded-rectangle region tiles on an endless grid, seen at a fixed isometric angle (never tilts on zoom).
   Region size: a whole number of equal cells, proportional to research papers.
   Icons: flat 2D drawings in a separate screen layer (they never distort), floating just above the ground.
   Focus: the hovered topic and its connections settle onto the ground, everything else hides,
   and evenly dotted straight lines (drawn in screen space) link them. */
import data from '../data/map.json';
import { iconFor } from '../data/icons';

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
  REG.map(r => `${rr(r)} class="tile" fill="${r.color}" stroke="#1d1d1b" ${NS}/>`).join('') +
  `<g id="gtitles"></g>`;
/* region names painted on the floor, sized by the block's share, always inside their own block */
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
const draw = () => {
  raf = 0;
  gm.setAttribute('transform', `matrix(${C * s} ${S * s} ${-C * s} ${S * s} ${ox} ${oy})`);
  const z = zoomFactor();
  stage.style.setProperty('--tw', Math.max(1, Math.min(2.4, 2.4 * s / REF)).toFixed(2) + 'px');
  stage.classList.toggle('far', z < 0.8);   // zoomed out: icons only; names appear as you zoom in
  for (const [e, t] of its) { const [x, y] = P(t.a, t.b); e.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`; e.style.zIndex = String(Math.round(y)); }
  if (hot || sel) drawLines();
};
const req = () => { if (!raf) raf = requestAnimationFrame(draw); };

/* ---------- focus + links ---------- */
let hot: string | null = null, sel: string | null = null, tIn = 0, tOut = 0;
function drawLinks() {
  const id = hot || sel, t = id ? byId[id] : null;
  stage.classList.toggle('focusing', !!id);
  for (const [e, u] of its) {
    const on = !!id && u.id === id, lk = t?.connections.find(c => c.to === u.id);
    e.classList.toggle('focus', on); e.classList.toggle('linked', !!lk); e.classList.toggle('dim', !!id && !on && !lk);
    (e.querySelector('.cl') as HTMLElement).textContent = lk ? lk.relation : '';
  }
  drawLines();
}
function drawLines() {
  const id = hot || sel, t = id ? byId[id] : null;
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
  const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null; if (!it) return;
  clearTimeout(tOut); clearTimeout(tIn);
  tIn = window.setTimeout(() => { if (hot !== it.dataset.id) { hot = it.dataset.id!; drawLinks(); } }, hot ? 0 : 60);
});
icons.addEventListener('pointerout', e => {
  const it = (e.target as HTMLElement).closest('.it'); if (!it || it.contains(e.relatedTarget as Node)) return;
  clearTimeout(tIn); clearTimeout(tOut); tOut = window.setTimeout(() => { hot = null; drawLinks(); }, 160);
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
let anim = 0;
const flyTo = (a: number, b: number, sc: number) => {
  cancelAnimationFrame(anim);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s0 = s, ox0 = ox, oy0 = oy;
  const ox1 = innerWidth / 2 - (a - b) * C * sc, oy1 = innerHeight / 2 + 30 - (a + b) * S * sc;
  if (reduce) { s = sc; ox = ox1; oy = oy1; req(); return; }
  const t0 = performance.now(), D = 650;
  const stepFn = (now: number) => {
    const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
    s = s0 + (sc - s0) * e; ox = ox0 + (ox1 - ox0) * e; oy = oy0 + (oy1 - oy0) * e; draw();
    if (p < 1) anim = requestAnimationFrame(stepFn);
  };
  anim = requestAnimationFrame(stepFn);
};
const flyToRegion = (r: Region) => {
  const ext = Math.max(r.w, r.h) * 2 * C;
  flyTo(r.x + r.w / 2, r.y + r.h / 2, Math.min(1.4, (Math.min(innerWidth, innerHeight * 1.6) - 120) / ext));
};
const start = () => {
  fitAll();
  if (innerWidth < 700) { const r = REG[0]; lookAt(r.x + r.w * 0.65, r.y + r.h * 0.72, 0.62); }
  else if (innerHeight > innerWidth && s < 0.6) { const [u0, u1, v0, v1] = bounds(); lookAt(((u0 + u1) / 2 / C + (v0 + v1) / 2 / S) / 2, ((v0 + v1) / 2 / S - (u0 + u1) / 2 / C) / 2, 0.64); }
};
start(); addEventListener('resize', start);
const zoomAt = (f: number, cx: number, cy: number) => { const ns = Math.min(1.6, Math.max(fitS * 0.7, s * f)), k = ns / s; ox = cx - (cx - ox) * k; oy = cy - (cy - oy) * k; s = ns; req(); };
stage.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
/* drag to pan, pinch to zoom */
const pts = new Map<number, [number, number]>(); let last: number | null = null;
stage.addEventListener('pointerdown', e => { if ((e.target as HTMLElement).closest('.sz')) return; pts.set(e.pointerId, [e.clientX, e.clientY]); stage.classList.add('drag'); });
addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId)!; pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) { ox += e.clientX - prev[0]; oy += e.clientY - prev[1]; req(); }
  else if (pts.size === 2) { const [p, q] = [...pts.values()], dist = Math.hypot(p[0] - q[0], p[1] - q[1]); if (last) zoomAt(dist / last, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); last = dist; }
});
const up = (e: PointerEvent) => { pts.delete(e.pointerId); last = null; if (!pts.size) stage.classList.remove('drag'); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);

/* ---------- topic card ---------- */
const card = $('card');
function openTopic(id: string, fly = false) {
  const t = byId[id]; if (!t) return;
  sel = hot = t.id;
  const reg = regById[t.region];
  card.style.setProperty('--tint', reg.color);
  $('cic').innerHTML = iconHtml(t);
  $('creg').textContent = reg.name;
  $('ct').textContent = t.name;
  $('cone').textContent = t.oneLiner;
  const sec = (title: string, body?: string) => body ? `<h3>${title}</h3><p>${esc(body)}</p>` : '';
  const chips = (title: string, list?: string[]) => list?.length ? `<h3>${title}</h3>${list.map(x => `<span class="chip">${esc(x)}</span>`).join('')}` : '';
  const x = t as any;
  $('cbody').innerHTML = sec('In real life', t.inRealLife) + sec('How it works', t.howItWorks) + sec('Born', t.born) +
    chips('Key terms', x.subTerms?.slice(0, 10)) + chips('Who works on this', t.roles) + chips('Tools people use', x.tools) + chips('Startups here', x.startups);
  $('crel').innerHTML = t.connections.filter(c => byId[c.to]).map(c => `<button class="chip" data-go="${c.to}">${esc(c.relation)} · ${esc(byId[c.to].name)}</button>`).join('');
  ($('cmore') as HTMLAnchorElement).href = `/topic/${t.id}`;
  card.classList.add('open'); card.setAttribute('aria-hidden', 'false');
  history.replaceState(null, '', `#t=${t.id}`);
  drawLinks();
  if (fly) flyTo(t.a, t.b, Math.max(s, 1));
}
function closeTopic() { card.classList.remove('open'); card.setAttribute('aria-hidden', 'true'); sel = hot = null; history.replaceState(null, '', location.pathname); drawLinks(); }
icons.addEventListener('click', e => { const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null; if (it) openTopic(it.dataset.id!); });
$('cx').addEventListener('click', closeTopic);
$('crel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('[data-go]') as HTMLElement | null; if (b) openTopic(b.dataset.go!, true); });
addEventListener('keydown', e => { if (e.key === 'Escape' && card.classList.contains('open')) closeTopic(); });

/* ---------- bottom bar: regions (fly to) + zoom ---------- */
$('bottom').innerHTML = REG.map(r => `<button class="rg" data-r="${r.id}"><i style="background:${r.color}"></i>${esc(r.name)}</button>`).join('') +
  `<div class="sep"></div><span class="note">1 cell ≈ ${Math.round(data.meta.papersPerCell / 1000)}k research papers (${data.meta.papersYear})</span><div class="sep"></div>` +
  `<button class="zb" id="zo" aria-label="Zoom out">−</button><button class="zb" id="zi" aria-label="Zoom in">+</button><button class="zb" id="zf" aria-label="Show whole map">⌖</button>`;
$('bottom').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('[data-r]') as HTMLElement | null; if (b) flyToRegion(regById[b.dataset.r!]); });
$('zi').addEventListener('click', () => zoomAt(1.25, innerWidth / 2, innerHeight / 2));
$('zo').addEventListener('click', () => zoomAt(0.8, innerWidth / 2, innerHeight / 2));
$('zf').addEventListener('click', fitAll);

/* ---------- search ---------- */
const q = document.getElementById('q') as HTMLInputElement | null, res = document.getElementById('q-results') as HTMLUListElement | null;
const find = (term: string) => {
  const k = term.trim().toLowerCase(); if (!k) return [];
  return T.map(t => {
    const hay = [t.name, ...((t as any).subTerms ?? [])].join(' ').toLowerCase();
    const score = t.name.toLowerCase().startsWith(k) ? 0 : hay.includes(k) ? 1 : -1;
    return { t, score };
  }).filter(x => x.score >= 0).sort((a, b) => a.score - b.score).slice(0, 8).map(x => x.t);
};
if (q && res) {
  let hits: Topic[] = [], act = 0;
  const paint = () => {
    res.hidden = !hits.length; q.setAttribute('aria-expanded', String(!!hits.length));
    res.innerHTML = hits.map((t, i) => `<li role="option" data-id="${t.id}" aria-selected="${i === act}">${esc(t.name)}<small>${esc(regById[t.region].name)}</small></li>`).join('');
  };
  q.addEventListener('input', () => { hits = find(q.value); act = 0; paint(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { act = Math.min(hits.length - 1, act + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { act = Math.max(0, act - 1); paint(); e.preventDefault(); }
    else if (e.key === 'Enter' && hits[act]) { openTopic(hits[act].id, true); hits = []; paint(); q.blur(); }
    else if (e.key === 'Escape') { hits = []; paint(); }
  });
  res.addEventListener('click', e => { const li = (e.target as HTMLElement).closest('li') as HTMLElement | null; if (li) { openTopic(li.dataset.id!, true); hits = []; paint(); } });
  q.addEventListener('blur', () => setTimeout(() => { hits = []; paint(); }, 150));
}

/* ---------- deep links: /#t=<topic>  or  /?q=<name> ---------- */
const deep = () => {
  const m = location.hash.match(/t=([\w-]+)/);
  const qp = new URLSearchParams(location.search).get('q');
  const id = m?.[1] ?? (qp ? find(qp)[0]?.id : undefined);
  if (id && byId[id]) setTimeout(() => openTopic(id, true), 150);
};
deep();
