/* Learner local state: learned topic IDs and recently viewed topics.
   All localStorage access is wrapped in try/catch so private-browsing or quota errors never break the UI. */

export const LEARNED_KEY = 'mapofai:learned';
export const RECENT_KEY = 'mapofai:recent';
export const LEARNED_EVENT = 'mapofai:learned';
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

function writeIds(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch { /* ignore */ }
}

export function getLearned(): Set<string> {
  return new Set(readIds(LEARNED_KEY));
}

export function isLearned(id: string): boolean {
  return getLearned().has(id);
}

export function toggleLearned(id: string): boolean {
  const set = getLearned();
  const next = !set.has(id);
  if (next) set.add(id);
  else set.delete(id);
  writeIds(LEARNED_KEY, [...set]);
  window.dispatchEvent(new CustomEvent(LEARNED_EVENT, { detail: { id, learned: next } }));
  return next;
}

export function clearLearned() {
  try {
    localStorage.removeItem(LEARNED_KEY);
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent(LEARNED_EVENT, { detail: { cleared: true } }));
}

export function getRecent(): string[] {
  return readIds(RECENT_KEY).slice(0, MAX_RECENT);
}

export function pushRecent(id: string) {
  if (!id) return;
  const next = [id, ...readIds(RECENT_KEY).filter(x => x !== id)].slice(0, MAX_RECENT);
  writeIds(RECENT_KEY, next);
}
