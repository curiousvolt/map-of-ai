/* Map of AI: interactive map engine.
   Ground: rounded-rectangle region tiles on an endless grid, seen at a fixed isometric angle (never tilts on zoom).
   Region size: a whole number of equal cells, proportional to research papers.
   Icons: flat 2D drawings in a separate screen layer (they never distort), floating just above the ground.
   Focus: the hovered topic and its connections settle onto the ground, everything else hides,
   and evenly dotted straight lines (drawn in screen space) link them. */
import data from '../data/map.json';
import { iconFor } from '../data/icons';
import { fillCard, updateCardProgress } from './card';
import { initHot } from './hot';
import { initAnalytics, track } from './analytics';
import { clearLearned, getLearned, LEARNED_EVENT, pushRecent, toggleLearned } from './chrome/progress';
import { topicSharePayload, triggerShare } from './chrome/share';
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
const regionTopics = new Map<string, Topic[]>();
for (const r of REG) regionTopics.set(r.id, []);
for (const t of T) regionTopics.get(t.region)?.push(t);
const regionNeighbors = (t: Topic) => {
  const list = regionTopics.get(t.region) ?? [t];
  const i = list.findIndex(x => x.id === t.id);
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
};
const regionProgress = (regionId: string) => {
  const list = regionTopics.get(regionId) ?? [];
  const learned = getLearned();
  let done = 0;
  for (const t of list) if (learned.has(t.id)) done++;
  return { done, total: list.length };
};

/* ---------- first-visit hint ---------- */
const HINT_KEY = 'mapofai:hinted';
const hintEl = document.getElementById('hint');
let hinted = false;
try { hinted = localStorage.getItem(HINT_KEY) === '1'; } catch { hinted = false; }
if (hintEl && !hinted) hintEl.hidden = false;
function dismissHint() {
  if (hinted) return;
  hinted = true;
  if (hintEl) hintEl.hidden = true;
  try { localStorage.setItem(HINT_KEY, '1'); } catch { /* ignore */ }
}
document.getElementById('hint-x')?.addEventListener('click', dismissHint);

const $ = (id: string) => document.getElementById(id)!;
const stage = $('stage'), ground = $('ground'), gm = $('gm'), icons = $('icons'), linkSvg = $('links');
let s = 1, ox = 0, oy = 0, fitS = 1;
const P = (a: number, b: number): [number, number] => [(a - b) * C * s + ox, (a + b) * S * s + oy];
const zoomFactor = () => Math.max(0.3, Math.min(1.4, s / REF));
const esc = (x: string) => x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const iconHtml = (t: Topic) => (t as any).iconFile ? `<img src="${(t as any).iconFile}" alt="" draggable="false" />` : iconFor(t.icon);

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
type IconRec = {
  el: HTMLElement; t: Topic; lbl: HTMLElement; cl: HTMLElement;
  lblW: number; off: boolean; tf: string; tr: string; zi: number;
};
const its: IconRec[] = T.map(t => {
  const el = document.createElement('div'); el.className = 'it'; el.dataset.id = t.id;
  el.innerHTML = `<div class="sh"></div><button class="sz" aria-label="${esc(t.name)}: ${esc(t.oneLiner)}"><div class="fl"><div class="lift"><span class="lbl">${esc(t.name)}</span>${iconHtml(t)}<span class="cl"></span></div></div></button>`;
  icons.appendChild(el);
  return {
    el, t,
    lbl: el.querySelector('.lbl') as HTMLElement,
    cl: el.querySelector('.cl') as HTMLElement,
    lblW: 0, off: false, tf: '', tr: '0px 0px', zi: 0,
  };
});
const recById = new Map(its.map(r => [r.t.id, r]));
const elById = new Map(its.map(r => [r.t.id, r.el]));
document.fonts?.ready.then(() => { for (const r of its) r.lblW = 0; });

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

