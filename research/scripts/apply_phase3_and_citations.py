"""Idempotent patcher for Phase 1-3 updates on files that require local regeneration.

Run from the repository root:
    python research/scripts/apply_phase3_and_citations.py

What this script updates:
1. Appends the 6 new Phase 3 topics to research/data/topics.draft.json (if not present)
   and adds their Figma briefs to research/data/icon-briefs.json.
2. Appends primary sources alongside existing Wikipedia links in research/data/content/*.json
   (keeping Wikipedia links intact) and adds current references to large-language-model.
3. Updates web/src/pages/timeline.astro to render multi-source arrays (c.sources) and
   reflect 31 turning points.
4. Removes the stale PLACEHOLDER comment from web/src/scripts/chrome/share.ts.
5. Runs research/scripts/build_map.py to regenerate web/src/data/map.json.
"""
from __future__ import annotations
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

NEW_TOPICS = [
    {
        "id": "recommender-systems",
        "name": "Recommender Systems & Ranking",
        "region": "applied",
        "oneLiner": "Ranking which video, song, product or post to show each person next from millions of options.",
        "subTerms": [
            "collaborative filtering",
            "two-tower models",
            "neural ranking",
            "candidate retrieval",
            "personalisation",
            "click-through prediction",
            "generative recommendation",
        ],
        "connections": [
            {"to": "embeddings", "relation": "matches users and items with"},
            {"to": "classic-ml", "relation": "grew out of"},
            {"to": "vector-database", "relation": "retrieves candidates from"},
        ],
        "yearBorn": 1994,
        "iconIdea": "a cream feed card with ranked coloured bars and an orange star beside the top pick",
        "hot": False,
        "sources": [
            "https://dl.acm.org/doi/10.1145/2959100.2959190",
            "https://arxiv.org/abs/2402.17152",
        ],
    },
    {
        "id": "edge-ai",
        "name": "Edge AI & On-Device Models",
        "region": "engineering",
        "oneLiner": "Running compressed AI models directly on phones, cars and microcontrollers without cloud round-trips.",
        "subTerms": [
            "TinyML",
            "on-device inference",
            "NPU",
            "small language models",
            "model compression",
            "pruning",
            "ExecuTorch",
        ],
        "connections": [
            {"to": "local-ai", "relation": "shares runtimes with"},
            {"to": "inference", "relation": "optimises for devices"},
            {"to": "privacy", "relation": "strengthens by keeping data local"},
        ],
        "yearBorn": 2017,
        "iconIdea": "a smartphone displaying a glowing microchip with green wireless waves on both sides",
        "hot": True,
        "sources": [
            "https://arxiv.org/abs/2103.13630",
            "https://github.com/pytorch/executorch",
        ],
    },
    {
        "id": "data-curation",
        "name": "Data Curation & Filtering",
        "region": "pretraining",
        "oneLiner": "Cleaning, deduplicating and filtering raw web data so models learn from high-quality tokens.",
        "subTerms": [
            "deduplication",
            "quality filtering",
            "data contamination",
            "PII scrubbing",
            "data mixing",
            "FineWeb",
            "Dolma",
        ],
        "connections": [
            {"to": "training-data", "relation": "cleans and filters"},
            {"to": "pretraining", "relation": "determines quality of"},
            {"to": "benchmarks", "relation": "prevents contamination in"},
        ],
        "yearBorn": 2019,
        "iconIdea": "a blue funnel sorting messy shapes above into a single clean green ticked block below",
        "hot": True,
        "sources": [
            "https://arxiv.org/abs/2406.17557",
            "https://arxiv.org/abs/2402.00159",
        ],
    },
    {
        "id": "ai-red-teaming",
        "name": "AI Red-Teaming",
        "region": "safety",
        "oneLiner": "Structured adversarial testing that tries to break models and agents before real attackers do.",
        "subTerms": [
            "adversarial testing",
            "automated red-teaming",
            "jailbreak testing",
            "threat modelling",
            "safety audits",
            "pre-deployment testing",
        ],
        "connections": [
            {"to": "ai-security", "relation": "stress-tests defences in"},
            {"to": "frontier-safety", "relation": "probes dangerous capabilities for"},
            {"to": "evals", "relation": "turns exploits into"},
        ],
        "yearBorn": 2022,
        "iconIdea": "a shield containing a bullseye target struck by a red dart",
        "hot": True,
        "sources": [
            "https://arxiv.org/abs/2202.03286",
            "https://www.nist.gov/itl/ai-risk-management-framework",
        ],
    },
    {
        "id": "content-provenance",
        "name": "Content Provenance & Watermarking",
        "region": "safety",
        "oneLiner": "Cryptographic credentials and invisible watermarks that verify where media came from and how it was edited.",
        "subTerms": [
            "C2PA",
            "Content Credentials",
            "SynthID",
            "invisible watermarking",
            "media authentication",
            "text watermarking",
        ],
        "connections": [
            {"to": "deepfakes", "relation": "counters"},
            {"to": "text-to-image", "relation": "signs outputs from"},
            {"to": "video-generation", "relation": "watermarks frames in"},
        ],
        "yearBorn": 2021,
        "iconIdea": "a framed landscape photo stamped with a green verified wax seal",
        "hot": True,
        "sources": [
            "https://c2pa.org/",
            "https://deepmind.google/technologies/synthid/",
            "https://www.nature.com/articles/s41586-024-08025-4",
        ],
    },
    {
        "id": "speech-generation",
        "name": "Speech Generation (TTS)",
        "region": "generation",
        "oneLiner": "Turning written text into natural, expressive human speech and cloned voices in real time.",
        "subTerms": [
            "text-to-speech",
            "neural vocoders",
            "voice cloning",
            "prosody",
            "zero-shot TTS",
            "streaming speech",
        ],
        "connections": [
            {"to": "voice-ai", "relation": "gives a voice to"},
            {"to": "music-audio-generation", "relation": "shares audio tokens with"},
            {"to": "speech-recognition", "relation": "is the mirror image of"},
        ],
        "yearBorn": 2016,
        "iconIdea": "a cream page of text with an arrow pointing to colourful vertical soundwave bars",
        "hot": True,
        "sources": [
            "https://arxiv.org/abs/1609.03499",
            "https://arxiv.org/abs/2301.02111",
        ],
    },
]

