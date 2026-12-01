/* Recently viewed topic IDs stored in localStorage.
   All storage access is wrapped in try/catch so private browsing or quota errors never break the UI. */

export const RECENT_KEY = 'mapofai:recent';
const MAX_RECENT = 6;

function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function getRecent(): string[] {
  return readIds(RECENT_KEY).slice(0, MAX_RECENT);
}

export function pushRecent(id: string) {
  if (!id) return;
  try {
    const next = [id, ...readIds(RECENT_KEY).filter(x => x !== id)].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
}
