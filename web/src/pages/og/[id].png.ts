/* Link-preview images (1200x630 PNG): one per topic, plus "home" and "timeline".
   Each shows ONE topic or page, never the whole map (see research/05-website-plan.md §9). */
import type { APIRoute } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import data from '../../data/map.json';
import timeline from '../../data/timeline.json';

const fontDir = join(process.cwd(), 'src/assets/fonts');
const fonts = [
  { name: 'Patrick Hand SC', data: readFileSync(join(fontDir, 'patrick-hand-sc-latin-400-normal.woff')), weight: 400 as const, style: 'normal' as const },
  { name: 'Patrick Hand', data: readFileSync(join(fontDir, 'patrick-hand-latin-400-normal.woff')), weight: 400 as const, style: 'normal' as const },
];

const INK = '#1d1d1b';
const YELLOW = '#FFD23F';

interface Card { title: string; line: string; region?: { name: string; color: string; dark: string } }

const pages: Record<string, Card> = {
  home: { title: 'Map of AI', line: 'A friendly, explorable map of artificial intelligence, in plain English.' },
  timeline: { title: 'The moments that changed AI', line: `${timeline.chapters.length} turning points, from the first artificial neuron to agents, and why each happened when it did.` },
};

export function getStaticPaths() {
  return [
    ...Object.keys(pages).map(id => ({ params: { id } })),
    ...data.topics.map(t => ({ params: { id: t.id } })),
  ];
}

// satori takes plain element objects; this keeps the layout code readable.
const h = (type: string, style: Record<string, unknown>, children?: unknown): any =>
  ({ type, props: { style: { display: 'flex', ...style }, children } });

function fit(title: string) {
  const n = title.length;
  return n <= 16 ? 112 : n <= 26 ? 92 : n <= 40 ? 74 : 60;
}

export const GET: APIRoute = async ({ params }) => {
  const id = params.id!;
  let card: Card | undefined = pages[id];
  if (!card) {
    const t = data.topics.find(x => x.id === id)!;
    const r = data.regions.find(x => x.id === t.region)!;
    card = { title: t.name, line: t.oneLiner, region: { name: r.name, color: r.color, dark: r.dark } };
  }
  const accent = card.region?.color ?? YELLOW;
  const grid = 'rgba(255,255,255,0.45)';

  const tree = h('div', {
    position: 'relative', width: 1200, height: 630, fontFamily: 'Patrick Hand',
    backgroundColor: '#b9e0f2',
    backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
    backgroundSize: '40px 40px, 40px 40px',
  }, h('div', {
    position: 'absolute', top: 56, left: 56, width: 1088, height: 518, boxSizing: 'border-box',
    flexDirection: 'column', justifyContent: 'space-between',
    padding: '36px 48px', borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.88)',
    color: INK, border: `4px solid ${accent}`,
  }, [
    h('div', { flexDirection: 'column', width: '100%' }, [
      card.region
        ? h('div', { alignSelf: 'flex-start', alignItems: 'center', padding: '8px 22px', borderRadius: 999, backgroundColor: card.region.color, color: card.region.dark, fontSize: 28 }, card.region.name)
        : h('div', { height: 44 }),
      h('div', { fontFamily: 'Patrick Hand SC', fontSize: fit(card.title), lineHeight: 1.05, marginTop: 20, width: '100%' }, card.title),
      h('div', { fontSize: 36, lineHeight: 1.3, marginTop: 20, opacity: 0.85, maxWidth: 980, overflow: 'hidden' }, card.line),
    ]),
    h('div', { alignItems: 'center', justifyContent: 'space-between' }, [
      h('div', { alignItems: 'center', padding: '10px 26px', borderRadius: 999, backgroundColor: YELLOW, fontFamily: 'Patrick Hand SC', fontSize: 34 }, 'Map of AI'),
      h('div', { fontSize: 26, opacity: 0.6 }, 'Explore the map'),
    ]),
  ]));

  const svg = await satori(tree, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
