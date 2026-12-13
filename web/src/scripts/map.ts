/* Map of AI: interactive map engine.
   Ground: rounded-rectangle region tiles on an endless grid, seen at a fixed isometric angle (never tilts on zoom).
   Region size: a whole number of equal cells, proportional to research papers.
   Icons: flat 2D drawings in a separate screen layer (they never distort), floating just above the ground.
   Focus: the hovered topic and its connections settle onto the ground, everything else hides,
   and evenly dotted straight lines (drawn in screen space) link them. */
import data from '../data/map.json';
import { iconFor } from '../data/icons';
import { u } from './base';
import { fillCard } from './card';
import { initHot } from './hot';
import { initAnalytics, track } from './analytics';
import { pushRecent } from './chrome/recent';
import { topicSharePayload, triggerShare } from './chrome/share';
import { attachSwipeToClose, closeActiveSheet } from './chrome/sheet';
initAnalytics();   // no-op unless PUBLIC_ANALYTICS_* env vars are set at build time

type Region = (typeof data.regions)[number] & { x: number; y: number; w: number; h: number; cells: number };
type Conn = { to: string; relation: string };
type Topic = { id: string; name: string; region: string; icon?: string; u: number; v: number; oneLiner: string;
  connections: Conn[]; a: number; b: number; inRealLife?: string; howItWorks?: string; born?: string; roles?: string[] };

const SVGNS = 'http://www.w3.org/2000/svg';
const CELL = 170, GUT = 14;
const cellPos = (n: number) => n * (CELL + GUT), span = (n: number) => n * CELL + (n - 1) * GUT;
const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6), REF = 0.85;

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
const stage = $('stage'), ground = $('ground'), gm = $('gm'), gt = $('gtitles'),
  titleSvg = $('titlelayer'), overlay = $('overlay'), icons = $('icons'), linkSvg = $('links');
let s = 1, ox = 0, oy = 0, fitS = 1;
let layS = 1, layOx = 0, layOy = 0, hasLayout = false;
const layP = (a: number, b: number): [number, number] => [(a - b) * C * layS + layOx, (a + b) * S * layS + layOy];
const zoomFactor = (sc = s) => Math.max(0.3, Math.min(1.4, sc / REF));
const esc = (x: string) => x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const iconHtml = (t: Topic) => (t as any).iconFile ? `<img src="${u((t as any).iconFile)}" alt="" draggable="false" />` : iconFor(t.icon);

/* ---------- ground & titles (world-space SVGs moved by CSS transform) ---------- */
const GRID = 120, GRID_PAD = 2160, TITLE_PAD = 60;
const floorMinX = Math.min(...REG.map(r => r.x));
const floorMinY = Math.min(...REG.map(r => r.y));
const floorMaxX = Math.max(...REG.map(r => r.x + r.w));
const floorMaxY = Math.max(...REG.map(r => r.y + r.h));

const gx = Math.floor((floorMinX - GRID_PAD) / GRID) * GRID;
const gy = Math.floor((floorMinY - GRID_PAD) / GRID) * GRID;
const gx2 = Math.ceil((floorMaxX + GRID_PAD) / GRID) * GRID;
const gy2 = Math.ceil((floorMaxY + GRID_PAD) / GRID) * GRID;
const gw = gx2 - gx, gh = gy2 - gy;
ground.setAttribute('viewBox', `${gx} ${gy} ${gw} ${gh}`);

const gridSegs: string[] = [];
for (let x = gx; x <= gx2; x += GRID) gridSegs.push(`M${x} ${gy}V${gy2}`);
for (let y = gy; y <= gy2; y += GRID) gridSegs.push(`M${gx} ${y}H${gx2}`);
const rr = (r: Region) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${Math.min(44, r.w * 0.2)}"`;
gm.innerHTML =
  `<path d="${gridSegs.join('')}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>` +
  REG.map(r => `${rr(r)} class="tile" fill="${r.color}" stroke="#1d1d1b"/>`).join('');

