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
TOPICS_PER_CELL = 2   # at most 2 topics per cell so small regions stay airy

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

# ---- region sizes ----
shapes = {}
for rid in ORDER:
    n = len(topics_by_region.get(rid, []))
    cells = max(1, round(counts.get(rid, 0) / PAPERS_PER_CELL), math.ceil(n / TOPICS_PER_CELL))
    shapes[rid] = cells

def shape_options(cells):
    """Rectangles that hold `cells` cells: near-square first, little waste, aspect at most ~2.2."""
    opts = set()
    for c in range(1, cells + 1):
        r = math.ceil(cells / c)
        if max(c, r) / min(c, r) <= 2.2 and c * r - cells <= max(1, round(cells * 0.25)):
            opts.add((c, r))
    return sorted(opts, key=lambda o: (o[0] * o[1], abs(o[0] - o[1])))[:4]

# ---- interlocking packer: every region snaps edge-to-edge onto the ones already placed ----
# Each new region goes where it shares the most edge with the cluster (bonus for touching its story neighbour),
# while growing the overall footprint as little as possible. The result is a staggered, zigzag mosaic, never a gap.
occ, place = {}, {}
for idx, rid in enumerate(ORDER):
    opts = shape_options(shapes[rid])
    if not occ:
        c, r = opts[0]; best = (0, 0, c, r)
    else:
        xs = [p[0] for p in occ]; ys = [p[1] for p in occ]
        x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
        area0 = (x1 - x0 + 1) * (y1 - y0 + 1)
        prev = ORDER[idx - 1]
        best, best_score = None, None
        for c, r in opts:
            for x in range(x0 - c, x1 + 2):
                for y in range(y0 - r, y1 + 2):
                    cells = [(x + i, y + j) for i in range(c) for j in range(r)]
                    if any(cl in occ for cl in cells): continue
                    own = set(cells); contact = 0; touch_prev = 0
                    for (cx, cy) in cells:
                        for nb in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                            if nb in occ and nb not in own:
                                contact += 1; touch_prev += occ[nb] == prev
                    if contact == 0: continue
                    pockets = 0                                   # empty cells this placement would wall in on 3+ sides
                    seen = set()
                    for (cx, cy) in cells:
                        for e in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                            if e in occ or e in own or e in seen: continue
                            seen.add(e)
                            walls = sum((nb in occ or nb in own) for nb in ((e[0] + 1, e[1]), (e[0] - 1, e[1]), (e[0], e[1] + 1), (e[0], e[1] - 1)))
                            pockets += walls >= 3
                    nx0, nx1, ny0, ny1 = min(x0, x), max(x1, x + c - 1), min(y0, y), max(y1, y + r - 1)
                    growth = (nx1 - nx0 + 1) * (ny1 - ny0 + 1) - area0
                    balance = abs((nx1 - nx0) - (ny1 - ny0))          # keep the overall footprint roughly square
                    score = 3 * contact + (6 if touch_prev else 0) - 0.5 * growth - 6.0 * balance - 8 * pockets
                    if best_score is None or score > best_score: best, best_score = (x, y, c, r), score
    x, y, c, r = best
    for i in range(c):
        for j in range(r): occ[(x + i, y + j)] = rid
    place[rid] = best
mx, my = min(p[0] for p in place.values()), min(p[1] for p in place.values())
place = {k: (x - mx, y - my, c, r) for k, (x, y, c, r) in place.items()}
total = len(occ)

# ---- topic scatter: seeded Poisson-disk random scatter inside each region, never a grid ----
import random
def scatter(ts, cols, rows, rid):
    """Seeded Poisson-disk style random scatter with a small relaxation pass.
    Reserves the painted section name band + >=0.5 cell margin, and keeps 1-cell tiles above their bottom label."""
    n = len(ts); W, H = float(cols), float(rows)
    rng = random.Random(rid)
    m = 0.24                                   # margin from the tile edge, in cells
    # Match map.ts (#gtitles) heading geometry so icons + labels never touch the painted name
    cell_px, gut_px = 170.0, 14.0
    rw = cols * cell_px + (cols - 1) * gut_px
    rh = rows * cell_px + (rows - 1) * gut_px
    pad_px = max(14.0, rw * 0.07)
    fs_px = 56.0 * math.sqrt((cols * rows) / 16.0)
    title_cells = (pad_px + fs_px * 1.05) / (rh / rows)
    small = cols * rows < 2
    if small:
        y_min, y_max = m, max(m + 0.06, H - title_cells - 0.5)   # 1-cell tile: name at bottom, >=0.5 cell margin
    else:
        y_min = min(H - m - 0.06, title_cells + 0.5)             # top band + >=0.5 cell clear margin
        y_max = H - m
    x_min, x_max = m, max(m + 0.06, W - m)
    usable_W = max(0.25, x_max - x_min)
    usable_H = max(0.20, y_max - y_min)

    pts = []
    d_min = math.sqrt(usable_W * usable_H / max(1, n)) * 0.95
    for _ in range(n):
        placed = False
        cur_d = d_min
        while cur_d > 0.02 and not placed:
            for _ in range(60):
                cx = rng.uniform(x_min, x_max)
                cy = rng.uniform(y_min, y_max)
                if all(math.hypot(cx - px, cy - py) >= cur_d for px, py in pts):
                    pts.append([cx, cy])
                    placed = True
                    break
            if not placed:
                cur_d *= 0.88
        if not placed:
            best_p, best_d = None, -1.0
            for _ in range(60):
                cx = rng.uniform(x_min, x_max)
                cy = rng.uniform(y_min, y_max)
                nd = min((math.hypot(cx - px, cy - py) for px, py in pts), default=1e9)
                if nd > best_d:
                    best_d = nd
                    best_p = [cx, cy]
            pts.append(best_p)

    # Small relaxation pass to even out spacing while staying strictly outside the heading band
    target_d = d_min * 1.05
    for _ in range(50):
        f = [[0.0, 0.0] for _ in range(n)]
        for i in range(n):
            for j in range(i + 1, n):
                dx, dy = pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]
                d = math.hypot(dx, dy) or 1e-6
                if d < target_d:
                    k = (target_d - d) / d * 0.18
                    f[i][0] += dx * k; f[i][1] += dy * k
                    f[j][0] -= dx * k; f[j][1] -= dy * k
        for i in range(n):
            pts[i][0] = min(max(pts[i][0] + f[i][0], x_min), x_max)
            pts[i][1] = min(max(pts[i][1] + f[i][1], y_min), y_max)
    return [(p[0] / W, p[1] / H) for p in pts]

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

# hand-checked overrides (research/data/topic-extras.json) win over the fuzzy segment matching above
extras = load('topic-extras.json') or {}
for tid, fields in extras.items():
    if tid.startswith('_'): continue
    if 'tools' in fields: tools_for[tid] = list(fields['tools'])
    if 'startups' in fields: startups_for[tid] = list(fields['startups'])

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
    spots = scatter(ts, cols, rows, rid)
    for i, t in enumerate(ts):
        u, v = spots[i]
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
print(f'{len(out_regions)} regions, {len(out_topics)} topics, {total} cells -> {OUT}')
for r in out_regions: print(f"  {r['id']:15} {r['cols']}x{r['rows']} at ({r['col']},{r['row']})  papers={r['papers']}")
print('enriched: roles', len(roles_for), 'startups', len(startups_for), 'tools', len(tools_for), 'content', len(content))
