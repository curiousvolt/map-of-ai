"""Build the site's map data (web/src/data/map.json) from the research files.

Inputs (research/data/):
  topics.draft.json   regions + topics + connections (topic atlas)
  region_counts.json  2025 research papers per region (OpenAlex)
  jobs.draft.json, startups.draft.json, builders.draft.json  (optional: merged into topic cards when present)

Rules:
  * Region area = whole grid cells. cells = max(papers / PAPERS_PER_CELL, ceil(topics / TOPICS_PER_CELL)), at least 1,
    so size follows research papers but every region can hold its icons.
  * Regions are packed into the grid with a skyline packer in "story" order (foundations → research → shaping →
    engineering → agents → perception → reasoning → robotics → safety → infrastructure → applied), so neighbours make sense.
  * Topics are laid out on an even sub-grid inside their region, below the region's painted name.
Run: python -I research/scripts/build_map.py
"""
import json, math, os, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
D = ROOT / 'research' / 'data'
OUT = ROOT / 'web' / 'src' / 'data' / 'map.json'
PAPERS_PER_CELL = 8000
TOPICS_PER_CELL = 3

atlas = json.loads((D / 'topics.draft.json').read_text(encoding='utf-8'))
counts = json.loads((D / 'region_counts.json').read_text(encoding='utf-8'))['counts']
load = lambda n: json.loads((D / n).read_text(encoding='utf-8')) if (D / n).exists() else None
jobs, startups, builders = load('jobs.draft.json'), load('startups.draft.json'), load('builders.draft.json')

ORDER = ['foundations', 'classical', 'architectures', 'pretraining', 'shaping', 'engineering', 'agents', 'perception',
         'generation', 'reasoning', 'robotics', 'safety', 'infrastructure', 'applied']
PALETTE = {  # tile colour, darker shade for its painted name
    'foundations': ('#E6E0F5', '#5B4B8A'), 'classical': ('#EADFCF', '#7A5C35'), 'architectures': ('#D7E8F7', '#2F5F8A'),
    'pretraining': ('#FFE7A0', '#9A7410'), 'shaping': ('#FFD9B8', '#A35A1E'), 'engineering': ('#D3EFD9', '#2F7A47'),
    'agents': ('#FFC9C2', '#A33B2E'), 'perception': ('#C7ECE4', '#2F7A69'), 'generation': ('#F8C8DC', '#A3416B'),
    'reasoning': ('#DCD6F7', '#4C3F99'), 'robotics': ('#F5E1A8', '#866513'), 'safety': ('#E2E8C9', '#5B6B22'),
    'infrastructure': ('#CED7E0', '#4E5D6C'), 'applied': ('#CFE6F2', '#2B6A8C'),
}
regions = {r['id']: r for r in atlas['regions']}
topics_by_region = {}
for t in atlas['topics']:
    topics_by_region.setdefault(t['region'], []).append(t)

# ---- region sizes and shapes ----
shapes = {}
for rid in ORDER:
    n = len(topics_by_region.get(rid, []))
    cells = max(1, round(counts.get(rid, 0) / PAPERS_PER_CELL), math.ceil(n / TOPICS_PER_CELL))
    cols = max(1, round(math.sqrt(cells)))
    rows = math.ceil(cells / cols)
    shapes[rid] = (cols, rows, cells)
total = sum(c * r for c, r, _ in shapes.values())
G = math.ceil(math.sqrt(total) * 1.15)

# ---- skyline packing: each region goes where the skyline is lowest, in story order ----
sky = [0] * G
place = {}
for rid in ORDER:
    cols, rows, _ = shapes[rid]
    cols = min(cols, G)
    best = None
    for x in range(0, G - cols + 1):
        y = max(sky[x:x + cols])
        if best is None or y < best[1]:
            best = (x, y)
    x, y = best
    for i in range(x, x + cols):
        sky[i] = y + rows
    place[rid] = (x, y, cols, rows)

# ---- optional enrichments, matched by loose topic name ----
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
topic_ids = {norm(t['name']): t['id'] for t in atlas['topics']}
for t in atlas['topics']:
    for st in t.get('subTerms', []):
        topic_ids.setdefault(norm(st), t['id'])
def match(name):
    k = norm(name)
    if k in topic_ids: return topic_ids[k]
    for key, tid in topic_ids.items():
        if len(k) > 3 and (k in key or key in k): return tid
    return None
roles_for, startups_for, tools_for = {}, {}, {}
if jobs:
    role_name = {r['id']: r['name'] for r in jobs.get('roles', [])}
    known = {t['id'] for t in atlas['topics']}
    for tid, rids in (jobs.get('topicToRoles') or {}).items():   # topic id -> role ids (exact)
        if tid in known: roles_for.setdefault(tid, []).extend(role_name.get(r, r) for r in rids)
    for r in jobs.get('roles', []):
        for m in r.get('mapTopics', []):
            tid = m if m in known else match(m)
            if tid: roles_for.setdefault(tid, []).append(r['name'])