/* region names painted on the floor, sized by the block's share, always inside their own block.
   They live in a second world SVG ABOVE the icons (same floor CSS transform), so an icon can never cover a name. */
const tx0 = floorMinX - TITLE_PAD, ty0 = floorMinY - TITLE_PAD;
const tw0 = (floorMaxX - floorMinX) + TITLE_PAD * 2, th0 = (floorMaxY - floorMinY) + TITLE_PAD * 2;
titleSvg.setAttribute('viewBox', `${tx0} ${ty0} ${tw0} ${th0}`);

/* Bounded raster size for world SVG layers: intrinsic width/height track the baked on-screen scale,
   clamped so neither side exceeds MAX_RASTER_PX device px. */
const MAX_RASTER_PX = 8000;
const groundMaxSide = Math.max(gw, gh);
const titleMaxSide = Math.max(tw0, th0);
let bakedGroundS = 0, bakedTitleS = 0, bakedDpr = 0;
function bakeWorld(targetS: number) {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const safeS = Number.isFinite(targetS) && targetS > 0 ? targetS : 0.25;
  const nextGroundS = Math.max(1e-4, Math.min(safeS, MAX_RASTER_PX / (groundMaxSide * dpr)));
  const nextTitleS = Math.max(1e-4, Math.min(safeS, MAX_RASTER_PX / (titleMaxSide * dpr)));
  if (Math.abs(nextGroundS - bakedGroundS) > 1e-5 || dpr !== bakedDpr) {
    bakedGroundS = nextGroundS;
    ground.setAttribute('width', (gw * bakedGroundS).toFixed(3));
    ground.setAttribute('height', (gh * bakedGroundS).toFixed(3));
    worldS = -1;
  }
  if (Math.abs(nextTitleS - bakedTitleS) > 1e-5 || dpr !== bakedDpr) {
    bakedTitleS = nextTitleS;
    titleSvg.setAttribute('width', (tw0 * bakedTitleS).toFixed(3));
    titleSvg.setAttribute('height', (th0 * bakedTitleS).toFixed(3));
    worldS = -1;
  }
  bakedDpr = dpr;
}
// Initial bounded size so getBBox() below never forces a multi-thousand-px SVG layout box before start().
ground.setAttribute('width', (gw * 0.25).toFixed(3));
ground.setAttribute('height', (gh * 0.25).toFixed(3));
titleSvg.setAttribute('width', (tw0 * 0.25).toFixed(3));
titleSvg.setAttribute('height', (th0 * 0.25).toFixed(3));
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
const layBasePos = (t: Topic): [number, number] => {
  const lo = layoutOff.get(t.id);
  return layP(t.a + (lo?.[0] ?? 0), t.b + (lo?.[1] ?? 0));
};
const getOff = (id: string): [number, number] => {
  const u = userOff.get(id), a = autoOff.get(id);
  return [(u?.[0] ?? 0) + (a?.[0] ?? 0), (u?.[1] ?? 0) + (a?.[1] ?? 0)];
};
const layPos = (t: Topic): [number, number] => {
  const [x, y] = layBasePos(t), [dx, dy] = getOff(t.id);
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
  const d = (t.a + (lo?.[0] ?? 0) + t.b + (lo?.[1] ?? 0)) * 0.5 + 1000 + (dy ? dy / (layS || 1) : 0);
  return Math.max(1, Math.min(90000, Math.round(d)));
};
function ensureIconPlaced(r: IconRec) {
  if (r.off) { r.off = false; r.el.style.display = ''; }
  const [x, y] = layBasePos(r.t);
  const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zoomFactor(layS).toFixed(3)})`;
  if (r.tf !== tf) { r.tf = tf; r.el.style.transform = tf; }
}
function updateSingleIcon(id: string) {
  const r = recById.get(id);
  if (!r) return;
  const [x, y] = layBasePos(r.t), [dx, dy] = getOff(id);
  if (r.off) { r.off = false; r.el.style.display = ''; }
  const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zoomFactor(layS).toFixed(3)})`;
  if (r.tf !== tf) { r.tf = tf; r.el.style.transform = tf; }
  const tr = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
  if (r.tr !== tr) { r.tr = tr; r.el.style.translate = tr; }
  const zi = iconZIndex(r.t, dy);
  if (r.zi !== zi) { r.zi = zi; r.el.style.zIndex = String(zi); }
}
function spreadFocus() {
  autoOff.clear();
  spreadDirty = false;
  if (!settings.spreadFocus) return;
  const id = selected ?? hot, t = id ? byId[id] : null;
  if (!t) return;
  lastSpreadS = layS;
  const seen = new Set<string>([t.id]);
  const focusIds = [t.id];
  for (const c of t.connections) {
    if (byId[c.to] && !seen.has(c.to)) { seen.add(c.to); focusIds.push(c.to); }
  }
  if (focusIds.length < 2) return;
  const z = zoomFactor(layS);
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
    const u = byId[fid], [bx, by] = layBasePos(u), uo = userOff.get(fid);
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

/* ---------- compositor-only render loop ---------- */
const WHEEL_SETTLE_MS = 120;
let raf = 0, settleT = 0, movingT = 0, clearGestureRaf = 0;
let isMoving = false, isDragging = false, isGesturing = false;
let wantSettle = false, wantPinchSettle = false, zoomUnculled = false;
let nudgeDirtyId: string | null = null;
let fly: { s0: number; ox0: number; oy0: number; sc: number; ox1: number; oy1: number; t0: number; D: number } | null = null;
let inertia: { vx: number; vy: number; t0: number; last: number } | null = null;
let worldS = -1, worldOx = NaN, worldOy = NaN, lastOverlayTf = '', lastTw = '', isFar: boolean | null = null;
let layW = 0, layH = 0;
const isGestureActive = () => pts.size > 0 || fly !== null || inertia !== null;
const setDragging = (on: boolean) => { if (isDragging !== on) { isDragging = on; stage.classList.toggle('drag', on); } };
const setMoving = (on: boolean) => { if (isMoving !== on) { isMoving = on; stage.classList.toggle('moving', on); } };
const cancelClearGesture = () => { if (clearGestureRaf) { cancelAnimationFrame(clearGestureRaf); clearGestureRaf = 0; } };
let promotedS = -1;
const setGesturing = (on: boolean) => {
  cancelClearGesture();
  if (on && !isGesturing) promotedS = s;
  if (isGesturing !== on) { isGesturing = on; stage.classList.toggle('gesturing', on); }
};
const scheduleClearGesturing = () => {
  if (!isGesturing || clearGestureRaf) return;
  clearGestureRaf = requestAnimationFrame(() => {
    clearGestureRaf = 0;
    // Stay promoted after pure pans: dropping will-change forces a full re-raster (a visible redraw).
    // Only release it after a zoom, so the layer re-rasters crisply at the new scale.
    if (!isGestureActive() && !settleT && !wantSettle && Math.abs(s - promotedS) > 1e-5) { setGesturing(false); promotedS = s; }
  });
};
function unCullAllIcons() {
  if (zoomUnculled) return;
  if (!hasLayout) fullLayout();
  zoomUnculled = true;
  const zs = zoomFactor(layS).toFixed(3);
  for (const r of its) {
    if (!r.off) continue;
    const [x, y] = layBasePos(r.t), [dx, dy] = getOff(r.t.id);
    r.off = false;
    r.el.style.display = '';
    const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zs})`;
    if (r.tf !== tf) { r.tf = tf; r.el.style.transform = tf; }
    const tr = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
    if (r.tr !== tr) { r.tr = tr; r.el.style.translate = tr; }
    const zi = iconZIndex(r.t, dy);
    if (r.zi !== zi) { r.zi = zi; r.el.style.zIndex = String(zi); }
  }
}
const startGesture = () => { setGesturing(true); };
const startZoomGesture = () => { setGesturing(true); unCullAllIcons(); };
// A pure pan never needs a full layout until it nears the edge of the 1-screen culling margin;
// re-laying out after every drag made the map visibly "reload" on tablets.
const needsFullLayout = () => !hasLayout || Math.abs(s - layS) > 1e-5 || Math.abs(ox - layOx) > layW * 0.6 || Math.abs(oy - layOy) > layH * 0.6 || layW !== innerWidth || layH !== innerHeight;
const requestSettle = () => { clearTimeout(settleT); settleT = 0; wantSettle = true; req(); };
const scheduleSettle = (ms = WHEEL_SETTLE_MS) => {
  clearTimeout(settleT);
  settleT = window.setTimeout(() => {
    settleT = 0;
    if (!isGestureActive()) requestSettle();
  }, ms);
};
const isPanMarginExceeded = () => {
  const mx = Math.max(layW, 400), my = Math.max(layH, 400);
  const dx = ox - layOx, dy = oy - layOy;
  const pad = 140;
  return dx > Math.min(mx * 0.75, mx - pad) ||
    -dx > Math.min(mx * 0.75, layW + mx - innerWidth - pad) ||
    dy > Math.min(my * 0.75, my - pad) ||
    -dy > Math.min(my * 0.75, layH + my - innerHeight - pad);
};

function syncWorld() {
  if (s === worldS && ox === worldOx && oy === worldOy) return;
  const a = C * s, b = S * s;
  const rg = s / (bakedGroundS || s), rt = s / (bakedTitleS || s);
  const ag = (C * rg).toFixed(5), bg = (S * rg).toFixed(5), nag = (-C * rg).toFixed(5);
  const at = (C * rt).toFixed(5), bt = (S * rt).toFixed(5), nat = (-C * rt).toFixed(5);
  const gtx = ox + (gx - gy) * a, gty = oy + (gx + gy) * b;
  const ttx = ox + (tx0 - ty0) * a, tty = oy + (tx0 + ty0) * b;
  ground.style.transform = `matrix(${ag},${bg},${nag},${bg},${gtx.toFixed(2)},${gty.toFixed(2)})`;
  titleSvg.style.transform = `matrix(${at},${bt},${nat},${bt},${ttx.toFixed(2)},${tty.toFixed(2)})`;
  worldS = s; worldOx = ox; worldOy = oy;
}

function syncOverlay() {
  const k = layS > 0 ? s / layS : 1;
  const tx = ox - layOx * k, ty = oy - layOy * k;
  const tf = Math.abs(k - 1) < 1e-5
    ? `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0)`
    : `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${k.toFixed(5)})`;
  if (tf !== lastOverlayTf) {
    lastOverlayTf = tf;
    overlay.style.transform = tf;
  }
}

function fullLayout() {
  const sChanged = !hasLayout || Math.abs(s - layS) > 1e-5;
  layS = s; layOx = ox; layOy = oy; hasLayout = true;
  layW = innerWidth; layH = innerHeight;
  zoomUnculled = false;

  bakeWorld(layS);
  syncWorld();
  syncOverlay();

  const z = zoomFactor(layS);
  const mob = layW <= 640;
  const screenTw = Math.max(mob ? 0.9 : 1, Math.min(mob ? 1.35 : 2.4, (mob ? 1.35 : 2.4) * layS / REF));
  const floorTw = (screenTw / (C * (layS || 1))).toFixed(2) + 'px';
  if (floorTw !== lastTw) { lastTw = floorTw; ground.style.setProperty('--tw', floorTw); }

  const nextFar = isFar === null ? z < 0.8 : isFar ? z < 0.84 : z < 0.76;
  if (nextFar !== isFar) { isFar = nextFar; stage.classList.toggle('far', isFar); }

  const focusId = selected ?? hot;
  if (focusId && (sChanged || spreadDirty || Math.abs(layS - lastSpreadS) > 0.002)) {
    spreadFocus();
  } else if (!focusId && autoOff.size) {
    autoOff.clear();
  }

  // Generous 1-screen culling margin, re-evaluated only on full layouts so small pans never touch icons.
  const mx = Math.max(layW, 400), my = Math.max(layH, 400), zs = z.toFixed(3);
  const focusTopic = focusId ? byId[focusId] : null;
  let keepIds: Set<string> | null = null;
  if (focusTopic) {
    keepIds = new Set<string>([focusTopic.id]);
    for (const c of focusTopic.connections) if (byId[c.to]) keepIds.add(c.to);
  }
  for (const r of its) {
    const [x, y] = layBasePos(r.t), [dx, dy] = getOff(r.t.id);
    const px = x + dx, py = y + dy;
    const off = !(keepIds?.has(r.t.id)) && (px < -mx || px > layW + mx || py < -my || py > layH + my);
    if (off) { if (!r.off) { r.off = true; r.el.style.display = 'none'; } continue; }
    if (r.off) { r.off = false; r.el.style.display = ''; }
    const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${zs})`;
    if (r.tf !== tf) { r.tf = tf; r.el.style.transform = tf; }
    const tr = dx || dy ? `${dx.toFixed(1)}px ${dy.toFixed(1)}px` : '0px 0px';
    if (r.tr !== tr) { r.tr = tr; r.el.style.translate = tr; }
    const zi = iconZIndex(r.t, dy);
    if (r.zi !== zi) { r.zi = zi; r.el.style.zIndex = String(zi); }
  }
  if (focusId) drawLines();
}