let spreadDirty = false, lastSpreadS = -1;
const iconZIndex = (t: Topic, dy: number) => {
  const lo = layoutOff.get(t.id);
  const d = (t.a + (lo?.[0] ?? 0) + t.b + (lo?.[1] ?? 0)) * 0.5 + 1000 + (dy ? dy / (s || 1) : 0);
  return Math.max(1, Math.min(90000, Math.round(d)));
};
function spreadFocus() {
  autoOff.clear();
  spreadDirty = false;
  if (!settings.spreadFocus) return;
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) return;
  lastSpreadS = s;
  const seen = new Set<string>([t.id]);
  const focusIds = [t.id];
  for (const c of t.connections) {
    if (byId[c.to] && !seen.has(c.to)) { seen.add(c.to); focusIds.push(c.to); }
  }
  if (focusIds.length < 2) return;
  const z = zoomFactor();
  // Read phase: batch all layout reads before any style writes; reuse cached label widths.
  const dims = focusIds.map(fid => {
    const rec = recById.get(fid)!;
    if (!rec.lblW && !rec.off) rec.lblW = rec.lbl.offsetWidth;
    const lblW = rec.lblW || 80;
    const hasCl = fid !== id && !!rec.cl.textContent;
    const clW = hasCl ? ((!rec.off && rec.cl.offsetWidth) || 70) : 0;
    const clH = hasCl ? ((!rec.off && rec.cl.offsetHeight) || 20) : 0;
    return { fid, lblW, clW, clH };
  });
  const items = dims.map(({ fid, lblW, clW, clH }) => {
    const u = byId[fid], [bx, by] = basePos(u), uo = userOff.get(fid);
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
  for (const r of its) {
    const [dx, dy] = getOff(r.t.id);
    const tr = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
    if (r.tr !== tr) { r.tr = tr; r.el.style.translate = tr; }
    if (!r.off) {
      const zi = iconZIndex(r.t, dy);
      if (r.zi !== zi) { r.zi = zi; r.el.style.zIndex = String(zi); }
    }
  }
}

/* ---------- render loop ---------- */
let raf = 0, movingT = 0, isMoving = false, wantSettle = false;
let fly: { s0: number; ox0: number; oy0: number; sc: number; ox1: number; oy1: number; t0: number; D: number } | null = null;
let inertia: { vx: number; vy: number; t0: number; last: number } | null = null;
let drawnS = -1, drawnOx = NaN, drawnOy = NaN, lastTw = '', isFar: boolean | null = null;
let iconZ = 0, iconZQuant = false, lastWheelZoom = 0, wheelZoomBurst = false;
const quantZ = (z: number) => Math.max(0.3, Math.min(1.4, Math.round(z * 8) / 8));
const exactZ = (z: number) => Math.max(0.3, Math.min(1.4, Math.round(z * 100) / 100));
const isGestureActive = () => pts.size > 0 || fly !== null || inertia !== null;
const isZoomingNow = () => pts.size >= 2 || fly !== null || (wheelZoomBurst && performance.now() - lastWheelZoom < 140);
const setMoving = (on: boolean) => { if (isMoving !== on) { isMoving = on; stage.classList.toggle('moving', on); } };
const requestSettle = () => { wantSettle = true; req(); };
const draw = (settling = false) => {
  const camMoved = s !== drawnS || ox !== drawnOx || oy !== drawnOy;
  const sChanged = s !== drawnS;
  if (camMoved) {
    const a = +(C * s).toFixed(4), b = +(S * s).toFixed(4);
    const floor = `matrix(${a} ${b} ${-a} ${b} ${ox.toFixed(1)} ${oy.toFixed(1)})`;
    gm.setAttribute('transform', floor); gt.setAttribute('transform', floor);
    drawnS = s; drawnOx = ox; drawnOy = oy;
  }
  const z = zoomFactor();
  if (sChanged) {
    const mob = innerWidth <= 640;
    const tw = Math.max(mob ? 0.9 : 1, Math.min(mob ? 1.35 : 2.4, (mob ? 1.35 : 2.4) * s / REF)).toFixed(2) + 'px';
    if (tw !== lastTw) { lastTw = tw; ground.style.setProperty('--tw', tw); }
    const nextFar = isFar === null ? z < 0.8 : isFar ? z < 0.84 : z < 0.76;
    if (nextFar !== isFar) { isFar = nextFar; stage.classList.toggle('far', isFar); }
    if (selected ?? hot) spreadDirty = true;
    // Quantise icon scale during active zoom gestures to avoid per-frame SVG re-rasterisation;
    // keep scale unchanged during pure pans and settle to exact z once the gesture ends.
    if (!settling && isZoomingNow()) { iconZ = quantZ(z); iconZQuant = true; }
    else { iconZ = exactZ(z); iconZQuant = false; }
  } else if (settling && iconZQuant) {
    iconZ = exactZ(z); iconZQuant = false;
  } else if (!iconZ) {
    iconZ = exactZ(z);
  }
  // Skip spreadFocus during active gestures to avoid forced synchronous layout per frame;
  // recompute once when the gesture or animation settles.
  if (settling && (selected ?? hot) && (spreadDirty || Math.abs(s - lastSpreadS) > 0.002)) {
    spreadFocus();
  } else if (!(selected ?? hot) && autoOff.size) {
    autoOff.clear();
  }
  // Tablet flicker fix: viewport-cull with hysteresis, floor-depth zIndex (invariant under pan),
  // and only write styles when cached values change.
  const W = innerWidth, H = innerHeight, mIn = 180 * z, mOut = 220 * z, zs = iconZ.toFixed(2);
  for (const r of its) {
    const [x, y] = basePos(r.t), [dx, dy] = getOff(r.t.id);
    const px = x + dx, py = y + dy, m = r.off ? mIn : mOut;
    const off = px < -m || px > W + m || py < -m || py > H + m;
    if (off) { if (!r.off) { r.off = true; r.el.style.display = 'none'; } continue; }
    if (r.off) { r.off = false; r.el.style.display = ''; }
    const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zs})`;
    if (r.tf !== tf) { r.tf = tf; r.el.style.transform = tf; }
    const tr = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
    if (r.tr !== tr) { r.tr = tr; r.el.style.translate = tr; }
    const zi = iconZIndex(r.t, dy);
    if (r.zi !== zi) { r.zi = zi; r.el.style.zIndex = String(zi); }
  }
  if (camMoved && !settling) {
    setMoving(true);
    clearTimeout(movingT);
    movingT = window.setTimeout(() => {
      if (isGestureActive()) return;
      setMoving(false);
      if (iconZQuant || ((selected ?? hot) && (spreadDirty || Math.abs(s - lastSpreadS) > 0.002))) requestSettle();
    }, 220);
  } else if (settling) {
    clearTimeout(movingT);
    setMoving(false);
  }
  if (selected ?? hot) drawLines();
};
const frame = (now: number) => {
  raf = 0;
  let justEnded = false;
  if (fly) {
    const p = Math.min(1, (now - fly.t0) / fly.D), e = 1 - Math.pow(1 - p, 3);
    s = fly.s0 + (fly.sc - fly.s0) * e;
    ox = fly.ox0 + (fly.ox1 - fly.ox0) * e;
    oy = fly.oy0 + (fly.oy1 - fly.oy0) * e;
    if (p >= 1) { fly = null; justEnded = true; }
  } else if (inertia) {
    const dt = Math.min(32, Math.max(0, now - inertia.last));
    inertia.last = now;
    const elapsed = now - inertia.t0, D = 400;
    if (elapsed >= D) {
      inertia = null;
      justEnded = true;
    } else {
      const decay = 1 - elapsed / D;
      ox += inertia.vx * dt * decay;
      oy += inertia.vy * dt * decay;
    }
  }
  const settling = (wantSettle || justEnded) && !isGestureActive();
  if (settling) wantSettle = false;
  draw(settling);
  if (fly || inertia) req();
};
const req = () => { if (!raf) raf = requestAnimationFrame(frame); };

/* ---------- focus + links ---------- */
let hot: string | null = null, selected: string | null = null, tIn = 0, tOut = 0;
const linePool: [SVGLineElement, SVGLineElement][] = [];
const mkLine = (stroke: string, opacity?: string) => {
  const ln = document.createElementNS(SVGNS, 'line');
  ln.setAttribute('stroke', stroke); ln.setAttribute('stroke-linecap', 'round');
  if (opacity) ln.setAttribute('opacity', opacity);
  return ln;
};
function drawLinks() {
  const id = selected ?? hot, t = id ? byId[id] : null;
  stage.classList.toggle('focusing', !!id);
  for (const r of its) {
    const on = !!id && r.t.id === id, lk = t?.connections.find(c => c.to === r.t.id);
    r.el.classList.toggle('focus', on); r.el.classList.toggle('linked', !!lk); r.el.classList.toggle('dim', !!id && !on && !lk);
    const rel = lk ? lk.relation : '';
    if (r.cl.textContent !== rel) r.cl.textContent = rel;
  }
  if (id) spreadFocus();
  else { autoOff.clear(); spreadDirty = false; }
  applyOffsets();
  drawLines();
}
function drawLines() {
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) {
    for (const [h, d] of linePool) {
      if (h.style.display !== 'none') { h.style.display = 'none'; d.style.display = 'none'; }
    }
    return;
  }
  const conns = t.connections.filter(c => byId[c.to]);
  while (linePool.length < conns.length) {
    const h = mkLine('#fff', '.7'), d = mkLine('#1d1d1b');
    linkSvg.append(h, d); linePool.push([h, d]);
  }
  const z = zoomFactor(), trim = 26 * Math.max(0.7, z), dot = Math.max(3, 4 * z), step = Math.max(9, 13 * z);
  const hw = (dot + 5).toFixed(2), dw = dot.toFixed(2);
  const [x0, y0] = pos(t);
  for (let i = 0; i < linePool.length; i++) {
    const [h, d] = linePool[i];
    if (i >= conns.length) {
      if (h.style.display !== 'none') { h.style.display = 'none'; d.style.display = 'none'; }
      continue;
    }
    const u = byId[conns[i].to], [x9, y9] = pos(u), dx = x9 - x0, dy = y9 - y0, L = Math.hypot(dx, dy) || 1;
    const k = Math.min(trim, L * 0.35) / L;
    const x1n = x0 + dx * k, y1n = y0 + dy * k, x2n = x9 - dx * k, y2n = y9 - dy * k;
    const x1 = x1n.toFixed(1), y1 = y1n.toFixed(1), x2 = x2n.toFixed(1), y2 = y2n.toFixed(1);
    const len = Math.hypot(x2n - x1n, y2n - y1n), n = Math.max(1, Math.round(len / step)), gap = len / n;
    if (h.style.display) { h.style.display = ''; d.style.display = ''; }
    h.setAttribute('x1', x1); h.setAttribute('y1', y1); h.setAttribute('x2', x2); h.setAttribute('y2', y2);
    h.setAttribute('stroke-width', hw);
    d.setAttribute('x1', x1); d.setAttribute('y1', y1); d.setAttribute('x2', x2); d.setAttribute('y2', y2);
    d.setAttribute('stroke-width', dw);
    d.setAttribute('stroke-dasharray', `0 ${gap.toFixed(3)}`);
  }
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
  s = fitS = Math.max(0.08, Math.min((W - 64) / (u1 - u0), (H - 170) / (v1 - v0)));
  ox = W / 2 - s * (u0 + u1) / 2; oy = (H + 20) / 2 - s * (v0 + v1) / 2; req();
};
const lookAt = (a: number, b: number, sc: number) => { s = sc; ox = innerWidth / 2 - (a - b) * C * s; oy = innerHeight / 2 + 30 - (a + b) * S * s; req(); };
/* smooth camera move */
const flyTo = (a: number, b: number, sc: number) => {
  inertia = null;
  const reduce = settings.reduceMotion;
  const ox1 = innerWidth / 2 - (a - b) * C * sc, oy1 = innerHeight / 2 + 30 - (a + b) * S * sc;
  if (reduce) { fly = null; s = sc; ox = ox1; oy = oy1; requestSettle(); return; }
  fly = { s0: s, ox0: ox, oy0: oy, sc, ox1, oy1, t0: performance.now(), D: 650 };
  req();
};
const flyToRegion = (r: Region) => {
  const ext = Math.max(r.w, r.h) * 2 * C;
  flyTo(r.x + r.w / 2, r.y + r.h / 2, Math.min(1.4, Math.max(REF * 0.82, (Math.min(innerWidth, innerHeight * 1.6) - 120) / ext)));   // close enough that names show
};
const start = () => {
  fly = inertia = null; lastTw = '';
  fitAll();
  if (innerWidth < 700) { const r = REG[0]; lookAt(r.x + r.w * 0.65, r.y + r.h * 0.72, 0.62); }
  else if (innerHeight > innerWidth && s < 0.6) { const [u0, u1, v0, v1] = bounds(); lookAt(((u0 + u1) / 2 / C + (v0 + v1) / 2 / S) / 2, ((v0 + v1) / 2 / S - (u0 + u1) / 2 / C) / 2, 0.64); }
};
// Re-fit only when the width changes (rotation, window resize). On tablets and phones the address bar
// shows and hides while dragging, which fires height-only resizes; re-fitting then made the map jump and flicker.
let lastW = innerWidth;
start();
addEventListener('resize', () => { if (Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; start(); } else req(); });
const MIN_PINCH = 16;
const zoomAt = (f: number, cx: number, cy: number) => {
  if (!Number.isFinite(f) || f <= 0 || !Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(s) || s <= 0) return;
  const ns = Math.min(1.6, Math.max(Math.max(0.05, fitS * 0.7), s * f));
  if (Math.abs(ns - s) < 1e-6) return;
  const k = ns / s;
  ox = cx - (cx - ox) * k; oy = cy - (cy - oy) * k; s = ns; req();
};
stage.addEventListener('wheel', e => {
  e.preventDefault();
  inertia = fly = null;
  const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
  const rawDx = e.deltaX * scale, rawDy = e.deltaY * scale;
  const dx = Math.max(-120, Math.min(120, rawDx));
  const dy = Math.max(-120, Math.min(120, rawDy));
  if (!e.ctrlKey && e.deltaMode === 0 && e.deltaX !== 0 && Math.abs(rawDy) < 60 && Math.abs(rawDx) < 60) {
    dismissHint();
    ox -= dx; oy -= dy; req();
  } else {
    const now = performance.now();
    wheelZoomBurst = now - lastWheelZoom < 140;
    lastWheelZoom = now;
    zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.004 : 0.0015)), e.clientX, e.clientY);
  }
}, { passive: false });
/* drag to pan (with gentle inertia), pinch to zoom, or nudge a focused icon */
const pts = new Map<number, [number, number]>();
let last: number | null = null, lastMid: [number, number] | null = null;
let down: [number, number] | null = null, dragged = false, suppressClick = false, wasPinch = false;
let vx = 0, vy = 0, lastMove = 0;
let nudgeId: string | null = null, nudgeActive = false, nudgeTimer = 0;
const pinchState = (): [number, number, number] | null => {
  if (pts.size !== 2) return null;
  const it = pts.values();
  const p = it.next().value!, q = it.next().value!;
  return [Math.hypot(p[0] - q[0], p[1] - q[1]), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
};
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
  if (e.pointerType === 'touch' || e.pointerType === 'pen') document.documentElement.classList.add('coarse-ui');
  suppressClick = false;
  inertia = fly = null;
  if (!pts.size) {
    down = [e.clientX, e.clientY]; dragged = false; wasPinch = false; vx = 0; vy = 0; lastMove = performance.now();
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
    dragged = true; wasPinch = true; vx = 0; vy = 0;
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  const ps = pinchState();
  if (ps) { last = ps[0] >= MIN_PINCH ? ps[0] : null; lastMid = [ps[1], ps[2]]; }
  else { last = null; lastMid = null; }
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
      dismissHint();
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
    if (dx || dy) { ox += dx; oy += dy; req(); }
    const now = performance.now(), dt = now - lastMove;
    if (dt > 0) {
      const clampV = (v: number) => Math.max(-2.5, Math.min(2.5, v));
      vx = dt > 100 ? 0 : clampV(vx * 0.5 + (dx / dt) * 0.5);
      vy = dt > 100 ? 0 : clampV(vy * 0.5 + (dy / dt) * 0.5);
      lastMove = now;
    }
  } else if (pts.size === 2) {
    endNudge();
    dragged = true; wasPinch = true;
    dismissHint();
    const [dist, mx, my] = pinchState()!;
    let moved = false;
    if (lastMid) {
      const mdx = mx - lastMid[0], mdy = my - lastMid[1];
      if (Math.abs(mdx) >= 0.25 || Math.abs(mdy) >= 0.25) { ox += mdx; oy += mdy; moved = true; }
    }
    lastMid = [mx, my];
    if (dist >= MIN_PINCH) {
      if (last !== null && last >= MIN_PINCH && Math.abs(dist - last) >= 0.5) {
        zoomAt(Math.max(0.5, Math.min(2, dist / last)), mx, my);
        last = dist;
      } else if (last === null || last < MIN_PINCH) {
        last = dist;
      }
    } else {
      last = null;
    }
    if (moved) req();
  }
});
const up = (e: PointerEvent) => {
  if (!pts.has(e.pointerId)) return;
  pts.delete(e.pointerId);
  const ps = pinchState();
  if (ps) { last = ps[0] >= MIN_PINCH ? ps[0] : null; lastMid = [ps[1], ps[2]]; }
  else { last = null; lastMid = null; }
  if (pts.size) {
    vx = 0; vy = 0; lastMove = performance.now();
    return;
  }
  const wasNudge = nudgeActive, pinched = wasPinch;
  endNudge();
  stage.classList.remove('drag');
  let startedInertia = false;
  if (dragged) {
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    if (!wasNudge && !pinched) {
      const now = performance.now();
      if (!settings.reduceMotion && now - lastMove < 80 && Math.hypot(vx, vy) > 0.05) {
        inertia = { vx, vy, t0: now, last: now };
        startedInertia = true;
        req();
      }
    }
  }
  down = null; dragged = false; wasPinch = false; vx = 0; vy = 0;
  if (wasNudge && (selected ?? hot)) spreadDirty = true;
  if (!startedInertia && (isMoving || iconZQuant || spreadDirty)) requestSettle();
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('blur', () => {
  endNudge(); pts.clear(); last = null; lastMid = null; down = null; dragged = false; wasPinch = false; vx = 0; vy = 0; inertia = null;
  stage.classList.remove('drag');
  if (isMoving || iconZQuant || spreadDirty) requestSettle();
});
stage.addEventListener('dblclick', e => e.preventDefault());
stage.addEventListener('dragstart', e => e.preventDefault());

/* ---------- topic card ---------- */
const card = $('card');
function syncLearned() {
  const learned = getLearned();
  for (const r of its) r.el.classList.toggle('learned', learned.has(r.t.id));
  if (selected && byId[selected]) {
    const t = byId[selected];
    const reg = regById[t.region];
    const prog = regionProgress(t.region);
    updateCardProgress(reg.name, learned.has(t.id), prog.done, prog.total);
  }
}
syncLearned();
window.addEventListener(LEARNED_EVENT, syncLearned);

function openTopic(id: string, flyToTarget = false) {
  const t = byId[id]; if (!t) return;
  const switched = selected !== t.id;
  if (switched) { userOff.clear(); autoOff.clear(); endNudge(); }
  selected = t.id;
  hot = null;
  clearTimeout(tIn); clearTimeout(tOut);
  pushRecent(t.id);
  const reg = regById[t.region];
  const prog = regionProgress(t.region);
  const { prev, next } = regionNeighbors(t);
  card.style.setProperty('--tint', reg.color);
  fillCard(t as any, reg.name, id => byId[id]?.name, iconHtml(t), {
    learned: getLearned().has(t.id),
    regionDone: prog.done,
    regionTotal: prog.total,
    prev: { id: prev.id, name: prev.name },
    next: { id: next.id, name: next.name },
  });   // card layout lives in card.ts (owner: S7a)
  if (switched) card.scrollTop = 0;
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
  dismissHint();
  const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null;
  if (it) openTopic(it.dataset.id!);
  else if (selected) closeTopic();
});
$('cx').addEventListener('click', closeTopic);
$('crel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('[data-go]') as HTMLElement | null; if (b) openTopic(b.dataset.go!, true); });
document.getElementById('clearn')?.addEventListener('click', () => {
  if (selected) toggleLearned(selected);
});
const cshareBtn = document.getElementById('cshare');
cshareBtn?.addEventListener('click', () => {
  if (selected && byId[selected]) {
    const t = byId[selected];
    triggerShare(cshareBtn, topicSharePayload(t.id, t.name, t.oneLiner));
  }
});
for (const navId of ['cprev', 'cnext'] as const) {
  document.getElementById(navId)?.addEventListener('click', e => {
    const go = (e.currentTarget as HTMLElement).dataset.go;
    if (go) mapApi.openTopic(go);
  });
}
addEventListener('keydown', e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  const active = document.activeElement as HTMLElement | null;
  const tag = active?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active?.isContentEditable) return;
  if (e.key === 'Escape' && (card.classList.contains('open') || selected)) { closeTopic(); return; }
  if (card.classList.contains('open') && selected && byId[selected]) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); mapApi.openTopic(regionNeighbors(byId[selected]).prev.id); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); mapApi.openTopic(regionNeighbors(byId[selected]).next.id); return; }
  }
  const PAN = 80;
  if (e.key === 'ArrowLeft') { e.preventDefault(); dismissHint(); inertia = fly = null; ox += PAN; req(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); dismissHint(); inertia = fly = null; ox -= PAN; req(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); dismissHint(); inertia = fly = null; oy += PAN; req(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); dismissHint(); inertia = fly = null; oy -= PAN; req(); }
  else if (e.key === '+' || e.key === '=') { e.preventDefault(); inertia = fly = null; zoomAt(1.2, innerWidth / 2, innerHeight / 2); }
  else if (e.key === '-' || e.key === '_') { e.preventDefault(); inertia = fly = null; zoomAt(1 / 1.2, innerWidth / 2, innerHeight / 2); }
});

/* ---------- public API for the page chrome ----------
   The bottom bar and the site-wide search are owned by the UI layer (web/src/scripts/chrome/*), not by this engine.
   They talk to the map only through window.mapApi (also delivered with the 'map:ready' event). */
const mapApi = {
  regions: REG.map(r => ({ id: r.id, name: r.name, color: r.color, total: regionTopics.get(r.id)?.length ?? 0 })),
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
  getRegionProgress: (id: string) => regionProgress(id),
  clearLearned: () => clearLearned(),
  getSelectedTopic: () => (selected && byId[selected])
    ? { id: byId[selected].id, name: byId[selected].name, oneLiner: byId[selected].oneLiner }
    : null,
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
const iconEl = new Map(its.map(r => [r.t.id, r.el.querySelector('.lift') as HTMLElement]));
initHot({ stage, getIconEl: id => iconEl.get(id), onToggle: on => track('hot_toggle', { on }) });

/* ---------- deep links: /#t=<topic>  or  /?q=<name> ---------- */
const deep = () => {
  const m = location.hash.match(/t=([\w-]+)/);
  const qp = new URLSearchParams(location.search).get('q');
  const id = m?.[1] ?? (qp ? find(qp)[0]?.id : undefined);
  if (id && byId[id]) setTimeout(() => openTopic(id, true), 150);
};
deep();
