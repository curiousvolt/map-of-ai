/* Topic card rendering (owner: S7a). The map engine (map.ts, owner: Opus) calls fillCard() when a topic opens.
   Content fields come from research/data/content/*.json via build_map.py; every field is optional.
   Order: one-liner, What it is, In real life, How it works, Why it matters, Connected to, Key terms,
   Who works on this, Tools people use, Startups here, Go deeper, Born. Empty fields render nothing. */

export type CardTopic = {
  id: string; name: string; oneLiner: string;
  whatItIs?: string; inRealLife?: string; howItWorks?: string | string[]; whyItMatters?: string;
  born?: string | null; subTerms?: string[]; roles?: string[]; tools?: string[]; startups?: string[];
  sources?: string[]; connections: { to: string; relation: string }[];
};

export type CardMeta = {
  learned: boolean;
  regionDone: number;
  regionTotal: number;
  prev?: { id: string; name: string };
  next?: { id: string; name: string };
};

const esc = (x: string) => x.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const $ = (id: string) => document.getElementById(id)!;

/* Shown domain for a source link, e.g. https://www.example.com/a/b -> example.com */
export function domainOf(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
}
const safeUrl = (u: string) => /^https?:\/\//i.test(u);

const STYLE = `
#card .csec{margin:0 0 4px}
#card .csec p{margin:0;line-height:1.55}
#card ol.csteps{list-style:none;margin:6px 0 0;padding:0;counter-reset:s}
#card ol.csteps li{counter-increment:s;display:flex;gap:10px;align-items:flex-start;margin:0 0 8px;line-height:1.5}
#card ol.csteps li::before{content:counter(s);flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:var(--yellow);font:700 13px/24px var(--ui);text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.12)}
#card ul.csrc{list-style:none;margin:6px 0 0;padding:0}
#card ul.csrc li{margin:0 0 4px}
#card ul.csrc a{display:inline-flex;align-items:center;gap:6px;font:600 13px var(--ui);color:var(--ink);text-decoration:none;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.7)}
#card ul.csrc a:hover{background:#fff}
#card ul.cchips{list-style:none;margin:0;padding:0}
#card ul.cchips li{display:inline}
`;

let conn: { h: HTMLElement | null; box: HTMLElement } | null = null;

export function updateCardProgress(regionName: string, learned: boolean, regionDone: number, regionTotal: number) {
  $('creg').textContent = `${regionName} · ${regionDone} of ${regionTotal} learned`;
  const btn = document.getElementById('clearn');
  if (btn) {
    btn.setAttribute('aria-pressed', String(learned));
    btn.textContent = learned ? '✓ Learned' : '✓ Mark as learned';
  }
}

export function fillCard(
  t: CardTopic,
  regionName: string,
  nameOf: (id: string) => string | undefined,
  iconHtml: string,
  meta?: CardMeta,
) {
  if (!document.getElementById('card-style')) {
    const s = document.createElement('style'); s.id = 'card-style'; s.textContent = STYLE; document.head.appendChild(s);
  }
  $('cic').innerHTML = iconHtml;
  if (meta) updateCardProgress(regionName, meta.learned, meta.regionDone, meta.regionTotal);
  else $('creg').textContent = regionName;
  $('ct').textContent = t.name;
  $('cone').textContent = t.oneLiner;

  const prevBtn = document.getElementById('cprev') as HTMLButtonElement | null;
  if (prevBtn && meta?.prev) {
    prevBtn.dataset.go = meta.prev.id;
    prevBtn.title = meta.prev.name;
    prevBtn.setAttribute('aria-label', `Previous topic: ${meta.prev.name}`);
  }
  const nextBtn = document.getElementById('cnext') as HTMLButtonElement | null;
  if (nextBtn && meta?.next) {
    nextBtn.dataset.go = meta.next.id;
    nextBtn.title = meta.next.name;
    nextBtn.setAttribute('aria-label', `Next topic: ${meta.next.name}`);
  }

  const h = (title: string) => `<h3>${title}</h3>`;
  const sec = (title: string, body?: string | null) => (body ? `<div class="csec">${h(title)}<p>${esc(body)}</p></div>` : '');
  const steps = (title: string, body?: string | string[]) => {
    if (!body) return '';
    if (!Array.isArray(body)) return sec(title, body);
    const list = body.filter(Boolean);
    return list.length ? `<div class="csec">${h(title)}<ol class="csteps">${list.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol></div>` : '';
  };
  const chips = (title: string, list?: string[]) =>
    list?.length ? `<div class="csec">${h(title)}<ul class="cchips">${list.map(x => `<li><span class="chip">${esc(x)}</span></li>`).join('')}</ul></div>` : '';
  const srcs = (list?: string[]) => {
    const ok = (list ?? []).filter(s => s && safeUrl(s));
    return ok.length ? `<div class="csec">${h('Go deeper')}<ul class="csrc">${ok.map(s => `<li><a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(domainOf(s))} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul></div>` : '';
  };

  /* The "Connected to" block lives outside #cbody in the page markup; move it into the flow so it sits
     after "Why it matters". Its click handler (map.ts, on #crel) travels with the element. */
  if (!conn) { const r = $('crel'); conn = { h: r.previousElementSibling as HTMLElement | null, box: r }; }
  const stash = document.createDocumentFragment();
  if (conn.h) stash.appendChild(conn.h);
  stash.appendChild(conn.box);

  conn.box.innerHTML = t.connections
    .filter(c => nameOf(c.to))
    .map(c => `<button class="chip" data-go="${esc(c.to)}">${esc(c.relation)} · ${esc(nameOf(c.to)!)}</button>`)
    .join('');
  const hasConn = conn.box.childElementCount > 0;

  $('cbody').innerHTML =
    sec('What it is', t.whatItIs) + sec('In real life', t.inRealLife) + steps('How it works', t.howItWorks) +
    sec('Why it matters', t.whyItMatters) +
    '<div class="csec" id="cslot"></div>' +
    chips('Key terms', t.subTerms?.slice(0, 10)) + chips('Who works on this', t.roles) +
    chips('Tools people use', t.tools) + chips('Startups here', t.startups) +
    srcs(t.sources) + sec('Born', t.born);
  const slot = $('cslot');
  if (hasConn) { if (conn.h) slot.appendChild(conn.h); slot.appendChild(conn.box); }
  else slot.remove();

  ($('cmore') as HTMLAnchorElement).href = `/topic/${t.id}`;
}