const draw = (settling = false, pinchSettling = false) => {
  const camMoved = s !== worldS || ox !== worldOx || oy !== worldOy;
  const panMarginExceeded = hasLayout && !fly && !zoomUnculled && Math.abs(s - layS) < 1e-5 && isPanMarginExceeded();

  // Settling only re-lays out when it is actually needed (zoom, resize, far pan); a plain drag stays as-is.
  if (!hasLayout || ((settling || pinchSettling) && (needsFullLayout() || zoomUnculled)) || panMarginExceeded) {
    fullLayout();
  } else if (camMoved) {
    syncWorld();
    syncOverlay();
  }

  if (nudgeDirtyId) {
    updateSingleIcon(nudgeDirtyId);
    nudgeDirtyId = null;
    if (selected ?? hot) drawLines();
  }

  if (camMoved && !settling) {
    setMoving(true);
    clearTimeout(movingT);
    movingT = window.setTimeout(() => {
      if (isGestureActive()) return;
      setMoving(false);
    }, 220);
  } else if (settling) {
    clearTimeout(movingT);
    setMoving(false);
    scheduleClearGesturing();
  }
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
  if (settling) { wantSettle = false; wantPinchSettle = false; }
  const pinchSettling = !settling && wantPinchSettle && pts.size === 1;
  if (pinchSettling) wantPinchSettle = false;
  draw(settling, pinchSettling);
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
  if (!isGestureActive() && (needsFullLayout() || zoomUnculled)) {
    fullLayout();
    scheduleClearGesturing();
  }
  const id = selected ?? hot, t = id ? byId[id] : null;
  stage.classList.toggle('focusing', !!id);
  const keep = new Set<string>();
  if (t) {
    keep.add(t.id);
    for (const c of t.connections) if (byId[c.to]) keep.add(c.to);
  }
  for (const r of its) {
    const on = !!id && r.t.id === id, lk = t?.connections.find(c => c.to === r.t.id);
    r.el.classList.toggle('focus', on); r.el.classList.toggle('linked', !!lk); r.el.classList.toggle('dim', !!id && !on && !lk);
    const rel = lk ? lk.relation : '';
    if (r.cl.textContent !== rel) r.cl.textContent = rel;
    if (keep.has(r.t.id) && r.off) ensureIconPlaced(r);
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
  const z = zoomFactor(layS), trim = 26 * Math.max(0.7, z), dot = Math.max(3, 4 * z), step = Math.max(9, 13 * z);
  const hw = (dot + 5).toFixed(2), dw = dot.toFixed(2);
  const [x0, y0] = layPos(t);
  for (let i = 0; i < linePool.length; i++) {
    const [h, d] = linePool[i];
    if (i >= conns.length) {
      if (h.style.display !== 'none') { h.style.display = 'none'; d.style.display = 'none'; }
      continue;
    }
    const u = byId[conns[i].to], [x9, y9] = layPos(u), dx = x9 - x0, dy = y9 - y0, L = Math.hypot(dx, dy) || 1;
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
const setFitAll = () => {
  const W = innerWidth, H = innerHeight, [u0, u1, v0, v1] = bounds();
  s = fitS = Math.max(0.08, Math.min((W - 64) / (u1 - u0), (H - 170) / (v1 - v0)));
  ox = W / 2 - s * (u0 + u1) / 2; oy = (H + 20) / 2 - s * (v0 + v1) / 2;
};
const fitAll = () => { fly = inertia = null; setFitAll(); requestSettle(); };
const setLookAt = (a: number, b: number, sc: number) => {
  s = sc; ox = innerWidth / 2 - (a - b) * C * s; oy = innerHeight / 2 + 30 - (a + b) * S * s;
};
/* smooth camera move */
const flyTo = (a: number, b: number, sc: number) => {
  inertia = null;
  clearTimeout(settleT); settleT = 0;
  const reduce = settings.reduceMotion;
  const ox1 = innerWidth / 2 - (a - b) * C * sc, oy1 = innerHeight / 2 + 30 - (a + b) * S * sc;
  if (reduce) { fly = null; s = sc; ox = ox1; oy = oy1; requestSettle(); return; }
  startZoomGesture();
  fly = { s0: s, ox0: ox, oy0: oy, sc, ox1, oy1, t0: performance.now(), D: 650 };
  req();
};
const flyToRegion = (r: Region) => {
  const ext = Math.max(r.w, r.h) * 2 * C;
  flyTo(r.x + r.w / 2, r.y + r.h / 2, Math.min(1.4, Math.max(REF * 0.82, (Math.min(innerWidth, innerHeight * 1.6) - 120) / ext)));   // close enough that names show
};
const start = () => {
  fly = inertia = null; lastTw = '';
  clearTimeout(settleT); settleT = 0;
  wantSettle = false; wantPinchSettle = false;
  setFitAll();
  if (innerWidth < 700) { const r = REG[0]; setLookAt(r.x + r.w * 0.65, r.y + r.h * 0.72, 0.62); }
  else if (innerHeight > innerWidth && s < 0.6) { const [u0, u1, v0, v1] = bounds(); setLookAt(((u0 + u1) / 2 / C + (v0 + v1) / 2 / S) / 2, ((v0 + v1) / 2 / S - (u0 + u1) / 2 / C) / 2, 0.64); }
  fullLayout();
  scheduleClearGesturing();
};
// Re-fit only when the width changes (rotation, window resize). On tablets and phones the address bar
// shows and hides while dragging, which fires height-only resizes; re-fitting then made the map jump and flicker.
let lastW = innerWidth;
start();
addEventListener('resize', () => {
  if (Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; start(); }
  else if (!isGestureActive()) scheduleSettle(WHEEL_SETTLE_MS);
});
const MIN_PINCH = 16;
const zoomAt = (f: number, cx: number, cy: number): boolean => {
  if (!Number.isFinite(f) || f <= 0 || !Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(s) || s <= 0) return false;
  const ns = Math.min(1.6, Math.max(Math.max(0.05, fitS * 0.7), s * f));
  if (Math.abs(ns - s) < 1e-6) return false;
  const k = ns / s;
  ox = cx - (cx - ox) * k; oy = cy - (cy - oy) * k; s = ns; req();
  return true;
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
    startGesture();
    ox -= dx; oy -= dy; req(); scheduleSettle(WHEEL_SETTLE_MS);
  } else {
    if (zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.004 : 0.0015)), e.clientX, e.clientY)) {
      startZoomGesture();
      scheduleSettle(WHEEL_SETTLE_MS);
    } else if (isGesturing || zoomUnculled || needsFullLayout()) {
      scheduleSettle(WHEEL_SETTLE_MS);
    }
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
  if (needsFullLayout()) fullLayout();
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
    updateSingleIcon(id);
  }
};
stage.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  if (e.pointerType === 'touch' || e.pointerType === 'pen') document.documentElement.classList.add('coarse-ui');
  suppressClick = false;
  inertia = fly = null;
  clearTimeout(settleT); settleT = 0;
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
    startZoomGesture();
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  const ps = pinchState();
  if (ps) { last = ps[0] >= MIN_PINCH ? ps[0] : null; lastMid = [ps[1], ps[2]]; }
  else { last = null; lastMid = null; }
  setDragging(true);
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
      nudgeDirtyId = nudgeId;
      req();
      return;
    }
    if (dx || dy) { startGesture(); ox += dx; oy += dy; req(); }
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
    startZoomGesture();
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
  const prevPtsSize = pts.size;
  pts.delete(e.pointerId);
  const ps = pinchState();
  if (ps) { last = ps[0] >= MIN_PINCH ? ps[0] : null; lastMid = [ps[1], ps[2]]; }
  else { last = null; lastMid = null; }
  if (pts.size) {
    vx = 0; vy = 0; lastMove = performance.now();
    if (prevPtsSize >= 2 && pts.size === 1 && (wasPinch || zoomUnculled || Math.abs(s - layS) > 1e-5)) {
      wantPinchSettle = true;
      req();
    }
    return;
  }
  const wasNudge = nudgeActive, pinched = wasPinch;
  endNudge();
  setDragging(false);
  let startedInertia = false;
  if (dragged) {
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    if (!wasNudge && !pinched) {
      const now = performance.now();
      if (!settings.reduceMotion && now - lastMove < 80 && Math.hypot(vx, vy) > 0.05) {
        startGesture();
        inertia = { vx, vy, t0: now, last: now };
        startedInertia = true;
        req();
      }
    }
  }
  down = null; dragged = false; wasPinch = false; vx = 0; vy = 0;
  if (wasNudge && (selected ?? hot)) spreadDirty = true;
  if (!startedInertia && (pinched || isMoving || isGesturing || zoomUnculled || needsFullLayout() || spreadDirty)) requestSettle();
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('blur', () => {
  endNudge(); pts.clear(); last = null; lastMid = null; down = null; dragged = false; wasPinch = false; vx = 0; vy = 0; inertia = null;
  setDragging(false);
  if (isMoving || isGesturing || zoomUnculled || needsFullLayout() || spreadDirty) requestSettle();
});
stage.addEventListener('dblclick', e => e.preventDefault());
stage.addEventListener('dragstart', e => e.preventDefault());

