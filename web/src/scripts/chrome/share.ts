/* Site-wide sharing: icon grid (Copy link, X, LinkedIn, WhatsApp, Reddit, Email, and optional More…),
   a copyable link field with toast, and a "Made by Curious World" portfolio link.
   Desktop opens a glass popover; phones open the native share sheet when available, otherwise a bottom sheet.
   The same panel component is embedded inside the mobile "More" sheet. */
import { createSheet, type SheetHandle } from './sheet';

// PLACEHOLDER: replace with the real portfolio URL before launch.
export const PORTFOLIO_URL = 'https://curiousworld.example';

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export function topicSharePayload(id: string, name: string, oneLiner: string): SharePayload {
  return {
    title: `${name} · Map of AI`,
    text: `${name}: ${oneLiner} — explore it on Map of AI`,
    url: `${location.origin}/topic/${id}`,
  };
}

export function homeSharePayload(): SharePayload {
  return {
    title: 'Map of AI',
    text: 'Map of AI — an illustrated map of the whole AI field',
    url: `${location.origin}/`,
  };
}

export function currentPageSharePayload(): SharePayload {
  const path = location.pathname;
  if (path === '/' || path === '/index.html') {
    const sel = (window as any).mapApi?.getSelectedTopic?.();
    if (sel) return topicSharePayload(sel.id, sel.name, sel.oneLiner);
    return homeSharePayload();
  }
  const pageTopic = document.querySelector<HTMLElement>('[data-topic-id]');
  if (pageTopic) {
    const id = pageTopic.dataset.topicId!;
    const name = pageTopic.dataset.topicName ?? document.title;
    const oneLiner = pageTopic.dataset.topicOne ?? '';
    return topicSharePayload(id, name, oneLiner);
  }
  const title = document.title || 'Map of AI';
  const desc = document.querySelector('meta[name="description"]')?.getAttribute('content');
  return {
    title,
    text: desc ? `${title} — ${desc}` : 'Map of AI — an illustrated map of the whole AI field',
    url: `${location.origin}${path}`,
  };
}

const ICONS = {
  copy: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5A2 2 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.43 8.22 13.5 9.21 13.02 9.96V8.5H9.66C9.7 9.45 9.66 19.5 9.66 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.06 11.09C16.41 11.09 17.07 12.12 17.07 13.62V19.5H20.44V13.02Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.56-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c.4.8 1.2 1.6 2 2l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.5-2.6 0-1.5-.6-3.4-2.5-4-4-.5-1.2-.3-2.1 0-2.6Z" fill="currentColor" stroke="none"/></svg>',
  reddit: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="14" r="6.5"/><circle cx="19" cy="11.5" r="1.5"/><circle cx="5" cy="11.5" r="1.5"/><path d="M12 7.5l1.3-4.2 3.7.8"/><circle cx="18.3" cy="4.3" r="1.3"/><circle cx="9.8" cy="13.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="13.5" r="1" fill="currentColor" stroke="none"/><path d="M9.5 16.5c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1"/></svg>',
  email: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',
  more: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
};

let pop: HTMLDivElement | null = null;
let shareSheet: SheetHandle | null = null;
let toast: HTMLDivElement | null = null;
let toastTimer = 0;
let activeAnchor: HTMLElement | null = null;

function showToast(msg: string) {
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.hidden = true;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (toast) toast.hidden = true;
  }, 2200);
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback below */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function buildSharePanel(payload: SharePayload, opts?: { onAction?: () => void }): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.className = 'sh-panel';

  const grid = document.createElement('div');
  grid.className = 'sh-grid';

  const mkTile = (tag: 'button' | 'a', icon: string, label: string) => {
    const el = document.createElement(tag);
    el.className = 'sh-btn';
    if (tag === 'button') (el as HTMLButtonElement).type = 'button';
    el.innerHTML = `<span class="sh-circle">${icon}</span><span class="sh-lbl"></span>`;
    el.querySelector('.sh-lbl')!.textContent = label;
    return el;
  };

  const doCopy = async () => {
    const ok = await copyText(payload.url);
    if (ok) showToast('Link copied');
  };

  const copyTile = mkTile('button', ICONS.copy, 'Copy link') as HTMLButtonElement;
  copyTile.onclick = () => { void doCopy(); };
  grid.appendChild(copyTile);

  const enc = encodeURIComponent;
  const links: Array<[string, string, string]> = [
    ['X', ICONS.x, `https://twitter.com/intent/tweet?text=${enc(payload.text)}&url=${enc(payload.url)}`],
    ['LinkedIn', ICONS.linkedin, `https://www.linkedin.com/sharing/share-offsite/?url=${enc(payload.url)}`],
    ['WhatsApp', ICONS.whatsapp, `https://wa.me/?text=${enc(`${payload.text} ${payload.url}`)}`],
    ['Reddit', ICONS.reddit, `https://www.reddit.com/submit?url=${enc(payload.url)}&title=${enc(payload.title)}`],
    ['Email', ICONS.email, `mailto:?subject=${enc(payload.title)}&body=${enc(`${payload.text}\n\n${payload.url}`)}`],
  ];

  for (const [label, icon, href] of links) {
    const a = mkTile('a', icon, label) as HTMLAnchorElement;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.onclick = () => opts?.onAction?.();
    grid.appendChild(a);
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const moreTile = mkTile('button', ICONS.more, 'More…') as HTMLButtonElement;
    moreTile.onclick = async () => {
      try {
        await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
        opts?.onAction?.();
      } catch (err: any) {
        if (err?.name !== 'AbortError') showToast('Unable to open share menu');
      }
    };
    grid.appendChild(moreTile);
  }

  const linkRow = document.createElement('div');
  linkRow.className = 'sh-link';
  const urlInput = document.createElement('input');
  urlInput.type = 'text';
  urlInput.className = 'sh-url';
  urlInput.readOnly = true;
  urlInput.value = payload.url;
  urlInput.setAttribute('aria-label', 'Share link');
  urlInput.onclick = () => urlInput.select();

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'sh-copy-btn';
  copyBtn.textContent = 'Copy';
  copyBtn.onclick = () => { void doCopy(); };
  linkRow.append(urlInput, copyBtn);

  const credit = document.createElement('div');
  credit.className = 'sh-credit';
  const creditLink = document.createElement('a');
  creditLink.href = PORTFOLIO_URL;
  creditLink.target = '_blank';
  creditLink.rel = 'noopener';
  creditLink.innerHTML = 'Made by Curious World <span aria-hidden="true">→</span>';
  credit.appendChild(creditLink);

  wrap.append(grid, linkRow, credit);
  return wrap;
}

