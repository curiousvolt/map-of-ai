/* Site-wide sharing: icon grid (Copy link, X, LinkedIn, WhatsApp, Reddit, Email, and optional More…),
   a copyable link field with toast, and a "Made by CuriousVolt" portfolio link.
   Desktop opens a glass popover; phones open the native share sheet when available, otherwise a bottom sheet.
   The same panel component is embedded inside the mobile "More" sheet. */
import { createSheet, type SheetHandle } from './sheet';
import { u } from '../base';

// PLACEHOLDER: replace with the real portfolio URL before launch.
export const PORTFOLIO_URL = 'https://curiousvolt.com';

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export function topicSharePayload(id: string, name: string, oneLiner: string): SharePayload {
  return {
    title: `${name} · Map of AI`,
    text: `${name}: ${oneLiner} Explore it on Map of AI.`,
    url: `${location.origin}${u(`/topic/${id}`)}`,
  };
}

export function homeSharePayload(): SharePayload {
  return {
    title: 'Map of AI',
    text: 'Map of AI: an illustrated map of the whole AI field',
    url: `${location.origin}${u('/')}`,
  };
}

export function currentPageSharePayload(): SharePayload {
  const path = location.pathname;
  if (path === u('/') || path === u('/index.html')) {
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
    text: desc ? `${title}: ${desc}` : 'Map of AI: an illustrated map of the whole AI field',
    url: `${location.origin}${path}`,
  };
}

const ICONS = {
  copy: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  reddit: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z"/></svg>',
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
  const links: Array<[string, string, string, string?]> = [
    ['X', ICONS.x, `https://twitter.com/intent/tweet?text=${enc(payload.text)}&url=${enc(payload.url)}`, '#000'],
    ['LinkedIn', ICONS.linkedin, `https://www.linkedin.com/sharing/share-offsite/?url=${enc(payload.url)}`, '#0A66C2'],
    ['WhatsApp', ICONS.whatsapp, `https://wa.me/?text=${enc(`${payload.text} ${payload.url}`)}`, '#25D366'],
    ['Reddit', ICONS.reddit, `https://www.reddit.com/submit?url=${enc(payload.url)}&title=${enc(payload.title)}`, '#FF4500'],
    ['Email', ICONS.email, `mailto:?subject=${enc(payload.title)}&body=${enc(`${payload.text}\n\n${payload.url}`)}`],
  ];

  for (const [label, icon, href, brand] of links) {
    const a = mkTile('a', icon, label) as HTMLAnchorElement;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    if (brand) {
      a.dataset.brand = label.toLowerCase();
      a.style.setProperty('--brand', brand);
    }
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
  creditLink.innerHTML = 'Made by CuriousVolt <span aria-hidden="true">→</span>';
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
