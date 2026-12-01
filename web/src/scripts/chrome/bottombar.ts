/* Map-page bottom bar:
   Desktop (>640px): zoom −/+/fit, scale note, Regions & Map settings popovers, "?" shortcuts button (+ hot.ts).
   Phones (<=640px): Regions (bottom sheet), fit, hot, and More (bottom sheet with Map settings, Help & Share). */
import { buildShortcutsList, openShortcuts } from './shortcuts';
import { buildSharePanel, currentPageSharePayload } from './share';
import { createSheet, type SheetHandle } from './sheet';

interface Region { id: string; name: string; color: string }
interface MapSettings {
  showTopicNames: boolean; showSectionNames: boolean; rearrangeIcons: boolean;
  spreadFocus: boolean; reduceMotion: boolean;
}
interface Api {
  regions: Region[]; meta: { papersPerCell: number; papersYear: number };
  flyToRegion(id: string): void; zoomIn(): void; zoomOut(): void; fitAll(): void;
  getSettings(): MapSettings;
  setSetting<K extends keyof MapSettings>(key: K, val: MapSettings[K]): void;
  resetLayout(): void;
}

const TOGGLES: Array<[keyof MapSettings, string]> = [
  ['showTopicNames', 'Show topic names'],
  ['showSectionNames', 'Show section names'],
  ['rearrangeIcons', 'Rearrange icons'],
  ['spreadFocus', 'Spread connected topics when focused'],
  ['reduceMotion', 'Reduce motion'],
];