function closePopover(refocus = false) {
  if (!pop || pop.hidden) return;
  pop.hidden = true;
  const prev = activeAnchor;
  if (prev) prev.setAttribute('aria-expanded', 'false');
  activeAnchor = null;
  if (refocus) prev?.focus();
}

function positionPopover(anchor: HTMLElement) {
  if (!pop) return;
  const r = anchor.getBoundingClientRect();
  const margin = 12;
  const pw = pop.offsetWidth || 312;
  const ph = pop.offsetHeight || 280;
  let left = r.right - pw;
  if (left < margin) left = Math.max(margin, r.left);
  if (left + pw > innerWidth - margin) left = Math.max(margin, innerWidth - pw - margin);
  let top = r.bottom + 8;
  if (top + ph > innerHeight - margin) {
    const above = r.top - ph - 8;
    top = above >= margin ? above : Math.max(margin, innerHeight - ph - margin);
  }
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function openPopover(anchor: HTMLElement, payload: SharePayload) {
  if (pop && !pop.hidden && activeAnchor === anchor) {
    closePopover(false);
    return;
  }
  closePopover(false);

  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'share-pop';
    pop.className = 'share-pop glass';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Share');
    pop.hidden = true;
    document.body.appendChild(pop);
  }

  pop.textContent = '';
  pop.appendChild(buildSharePanel(payload, { onAction: () => closePopover(false) }));

  activeAnchor = anchor;
  anchor.setAttribute('aria-expanded', 'true');
  pop.hidden = false;
  positionPopover(anchor);
  pop.querySelector<HTMLElement>('.sh-btn')?.focus();
}

function openShareSheet(anchor: HTMLElement, payload: SharePayload) {
  if (!shareSheet) {
    shareSheet = createSheet({ id: 'share-sheet', label: 'Share' });
  }
  shareSheet.body.textContent = '';
  const heading = document.createElement('h2');
  heading.className = 'sheet-title';
  heading.textContent = 'Share';
  shareSheet.body.append(
    heading,
    buildSharePanel(payload, { onAction: () => shareSheet?.close(false) }),
  );
  shareSheet.open(anchor);
}

export async function triggerShare(anchor: HTMLElement, payload: SharePayload) {
  const isPhone = matchMedia('(max-width:640px)').matches;
  if (isPhone) {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }
    openShareSheet(anchor, payload);
    return;
  }
  openPopover(anchor, payload);
}

if (typeof window !== 'undefined') {
  (window as any).triggerShare = triggerShare;

  if (!(window as any).__shareInit) {
    (window as any).__shareInit = true;

    document.addEventListener('pointerdown', e => {
      if (!pop || pop.hidden) return;
      const t = e.target as Node;
      if (!pop.contains(t) && !activeAnchor?.contains(t)) closePopover(false);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && pop && !pop.hidden) {
        e.preventDefault();
        e.stopPropagation();
        closePopover(true);
      }
    }, true);

    window.addEventListener('resize', () => {
      if (pop && !pop.hidden) {
        if (matchMedia('(max-width:640px)').matches) closePopover(false);
        else if (activeAnchor) positionPopover(activeAnchor);
      }
      if (shareSheet?.isOpen() && !matchMedia('(max-width:640px)').matches) {
        shareSheet.close(false);
      }
    });

    const btn = document.getElementById('top-share');
    if (btn) {
      btn.addEventListener('click', () => {
        triggerShare(btn, currentPageSharePayload());
      });
    }
  }
}