STYLE_SUFFIX = (
    " Educational science-poster illustration: thick black outlines (#1d1d1b) with rounded "
    "line ends and rounded corners, perfect circles, flat bright fills (#3FA7D6, #FFD23F, "
    "#59CD90, #FA8F3E, #FFF6E0), no gradients, no shading, no texture, simple friendly shapes, "
    "transparent background."
)

NEW_BRIEFS = {
    t["id"]: {
        "prompt": t["iconIdea"].capitalize() + "." + STYLE_SUFFIX,
        "kind": "illustration",
        "size": "512x384",
        "risk": "low",
        "note": "Placeholder SVG added in Phase 3; regenerate in Figma if wanted.",
    }
    for t in NEW_TOPICS
}

# Primary sources to append alongside existing Wikipedia/single links (never removing Wikipedia).
EXTRA_CARD_SOURCES = {
    "research/data/content/pretraining.json": {
        "large-language-model": [
            "https://arxiv.org/abs/2303.18223",
            "https://hai.stanford.edu/ai-index/2026-ai-index-report",
        ],
        "data-labelling": [
            "https://doi.org/10.1109/CVPR.2009.5206848",
        ],
    },
    "research/data/content/foundations.json": {
        "linear-algebra": [
            "https://www.deeplearningbook.org/contents/linear_algebra.html",
        ],
        "probability-statistics": [
            "https://www.deeplearningbook.org/contents/prob.html",
        ],
    },
    "research/data/content/perception.json": {
        "ocr-documents": [
            "https://doi.org/10.1109/5.726791",
        ],
        "nlp": [
            "https://web.stanford.edu/~jurafsky/slp3/",
        ],
    },
    "research/data/content/generation.json": {
        "generative-ai": [
            "https://arxiv.org/abs/2303.04226",
        ],
    },
    "research/data/content/robotics.json": {
        "robotics": [
            "https://aima.cs.berkeley.edu/",
        ],
    },
}


def patch_topics_draft() -> None:
    path = ROOT / "research/data/topics.draft.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    existing = {t["id"] for t in data["topics"]}
    added = 0
    for t in NEW_TOPICS:
        if t["id"] not in existing:
            data["topics"].append(t)
            added += 1
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"topics.draft.json: added {added} topics (total {len(data['topics'])})")


def patch_icon_briefs() -> None:
    path = ROOT / "research/data/icon-briefs.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    added = 0
    for tid, brief in NEW_BRIEFS.items():
        if tid not in data:
            data[tid] = brief
            added += 1
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"icon-briefs.json: added {added} briefs")


def patch_card_sources() -> None:
    for rel, topics_map in EXTRA_CARD_SOURCES.items():
        path = ROOT / rel
        if not path.exists():
            continue
        data = json.loads(path.read_text(encoding="utf-8"))
        changed = 0
        for tid, urls in topics_map.items():
            if tid not in data:
                continue
            srcs = data[tid].setdefault("sources", [])
            for u in urls:
                if u not in srcs:
                    srcs.append(u)
                    changed += 1
        if changed:
            path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            print(f"{rel}: appended {changed} primary source(s)")


def patch_timeline_astro() -> None:
    path = ROOT / "web/src/pages/timeline.astro"
    text = path.read_text(encoding="utf-8")
    text = text.replace("28 turning points", "31 turning points")
    old_src = (
        '<div class="src">Source: {c.source.url ? '
        '<a href={c.source.url} rel="noopener">{c.source.label}</a> : c.source.label}</div>'
    )
    new_src = (
        '<div class="src">{(c.sources?.length ?? 1) > 1 ? "Sources: " : "Source: "}'
        '{(c.sources ?? [c.source]).map((s: { label: string; url: string | null }, idx: number) => ('
        '<>{idx > 0 && " · "}{s.url ? <a href={s.url} rel="noopener">{s.label}</a> : s.label}</>'
        '))}</div>'
    )
    if old_src in text:
        text = text.replace(old_src, new_src)
        print("timeline.astro: upgraded source rendering to multi-source array")
    path.write_text(text, encoding="utf-8")


def patch_share_ts() -> None:
    path = ROOT / "web/src/scripts/chrome/share.ts"
    text = path.read_text(encoding="utf-8")
    cleaned = re.sub(r"// PLACEHOLDER: replace with the real portfolio URL before launch\.\r?\n", "", text)
    if cleaned != text:
        path.write_text(cleaned, encoding="utf-8")
        print("share.ts: removed stale PLACEHOLDER comment")


def rebuild_map() -> None:
    script = ROOT / "research/scripts/build_map.py"
    subprocess.run([sys.executable, str(script)], cwd=ROOT, check=True)
    print("build_map.py: regenerated web/src/data/map.json")


if __name__ == "__main__":
    patch_topics_draft()
    patch_icon_briefs()
    patch_card_sources()
    patch_timeline_astro()
    patch_share_ts()
    rebuild_map()
