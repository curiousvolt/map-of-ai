/* Map-page bottom bar: zoom −/+/fit, scale note, Regions & Map settings popovers. Appends into #bottom (hot.ts adds its own button there). */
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
  const out = mk('zb', 'Zoom out', '&minus;');
  const inn = mk('zb', 'Zoom in', '+');
  const fit = mk('zb', 'Show the whole map', '&#8982;');
  out.onclick = () => api.zoomOut(); inn.onclick = () => api.zoomIn(); fit.onclick = () => api.fitAll();

  const note = document.createElement('span');
  note.className = 'note';
  const k = Math.round(api.meta.papersPerCell / 1000);
  note.textContent = `1 cell ≈ ${k}k research papers (${api.meta.papersYear})`;

  const sep = () => { const s = document.createElement('i'); s.className = 'sep'; s.setAttribute('aria-hidden', 'true'); return s; };

  const mob = matchMedia('(max-width:640px)');
  const closers: Array<(refocus: boolean) => void> = [];
  function wirePopover(btn: HTMLButtonElement, menu: HTMLElement, wrapEl: HTMLElement, itemSel: string) {
    const syncParent = () => {
      if (mob.matches) { if (menu.parentElement !== document.body) document.body.appendChild(menu); }
      else if (menu.parentElement !== wrapEl) wrapEl.appendChild(menu);
    };
    mob.addEventListener('change', syncParent);
    const items = () => Array.from(menu.querySelectorAll<HTMLButtonElement>(itemSel));
    const close = (refocus: boolean) => {
      if (menu.hidden) return;
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    };
    const open = () => {
      for (const c of closers) if (c !== close) c(false);
      syncParent();
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
      items()[0]?.focus();
    };
    closers.push(close);
    btn.onclick = () => (menu.hidden ? open() : close(true));
    btn.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); if (menu.hidden) open(); } });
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
    return close;
  }

  const wrap = document.createElement('div');
  wrap.className = 'rg-wrap';
  const rbtn = document.createElement('button');
  rbtn.type = 'button'; rbtn.className = 'rg-btn'; rbtn.id = 'rg-btn';
  rbtn.setAttribute('aria-haspopup', 'true'); rbtn.setAttribute('aria-expanded', 'false'); rbtn.setAttribute('aria-controls', 'rg-menu');
  rbtn.innerHTML = 'Regions <span class="car" aria-hidden="true">&#9662;</span>';
  const menu = document.createElement('div');
  menu.className = 'rg-menu glass'; menu.id = 'rg-menu'; menu.hidden = true;
  menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Fly to a region');
  const closeRg = wirePopover(rbtn, menu, wrap, '.rg-item');
  for (const r of api.regions) {
    const it = document.createElement('button');
    it.type = 'button'; it.setAttribute('role', 'menuitem'); it.tabIndex = -1; it.className = 'rg-item';
    const dot = document.createElement('i'); dot.className = 'dot'; dot.style.background = r.color;
    const nm = document.createElement('span'); nm.textContent = r.name;
    it.append(dot, nm);
    it.onclick = () => { closeRg(false); api.flyToRegion(r.id); };
    menu.appendChild(it);
  }
  wrap.append(rbtn, menu);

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
  const closeSt = wirePopover(sbtn, smenu, sWrap, '.st-item');

  const cur = api.getSettings();
  const toggles: Array<[keyof MapSettings, string]> = [
    ['showTopicNames', 'Show topic names'],
    ['showSectionNames', 'Show section names'],
    ['rearrangeIcons', 'Rearrange icons'],
    ['spreadFocus', 'Spread connected topics when focused'],
    ['reduceMotion', 'Reduce motion'],
  ];
  for (const [key, label] of toggles) {
    const it = document.createElement('button');
    it.type = 'button'; it.setAttribute('role', 'menuitemcheckbox'); it.tabIndex = -1; it.className = 'st-item';
    it.setAttribute('aria-checked', String(cur[key]));
    const nm = document.createElement('span'); nm.className = 'st-lbl'; nm.textContent = label;
    const sw = document.createElement('i'); sw.className = 'st-sw'; sw.setAttribute('aria-hidden', 'true');
    it.append(nm, sw);
    it.onclick = () => {
      const next = it.getAttribute('aria-checked') !== 'true';
      it.setAttribute('aria-checked', String(next));
      api.setSetting(key, next);
    };
    smenu.appendChild(it);
  }
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button'; resetBtn.setAttribute('role', 'menuitem'); resetBtn.tabIndex = -1;
  resetBtn.className = 'st-item st-reset';
  resetBtn.textContent = 'Reset layout';
  resetBtn.onclick = () => {
    if (confirm('Reset all icon positions to their default spots?')) {
      api.resetLayout();
      closeSt(false);
    }
  };
  smenu.appendChild(resetBtn);
  sWrap.append(sbtn, smenu);

  // Our controls go first; anything already in #bottom (e.g. the hot button) stays after them.
  const first = bar.firstChild;
  for (const el of [out, inn, fit, sep(), note, sep(), wrap, sep(), sWrap, sep()]) bar.insertBefore(el, first);
  bar.classList.add('ready');
}

const w = window as any;
if (w.mapApi) build(w.mapApi);
window.addEventListener('map:ready', e => build((e as CustomEvent).detail ?? w.mapApi));
