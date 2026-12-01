/* Topic card rendering (owner: S7a). The map engine (map.ts, owner: Opus) calls fillCard() when a topic opens.
   Content fields come from research/data/content/*.json via build_map.py; every field is optional. */

export type CardTopic = {
  id: string; name: string; oneLiner: string;
  whatItIs?: string; inRealLife?: string; howItWorks?: string | string[]; whyItMatters?: string;
  born?: string | null; subTerms?: string[]; roles?: string[]; tools?: string[]; startups?: string[];
  sources?: string[]; connections: { to: string; relation: string }[];
};

const esc = (x: string) => x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const $ = (id: string) => document.getElementById(id)!;

export function fillCard(t: CardTopic, regionName: string, nameOf: (id: string) => string | undefined, iconHtml: string) {
  $('cic').innerHTML = iconHtml;
  $('creg').textContent = regionName;
  $('ct').textContent = t.name;
  $('cone').textContent = t.oneLiner;
  const sec = (title: string, body?: string) => (body ? `<h3>${title}</h3><p>${esc(body)}</p>` : '');
  const steps = (title: string, body?: string | string[]) =>
    !body ? '' : Array.isArray(body) ? `<h3>${title}</h3><ol>${body.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : sec(title, body);
  const chips = (title: string, list?: string[]) =>
    list?.length ? `<h3>${title}</h3>${list.map(x => `<span class="chip">${esc(x)}</span>`).join('')}` : '';
  $('cbody').innerHTML =
    sec('What it is', t.whatItIs) + sec('In real life', t.inRealLife) + steps('How it works', t.howItWorks) +
    sec('Why it matters', t.whyItMatters) + sec('Born', t.born ?? undefined) +
    chips('Key terms', t.subTerms?.slice(0, 10)) + chips('Who works on this', t.roles) +
    chips('Tools people use', t.tools) + chips('Startups here', t.startups);
  $('crel').innerHTML = t.connections
    .filter(c => nameOf(c.to))
    .map(c => `<button class="chip" data-go="${c.to}">${esc(c.relation)} · ${esc(nameOf(c.to)!)}</button>`)
    .join('');
  ($('cmore') as HTMLAnchorElement).href = `/topic/${t.id}`;
}