if startups:
    for sgm in startups.get('segments', []):
        for m in sgm.get('mapTopics', []):
            tid = match(m)
            if tid: startups_for.setdefault(tid, []).extend(e['name'] for e in sgm.get('examples', [])[:4])
if builders:
    for layer in builders.get('layers', []):
        for m in layer.get('mapTopics', []):
            tid = match(m)
            if tid: tools_for.setdefault(tid, []).extend(tl['name'] for tl in layer.get('tools', [])[:5])

# ---- placeholder icon by keyword (replaced by Figma art in public/icons/<id>.svg) ----
def icon_for(t):
    s = (t['name'] + ' ' + t.get('iconIdea', '')).lower()
    for key, words in [('gpu', ['gpu', 'chip', 'tpu', 'accelerator', 'hardware']), ('srv', ['server', 'data cent', 'cloud', 'serving', 'cluster']),
                       ('eye', ['vision', 'image', 'camera', 'eye', 'detect']), ('bot', ['robot', 'agent', 'embodied']),
                       ('art', ['generat', 'diffusion', 'video', 'picture', 'art']), ('chat', ['language', 'llm', 'chat', 'text', 'prompt', 'token'])]:
        if any(w in s for w in words): return key
    return 'dot'

# ---- card content written by the content agents: research/data/content/<anything>.json ----
# Format: {"<topic-id>": {"whatItIs": "...", "inRealLife": "...", "howItWorks": ["step", ...], "whyItMatters": "...",
#                        "sources": ["url", ...]}}   Unknown topic ids are reported and skipped.
content = {}
CD = D / 'content'
if CD.exists():
    known_ids = {t['id'] for t in atlas['topics']}
    for f in sorted(CD.glob('*.json')):
        for tid, fields in json.loads(f.read_text(encoding='utf-8')).items():
            if tid in known_ids: content[tid] = fields
            else: print(f'  ! {f.name}: unknown topic id {tid!r} skipped')
# reviewer corrections (Claude review of Gemini-written cards) override field by field
RD = ROOT / 'research' / 'qa' / 'content-review'
if RD.exists():
    for f in sorted(RD.glob('*.json')):
        for tid, fields in json.loads(f.read_text(encoding='utf-8')).items():
            if tid in content: content[tid] = {**content[tid], **fields}

out_regions, out_topics = [], []
for rid in ORDER:
    r = regions[rid]; x, y, cols, rows = place[rid]; col, dark = PALETTE[rid]
    out_regions.append({'id': rid, 'name': r['name'], 'stage': r.get('stage'), 'description': r.get('description', ''),
                        'color': col, 'dark': dark, 'papers': counts.get(rid, 0), 'col': x, 'row': y, 'cols': cols, 'rows': rows})
    ts = topics_by_region.get(rid, [])
    n = len(ts)
    if not n: continue
    aspect = cols / rows
    tc = max(1, math.ceil(math.sqrt(n * aspect)))
    tr = math.ceil(n / tc)
    for i, t in enumerate(ts):
        cx, cy = i % tc, i // tc
        u = (cx + 0.5) / tc
        v = 0.22 + 0.72 * (cy + 0.5) / tr if rows > 1 or cols > 1 else 0.6
        out_topics.append({
            'id': t['id'], 'name': t['name'], 'region': rid, 'icon': icon_for(t), 'u': round(u, 3), 'v': round(v, 3),
            'oneLiner': t['oneLiner'], 'subTerms': t.get('subTerms', []), 'connections': t.get('connections', []),
            'born': str(t['yearBorn']) if t.get('yearBorn') else None, 'hot': t.get('hot', False), 'sources': t.get('sources', []),
            'roles': sorted(set(roles_for.get(t['id'], [])))[:6],
            'startups': list(dict.fromkeys(startups_for.get(t['id'], [])))[:6],
            'tools': list(dict.fromkeys(tools_for.get(t['id'], [])))[:6],
        })
        if (ROOT / 'web' / 'public' / 'icons' / f"{t['id']}.svg").exists():
            out_topics[-1]['iconFile'] = f"/icons/{t['id']}.svg"   # final Figma artwork replaces the placeholder
        c = content.get(t['id'], {})
        for k in ('whatItIs', 'inRealLife', 'howItWorks', 'whyItMatters'):
            if c.get(k): out_topics[-1][k] = c[k]
        if c.get('sources'): out_topics[-1]['sources'] = list(dict.fromkeys(c['sources'] + out_topics[-1]['sources']))[:5]

OUT.write_text(json.dumps({'meta': {'papersPerCell': PAPERS_PER_CELL, 'papersYear': 2025, 'topicsPerCell': TOPICS_PER_CELL,
                                    'papersSource': 'OpenAlex 2025, title+abstract keywords (research/data/region_counts.json)'},
                           'regions': out_regions, 'topics': out_topics}, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'{len(out_regions)} regions, {len(out_topics)} topics, grid {G} wide, {total} cells -> {OUT}')
for r in out_regions: print(f"  {r['id']:15} {r['cols']}x{r['rows']} at ({r['col']},{r['row']})  papers={r['papers']}")
print('enriched: roles', len(roles_for), 'startups', len(startups_for), 'tools', len(tools_for), 'content', len(content))