let built = false;
function build(api: Api) {
  if (built) return;
  const bar = document.getElementById('bottom');
  if (!bar) return;
  built = true;

  const mk = (cls: string, label: string, html: string) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = html;
    return b;
  };
  const out = mk('zb zb-zoom', 'Zoom out', '&minus;');
  const inn = mk('zb zb-zoom', 'Zoom in', '+');
  const fit = mk('zb zb-fit', 'Show the whole map', '&#8982;');
  out.onclick = () => api.zoomOut(); inn.onclick = () => api.zoomIn(); fit.onclick = () => api.fitAll();

  const note = document.createElement('span');
  note.className = 'note';
  const k = Math.round(api.meta.papersPerCell / 1000);
  note.textContent = `1 cell ≈ ${k}k research papers (${api.meta.papersYear})`;

  const sep = (extra = '') => {
    const s = document.createElement('i');
    s.className = extra ? `sep ${extra}` : 'sep';
    s.setAttribute('aria-hidden', 'true');
    return s;
  };

  const mob = matchMedia('(max-width:640px)');
  const closers: Array<(refocus: boolean) => void> = [];
  function wirePopover(btn: HTMLButtonElement, menu: HTMLElement, wrapEl: HTMLElement, itemSel: string, onOpen?: () => void) {
    const items = () => Array.from(menu.querySelectorAll<HTMLButtonElement>(itemSel));
    const close = (refocus: boolean) => {
      if (menu.hidden) return;
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    };
    const open = () => {
      for (const c of closers) if (c !== close) c(false);
      onOpen?.();
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
      items()[0]?.focus();
    };
    closers.push(close);
    btn.addEventListener('keydown', e => {
      if (!mob.matches && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        e.preventDefault();
        if (menu.hidden) open();
      }
    });
    menu.addEventListener('keydown', e => {
      const c = items(); const i = c.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); c[(i + 1) % c.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); c[(i - 1 + c.length) % c.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); c[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); c[c.length - 1].focus(); }
      else if (e.key === 'Tab') close(false);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); close(true); } });
    document.addEventListener('pointerdown', e => { if (!wrapEl.contains(e.target as Node) && !menu.contains(e.target as Node)) close(false); });
    return { open, close };
  }

  /* ---------- Regions (desktop popover + mobile bottom sheet) ---------- */
  const wrap = document.createElement('div');
  wrap.className = 'rg-wrap';
  const rbtn = document.createElement('button');
  rbtn.type = 'button'; rbtn.className = 'rg-btn'; rbtn.id = 'rg-btn';
  rbtn.setAttribute('aria-haspopup', 'true'); rbtn.setAttribute('aria-expanded', 'false'); rbtn.setAttribute('aria-controls', 'rg-menu');
  rbtn.innerHTML = 'Regions <span class="car" aria-hidden="true">&#9662;</span>';
  const menu = document.createElement('div');
  menu.className = 'rg-menu glass'; menu.id = 'rg-menu'; menu.hidden = true;
  menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Fly to a region');
  const rgPop = wirePopover(rbtn, menu, wrap, '.rg-item');

  const mkRegionItem = (r: Region, role: string, onPick: () => void) => {
    const it = document.createElement('button');
    it.type = 'button';
    if (role) { it.setAttribute('role', role); it.tabIndex = -1; }
    it.className = 'rg-item';
    const dot = document.createElement('i'); dot.className = 'dot'; dot.style.background = r.color;
    const nm = document.createElement('span'); nm.textContent = r.name;
    it.append(dot, nm);
    it.onclick = onPick;
    return it;
  };

  for (const r of api.regions) {
    menu.appendChild(mkRegionItem(r, 'menuitem', () => { rgPop.close(false); api.flyToRegion(r.id); }));
  }
  wrap.append(rbtn, menu);

  let rgSheet: SheetHandle | null = null;
  function ensureRgSheet(): SheetHandle {
    if (rgSheet) return rgSheet;
    rgSheet = createSheet({ id: 'rg-sheet', label: 'Regions' });
    const h = document.createElement('h2');
    h.className = 'sheet-title';
    h.textContent = 'Regions';
    const list = document.createElement('div');
    list.className = 'sheet-list';
    for (const r of api.regions) {
      list.appendChild(mkRegionItem(r, '', () => { rgSheet!.close(false); api.flyToRegion(r.id); }));
    }
    rgSheet.body.append(h, list);
    return rgSheet;
  }

  rbtn.onclick = () => {
    if (mob.matches) {
      const sh = ensureRgSheet();
      if (sh.isOpen()) sh.close(true);
      else sh.open(rbtn);
    } else {
      if (menu.hidden) rgPop.open();
      else rgPop.close(true);
    }
  };

  /* ---------- Settings toggles (shared between desktop popover and mobile More sheet) ---------- */
  const toggleBtns = new Map<keyof MapSettings, HTMLButtonElement[]>();
  const syncToggles = () => {
    const cur = api.getSettings();
    for (const [key, btns] of toggleBtns) {
      for (const b of btns) b.setAttribute('aria-checked', String(cur[key]));
    }
  };
  const mkToggleItem = (key: keyof MapSettings, label: string, role: string, tabIndex?: number) => {
    const it = document.createElement('button');
    it.type = 'button';
    it.setAttribute('role', role);
    if (tabIndex !== undefined) it.tabIndex = tabIndex;
    it.className = 'st-item';
    it.setAttribute('aria-checked', String(api.getSettings()[key]));
    const nm = document.createElement('span'); nm.className = 'st-lbl'; nm.textContent = label;
    const sw = document.createElement('i'); sw.className = 'st-sw'; sw.setAttribute('aria-hidden', 'true');
    it.append(nm, sw);
    it.onclick = () => {
      const next = !api.getSettings()[key];
      api.setSetting(key, next);
      syncToggles();
    };
    const arr = toggleBtns.get(key) ?? [];
    arr.push(it);
    toggleBtns.set(key, arr);
    return it;
  };
  const mkResetBtn = (role: string, onDone: () => void, tabIndex?: number) => {
    const b = document.createElement('button');
    b.type = 'button';
    if (role) b.setAttribute('role', role);
    if (tabIndex !== undefined) b.tabIndex = tabIndex;
    b.className = 'st-item st-reset';
    b.textContent = 'Reset layout';
    b.onclick = () => {
      if (confirm('Reset all icon positions to their default spots?')) {
        api.resetLayout();
        onDone();
      }
    };
    return b;
  };

  const sWrap = document.createElement('div');
  sWrap.className = 'st-wrap';
  const sbtn = document.createElement('button');
  sbtn.type = 'button'; sbtn.className = 'st-btn zb'; sbtn.id = 'st-btn';
  sbtn.setAttribute('aria-label', 'Map settings'); sbtn.title = 'Map settings';
  sbtn.setAttribute('aria-haspopup', 'true'); sbtn.setAttribute('aria-expanded', 'false'); sbtn.setAttribute('aria-controls', 'st-menu');
  sbtn.innerHTML = '&#9881;';
  const smenu = document.createElement('div');
  smenu.className = 'st-menu glass'; smenu.id = 'st-menu'; smenu.hidden = true;
  smenu.setAttribute('role', 'menu'); smenu.setAttribute('aria-label', 'Map settings');
  const stPop = wirePopover(sbtn, smenu, sWrap, '.st-item', syncToggles);
  sbtn.onclick = () => (smenu.hidden ? stPop.open() : stPop.close(true));

  for (const [key, label] of TOGGLES) {
    smenu.appendChild(mkToggleItem(key, label, 'menuitemcheckbox', -1));
  }
  smenu.appendChild(mkResetBtn('menuitem', () => stPop.close(false), -1));
  sWrap.append(sbtn, smenu);

  const helpBtn = mk('zb help-btn', 'Keyboard shortcuts', '?');
  helpBtn.id = 'help-btn';
  helpBtn.onclick = () => {
    for (const c of closers) c(false);
    openShortcuts();
  };

  /* ---------- Mobile "More" button & bottom sheet (Map, Help, Share) ---------- */
  const moreBtn = mk('more-btn', 'More options', '<span aria-hidden="true">&#9776;</span><span class="more-lbl">More</span>');
  moreBtn.id = 'more-btn';
  moreBtn.setAttribute('aria-haspopup', 'dialog');
  moreBtn.setAttribute('aria-expanded', 'false');

  let moreSheet: SheetHandle | null = null;
  let moreShareSlot: HTMLDivElement | null = null;
  function ensureMoreSheet(): SheetHandle {
    if (moreSheet) return moreSheet;
    moreSheet = createSheet({ id: 'more-sheet', label: 'More' });

    const mapSec = document.createElement('section');
    mapSec.className = 'sheet-sec';
    const mapH = document.createElement('h3');
    mapH.className = 'sheet-h';
    mapH.textContent = 'Map';
    const mapList = document.createElement('div');
    mapList.className = 'sheet-list';
    for (const [key, label] of TOGGLES) {
      mapList.appendChild(mkToggleItem(key, label, 'switch'));
    }
    mapList.appendChild(mkResetBtn('', () => moreSheet!.close(false)));
    mapSec.append(mapH, mapList);

    const helpSec = document.createElement('section');
    helpSec.className = 'sheet-sec';
    const helpH = document.createElement('h3');
    helpH.className = 'sheet-h';
    helpH.textContent = 'Help';
    const noteP = document.createElement('p');
    noteP.className = 'sheet-note';
    noteP.textContent = 'Drag to pan, pinch to zoom, tap any topic to read it, and use Regions to jump around.';
    helpSec.append(helpH, noteP, buildShortcutsList());

    const shareSec = document.createElement('section');
    shareSec.className = 'sheet-sec';
    const shareH = document.createElement('h3');
    shareH.className = 'sheet-h';
    shareH.textContent = 'Share';
    moreShareSlot = document.createElement('div');
    shareSec.append(shareH, moreShareSlot);

    moreSheet.body.append(mapSec, helpSec, shareSec);
    return moreSheet;
  }

  moreBtn.onclick = () => {
    const sh = ensureMoreSheet();
    if (sh.isOpen()) {
      sh.close(true);
    } else {
      syncToggles();
      if (moreShareSlot) {
        moreShareSlot.replaceChildren(
          buildSharePanel(currentPageSharePayload(), { onAction: () => sh.close(false) }),
        );
      }
      sh.open(moreBtn);
    }
  };

  mob.addEventListener('change', () => {
    rgPop.close(false);
    stPop.close(false);
    rgSheet?.close(false);
    moreSheet?.close(false);
  });

  // Our controls go first; anything already in #bottom (e.g. the hot button) stays after them.
  const first = bar.firstChild;
  for (const el of [out, inn, fit, sep(), note, sep('sep-note'), wrap, sep(), sWrap, helpBtn, sep()]) {
    bar.insertBefore(el, first);
  }
  bar.appendChild(moreBtn);
  bar.classList.add('ready');
}

const w = window as any;
if (w.mapApi) build(w.mapApi);
window.addEventListener('map:ready', e => build((e as CustomEvent).detail ?? w.mapApi));
