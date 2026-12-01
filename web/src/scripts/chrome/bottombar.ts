/* Map-page bottom bar: zoom −/+/fit, scale note, Regions popover. Appends into #bottom (hot.ts adds its own button there). */
interface Region { id: string; name: string; color: string }
interface Api {
  regions: Region[]; meta: { papersPerCell: number; papersYear: number };
  flyToRegion(id: string): void; zoomIn(): void; zoomOut(): void; fitAll(): void;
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

  const wrap = document.createElement('div');
  wrap.className = 'rg-wrap';
  const rbtn = document.createElement('button');
  rbtn.type = 'button'; rbtn.className = 'rg-btn'; rbtn.id = 'rg-btn';
  rbtn.setAttribute('aria-haspopup', 'true'); rbtn.setAttribute('aria-expanded', 'false'); rbtn.setAttribute('aria-controls', 'rg-menu');
  rbtn.innerHTML = 'Regions <span class="car" aria-hidden="true">&#9662;</span>';
  const menu = document.createElement('div');
  menu.className = 'rg-menu glass'; menu.id = 'rg-menu'; menu.hidden = true;
  menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Fly to a region');
  for (const r of api.regions) {
    const it = document.createElement('button');
    it.type = 'button'; it.setAttribute('role', 'menuitem'); it.tabIndex = -1; it.className = 'rg-item';
    const dot = document.createElement('i'); dot.className = 'dot'; dot.style.background = r.color;
    const nm = document.createElement('span'); nm.textContent = r.name;
    it.append(dot, nm);
    it.onclick = () => { close(false); api.flyToRegion(r.id); };
    menu.appendChild(it);
  }
  wrap.append(rbtn, menu);

  const mob = matchMedia('(max-width:640px)');
  function syncMenuParent() {
    if (mob.matches) { if (menu.parentElement !== document.body) document.body.appendChild(menu); }
    else if (menu.parentElement !== wrap) wrap.appendChild(menu);
  }
  mob.addEventListener('change', syncMenuParent);

  const items = () => Array.from(menu.querySelectorAll<HTMLButtonElement>('.rg-item'));
  function open() {
    syncMenuParent();
    menu.hidden = false; rbtn.setAttribute('aria-expanded', 'true');
    const c = items(); (c[0])?.focus();
  }
  function close(refocus: boolean) {
    if (menu.hidden) return;
    menu.hidden = true; rbtn.setAttribute('aria-expanded', 'false');
    if (refocus) rbtn.focus();
  }
  rbtn.onclick = () => (menu.hidden ? open() : close(true));
  rbtn.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); if (menu.hidden) open(); } });
  menu.addEventListener('keydown', e => {
    const c = items(); const i = c.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); c[(i + 1) % c.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); c[(i - 1 + c.length) % c.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); c[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); c[c.length - 1].focus(); }
    else if (e.key === 'Tab') close(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); close(true); } });
  document.addEventListener('pointerdown', e => { if (!wrap.contains(e.target as Node) && !menu.contains(e.target as Node)) close(false); });

  // Our controls go first; anything already in #bottom (e.g. the hot button) stays after them.
  const first = bar.firstChild;
  for (const el of [out, inn, fit, sep(), note, sep(), wrap, sep()]) bar.insertBefore(el, first);
  bar.classList.add('ready');
}

const w = window as any;
if (w.mapApi) build(w.mapApi);
window.addEventListener('map:ready', e => build((e as CustomEvent).detail ?? w.mapApi));