/* ---------- topic card ---------- */
const card = $('card');
const cardScroll = document.getElementById('card-scroll') ?? card;
const cardHandle = document.getElementById('card-handle');

function openTopic(id: string, flyToTarget = false) {
  const t = byId[id]; if (!t) return;
  closeActiveSheet(false);
  const switched = selected !== t.id;
  if (switched) { userOff.clear(); autoOff.clear(); endNudge(); }
  selected = t.id;
  hot = null;
  clearTimeout(tIn); clearTimeout(tOut);
  pushRecent(t.id);
  const reg = regById[t.region];
  const { prev, next } = regionNeighbors(t);
  card.style.setProperty('--tint', reg.color);
  fillCard(t as any, reg.name, id => byId[id]?.name, iconHtml(t), {
    prev: { id: prev.id, name: prev.name },
    next: { id: next.id, name: next.name },
  });   // card layout lives in card.ts (owner: S7a)
  if (switched) { card.scrollTop = 0; cardScroll.scrollTop = 0; }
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
  if (!isGestureActive()) requestSettle();
}
attachSwipeToClose(card, cardScroll, closeTopic, {
  handle: cardHandle,
  enabled: () => matchMedia('(max-width:640px)').matches && card.classList.contains('open'),
});
stage.addEventListener('click', e => {
  if (suppressClick) { suppressClick = false; return; }
  dismissHint();
  const it = (e.target as HTMLElement).closest('.it') as HTMLElement | null;
  if (it) openTopic(it.dataset.id!);
  else if (selected) closeTopic();
});
$('cx').addEventListener('click', closeTopic);
$('crel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('[data-go]') as HTMLElement | null; if (b) openTopic(b.dataset.go!, true); });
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
  if (e.key === 'ArrowLeft') { e.preventDefault(); dismissHint(); inertia = fly = null; startGesture(); ox += PAN; req(); scheduleSettle(WHEEL_SETTLE_MS); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); dismissHint(); inertia = fly = null; startGesture(); ox -= PAN; req(); scheduleSettle(WHEEL_SETTLE_MS); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); dismissHint(); inertia = fly = null; startGesture(); oy += PAN; req(); scheduleSettle(WHEEL_SETTLE_MS); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); dismissHint(); inertia = fly = null; startGesture(); oy -= PAN; req(); scheduleSettle(WHEEL_SETTLE_MS); }
  else if (e.key === '+' || e.key === '=') {
    e.preventDefault(); inertia = fly = null;
    if (zoomAt(1.2, innerWidth / 2, innerHeight / 2)) { startZoomGesture(); scheduleSettle(WHEEL_SETTLE_MS); }
    else if (isGesturing || zoomUnculled || needsFullLayout()) scheduleSettle(WHEEL_SETTLE_MS);
  }
  else if (e.key === '-' || e.key === '_') {
    e.preventDefault(); inertia = fly = null;
    if (zoomAt(1 / 1.2, innerWidth / 2, innerHeight / 2)) { startZoomGesture(); scheduleSettle(WHEEL_SETTLE_MS); }
    else if (isGesturing || zoomUnculled || needsFullLayout()) scheduleSettle(WHEEL_SETTLE_MS);
  }
});

