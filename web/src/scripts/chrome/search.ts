/* Site-wide topic search (top bar). Same on every page. */
import map from '../../data/map.json';
import { getRecent } from './recent';
import { u } from '../base';

interface Topic { id: string; name: string; region: string; subTerms?: string[] }
const regionName = new Map<string, string>((map.regions as { id: string; name: string }[]).map(r => [r.id, r.name]));
const topics = (map.topics as Topic[]).map(t => ({
  id: t.id, name: t.name, region: regionName.get(t.region) ?? t.region,
  n: t.name.toLowerCase(), subs: (t.subTerms ?? []).map(s => s.toLowerCase()),
}));
type Item = typeof topics[number];
const topicById = new Map<string, Item>(topics.map(t => [t.id, t]));

function find(q: string): Item[] {
  q = q.trim().toLowerCase();
  if (!q) return [];
  const scored: { t: Item; s: number }[] = [];
  for (const t of topics) {
    let s = 0;
    if (t.n === q) s = 100;
    else if (t.n.startsWith(q)) s = 80;
    else if (t.n.split(/[\s\-/]+/).some(w => w.startsWith(q))) s = 65;
    else if (t.n.includes(q)) s = 50;
    else if (t.subs.some(x => x.startsWith(q))) s = 40;
    else if (t.subs.some(x => x.includes(q))) s = 30;
    if (s) scored.push({ t, s });
  }
  return scored.sort((a, b) => b.s - a.s || a.t.n.localeCompare(b.t.n)).slice(0, 8).map(x => x.t);
}

function init() {
  const root = document.getElementById('search');
  const input = document.getElementById('q') as HTMLInputElement | null;
  const list = document.getElementById('q-results') as HTMLUListElement | null;
  const toggle = document.getElementById('s-toggle') as HTMLButtonElement | null;
  const bar = document.getElementById('topbar');
  if (!root || !input || !list || !toggle || !bar) return;

  let results: Item[] = [];
  let optionEls: HTMLLIElement[] = [];
  let active = -1;

  const isOpen = () => !list.hidden;
  function close() {
    list!.hidden = true; input!.setAttribute('aria-expanded', 'false');
    input!.removeAttribute('aria-activedescendant'); active = -1;
  }
  function setActive(i: number) {
    if (active >= 0 && optionEls[active]) optionEls[active].setAttribute('aria-selected', 'false');
    active = i;
    if (i >= 0 && optionEls[i]) {
      optionEls[i].setAttribute('aria-selected', 'true');
      input!.setAttribute('aria-activedescendant', optionEls[i].id);
      optionEls[i].scrollIntoView({ block: 'nearest' });
    } else input!.removeAttribute('aria-activedescendant');
  }
  function render() {
    const q = input!.value.trim();
    list!.textContent = '';
    optionEls = [];
    active = -1;

    if (!q) {
      results = getRecent().map(id => topicById.get(id)).filter((x): x is Item => !!x);
      if (!results.length) { close(); return; }
      const head = document.createElement('li');
      head.className = 'r-head';
      head.setAttribute('role', 'presentation');
      head.textContent = 'Recently viewed';
      list!.appendChild(head);
    } else {
      results = find(q);
      if (!results.length) {
        const li = document.createElement('li');
        li.className = 'none'; li.setAttribute('role', 'presentation'); li.textContent = 'No topics match';
        list!.appendChild(li);
      }
    }

    results.forEach((t, i) => {
      const li = document.createElement('li');
      li.id = `q-opt-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      const a = document.createElement('span'); a.className = 'rn'; a.textContent = t.name;
      const b = document.createElement('small'); b.textContent = t.region;
      li.append(a, b);
      li.addEventListener('mousedown', e => e.preventDefault());
      li.addEventListener('click', () => choose(i));
      li.addEventListener('mousemove', () => { if (active !== i) setActive(i); });
      optionEls.push(li);
      list!.appendChild(li);
    });
    list!.hidden = false; input!.setAttribute('aria-expanded', 'true');
    if (q && results.length) setActive(0);
  }
  function choose(i: number) {
    const t = results[i]; if (!t) return;
    close(); input!.value = ''; input!.blur(); collapse();
    const api = (window as any).mapApi;
    if (api && location.pathname === u('/')) api.openTopic(t.id);
    else location.href = u(`/topic/${t.id}`);
  }
  function expand() {
    bar!.classList.add('searching'); toggle!.setAttribute('aria-expanded', 'true');
    input!.focus();
  }
  function collapse() { bar!.classList.remove('searching'); toggle!.setAttribute('aria-expanded', 'false'); }

  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!isOpen()) render(); else if (results.length) setActive((active + 1) % results.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (isOpen() && results.length) setActive(active <= 0 ? results.length - 1 : active - 1); }
    else if (e.key === 'Enter') { if (isOpen() && active >= 0) { e.preventDefault(); choose(active); } }
    else if (e.key === 'Escape') {
      if (isOpen()) { e.preventDefault(); close(); }
      else { input.value = ''; input.blur(); collapse(); }
    }
  });
  input.addEventListener('blur', () => {
    setTimeout(() => { if (document.activeElement !== input) { close(); if (!input.value) collapse(); } }, 120);
  });
  toggle.addEventListener('click', () => { if (bar.classList.contains('searching')) input.focus(); else expand(); });
  document.addEventListener('pointerdown', e => { if (!root.contains(e.target as Node)) close(); });
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target as HTMLElement | null;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault(); expand(); input.select();
  });
}
init();
