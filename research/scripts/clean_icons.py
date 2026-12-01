"""Clean Figma-exported icons in web/public/icons/: remove the full-canvas grey background rect Figma adds.
Run: python -I research/scripts/clean_icons.py"""
import re
from pathlib import Path
D = Path(__file__).resolve().parents[2] / 'web' / 'public' / 'icons'
n = 0
for f in D.glob('*.svg'):
    s = f.read_text(encoding='utf-8')
    t = re.sub(r'<rect width="(\d+)" height="(\d+)" fill="#E5E5E5"\s*/>\s*', '', s, count=1)
    if t != s: f.write_text(t, encoding='utf-8'); n += 1
print(f'cleaned {n} icon(s) in {D}')