/* ---------- public API for the page chrome ----------
   The bottom bar and the site-wide search are owned by the UI layer (web/src/scripts/chrome/*), not by this engine.
   They talk to the map only through window.mapApi (also delivered with the 'map:ready' event). */
const mapApi = {
  regions: REG.map(r => ({ id: r.id, name: r.name, color: r.color, total: regionTopics.get(r.id)?.length ?? 0 })),
  meta: data.meta,
  flyToRegion: (id: string) => { const r = regById[id]; if (r) flyToRegion(r); },
  openTopic: (id: string) => openTopic(id, true),
  zoomIn: () => {
    fly = inertia = null;
    if (zoomAt(1.25, innerWidth / 2, innerHeight / 2) || isGesturing || zoomUnculled || needsFullLayout()) requestSettle();
  },
  zoomOut: () => {
    fly = inertia = null;
    if (zoomAt(0.8, innerWidth / 2, innerHeight / 2) || isGesturing || zoomUnculled || needsFullLayout()) requestSettle();
  },
  fitAll,
  getSettings: () => ({ ...settings }),
  setSetting: <K extends keyof MapSettings>(key: K, val: MapSettings[K]) => {
    settings[key] = val;
    saveSettings(settings);
    applySettingsClasses();
    if (key === 'spreadFocus') drawLinks();
    else requestSettle();
  },
  resetLayout: () => {
    layoutOff.clear();
    try { localStorage.removeItem(LAYOUT_KEY); } catch { /* ignore */ }
    drawLinks();
    requestSettle();
  },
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
