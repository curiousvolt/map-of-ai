/* "?" keyboard shortcuts help dialog. Works on every page (imported from Base.astro). */

export const SHORTCUTS: Array<[string[], string]> = [
  [['/'], 'Search'],
  [['↑', '↓', '←', '→'], 'Pan'],
  [['+', '−'], 'Zoom'],
  [['←', '→'], 'Previous and next topic'],
  [['Esc'], 'Close'],
  [['?'], 'This help'],
];

export function buildShortcutsList(): HTMLDListElement {
  const dl = document.createElement('dl');
  dl.className = 'sc-list';
  for (const [keys, label] of SHORTCUTS) {
    const dt = document.createElement('dt');
    keys.forEach((k, i) => {
      if (i > 0 && (k === '−' || k === '→') && keys.length === 2) {
        dt.append(document.createTextNode(' '));
      }
      const kbd = document.createElement('kbd');
      kbd.textContent = k;
      dt.appendChild(kbd);
    });
    const dd = document.createElement('dd');
    dd.textContent = label;
    dl.append(dt, dd);
  }
  return dl;
}

let backdrop: HTMLDivElement | null = null;
let closeBtn: HTMLButtonElement | null = null;
let lastFocus: HTMLElement | null = null;

function isTyping(el: EventTarget | null): boolean {
  const node = el as HTMLElement | null;
  return !!node && (node.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(node.tagName));
}

function ensureDialog() {
  if (backdrop) return;
  backdrop = document.createElement('div');
  backdrop.id = 'sc-backdrop';
  backdrop.className = 'sc-backdrop';
  backdrop.hidden = true;

  const dlg = document.createElement('div');
  dlg.id = 'sc-dialog';
  dlg.className = 'sc-dialog glass';
  dlg.setAttribute('role', 'dialog');
  dlg.setAttribute('aria-modal', 'true');
  dlg.setAttribute('aria-labelledby', 'sc-title');

  const head = document.createElement('div');
  head.className = 'sc-head';
  const h = document.createElement('h2');
  h.id = 'sc-title';
  h.textContent = 'Shortcuts';
  closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sc-close';
  closeBtn.setAttribute('aria-label', 'Close shortcuts');
  closeBtn.textContent = '✕';
  closeBtn.onclick = () => closeShortcuts();
  head.append(h, closeBtn);

  dlg.append(head, buildShortcutsList());
  backdrop.appendChild(dlg);
  backdrop.addEventListener('pointerdown', e => {
    if (e.target === backdrop) closeShortcuts();
  });
  document.body.appendChild(backdrop);
}

export function isShortcutsOpen(): boolean {
  return !!backdrop && !backdrop.hidden;
}

export function openShortcuts() {
  ensureDialog();
  if (!backdrop!.hidden) return;
  lastFocus = document.activeElement as HTMLElement | null;
  backdrop!.hidden = false;
  closeBtn!.focus();
}

export function closeShortcuts() {
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  lastFocus?.focus();
  lastFocus = null;
}

export function toggleShortcuts() {
  if (isShortcutsOpen()) closeShortcuts();
  else openShortcuts();
}

(window as any).openShortcuts = openShortcuts;

if (!(window as any).__shortcutsInit) {
  (window as any).__shortcutsInit = true;
  window.addEventListener('mapofai:shortcuts', () => toggleShortcuts());

  document.addEventListener('keydown', e => {
    if (isShortcutsOpen()) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeShortcuts();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        closeBtn?.focus();
      } else if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        e.stopPropagation();
        closeShortcuts();
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey && /^(\/|Arrow.+|[+=\-_])$/.test(e.key)) {
        e.preventDefault();
        e.stopPropagation();
      }
      return;
    }
    if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e.target) || isTyping(document.activeElement)) return;
    e.preventDefault();
    openShortcuts();
  }, true);
}
