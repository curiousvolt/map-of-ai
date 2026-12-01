// "Hot right now" layer: a pill toggle that highlights ~20 genuinely hot topics.
// Data: src/data/hot.json ({updated, topics:[{id, why, source}]}).
import hot from '../data/hot.json';

export interface HotOpts {
  stage: HTMLElement;
  getIconEl: (id: string) => HTMLElement | undefined;
  onToggle?: (on: boolean) => void;
}

const KEY = 'mapofai.hot';

export const FIRE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.4c.5 3.1 2.9 4.7 4.7 6.8 1.5 1.8 2.3 3.6 2.3 5.7 0 3.7-3.1 6.7-7 6.7s-7-3-7-6.7c0-2.7 1.3-5.1 3.2-6.8.2 1.6.9 2.6 1.7 2.9-.5-2.8.5-5.9 2.1-8.6Z" fill="#FF8A3D" stroke="#1d1d1b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 11.2c1.8 2 3 3.7 3 5.4 0 1.8-1.3 3.2-3 3.2s-3-1.4-3-3.2c0-1.7 1.2-3.4 3-5.4Z" fill="#FFD23F"/></svg>';

const CSS = `
.hot-toggle{border:0;background:none;font:600 13px var(--ui,system-ui,sans-serif);padding:8px 12px;border-radius:999px;cursor:pointer;display:flex;align-items:center;gap:6px;color:var(--ink,#222);white-space:nowrap;flex:none}
.hot-toggle:hover{background:rgba(255,255,255,.7)}
.hot-toggle[aria-pressed="true"]{background:linear-gradient(135deg,#ffe3b8,#ffc9a0);box-shadow:inset 0 0 0 1.5px rgba(214,108,32,.55)}
.hot-toggle:focus-visible{outline:2px solid #d66c20;outline-offset:2px}
.hot-toggle.hot-floating{position:fixed;left:16px;bottom:16px;z-index:20;background:rgba(255,255,255,.75);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 4px 18px rgba(0,0,0,.12)}
.hot-mode .hot{filter:drop-shadow(0 0 7px rgba(255,150,60,.75)) drop-shadow(0 6px 10px rgba(255,120,40,.35));animation:hot-glow 3.6s ease-in-out infinite}
@keyframes hot-glow{0%,100%{filter:drop-shadow(0 0 5px rgba(255,150,60,.55)) drop-shadow(0 6px 10px rgba(255,120,40,.25))}50%{filter:drop-shadow(0 0 10px rgba(255,150,60,.85)) drop-shadow(0 6px 12px rgba(255,120,40,.4))}}
@media (prefers-reduced-motion:reduce){.hot-mode .hot{animation:none}}
`;

function read(): boolean {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
}
function write(on: boolean) {
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* ignore */ }
}

export function initHot(opts: HotOpts): { set: (on: boolean) => void; isOn: () => boolean } {
  if (!document.getElementById('hot-style')) {
    const s = document.createElement('style');
    s.id = 'hot-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hot-toggle';
  btn.id = 'hot-toggle';
  btn.innerHTML = `${FIRE_SVG}<span class="hot-lbl">Hot right now</span>`;
  btn.setAttribute('aria-label', 'Hot right now');
  btn.setAttribute('aria-pressed', 'false');
  btn.title = `Highlight what is hottest in AI (updated ${hot.updated})`;
  const bar = document.getElementById('bottom');
  if (bar) bar.appendChild(btn);
  else { btn.classList.add('hot-floating'); document.body.appendChild(btn); }

  const origTitles = new Map<string, string | null>();
  let on = false;

  function apply(next: boolean) {
    on = next;
    btn.setAttribute('aria-pressed', String(on));
    opts.stage.classList.toggle('hot-mode', on);
    for (const t of hot.topics) {
      const el = opts.getIconEl(t.id);
      if (!el) continue;
      if (on) {
        if (!origTitles.has(t.id)) origTitles.set(t.id, el.getAttribute('title'));
        el.classList.add('hot');
        el.setAttribute('title', t.why);
      } else {
        el.classList.remove('hot');
        const o = origTitles.get(t.id);
        if (o == null) el.removeAttribute('title'); else el.setAttribute('title', o);
        origTitles.delete(t.id);
      }
    }
    opts.onToggle?.(on);
  }

  btn.addEventListener('click', () => { apply(!on); write(on); });
  if (read()) apply(true);
  return { set: (v) => { apply(v); write(v); }, isOn: () => on };
}
