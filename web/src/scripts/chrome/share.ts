/* Site-wide sharing: uses native navigator.share when available, otherwise opens a small glass popover
   with Copy link (+ toast) and share links for X/Twitter, LinkedIn, WhatsApp, Reddit and Email. */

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

let pop: HTMLDivElement | null = null;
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
  const pw = pop.offsetWidth || 210;
  const ph = pop.offsetHeight || 240;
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
    pop.setAttribute('role', 'menu');
    pop.setAttribute('aria-label', 'Share');
    pop.hidden = true;
    pop.addEventListener('keydown', e => {
      const items = Array.from(pop!.querySelectorAll<HTMLElement>('[role="menuitem"]'));
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
      else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
      else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
      else if (e.key === 'Tab') closePopover(false);
    });
    document.body.appendChild(pop);
  }

  const enc = encodeURIComponent;
  const links: Array<[string, string]> = [
    ['X / Twitter', `https://twitter.com/intent/tweet?text=${enc(payload.text)}&url=${enc(payload.url)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${enc(payload.url)}`],
    ['WhatsApp', `https://wa.me/?text=${enc(`${payload.text} ${payload.url}`)}`],
    ['Reddit', `https://www.reddit.com/submit?url=${enc(payload.url)}&title=${enc(payload.title)}`],
    ['Email', `mailto:?subject=${enc(payload.title)}&body=${enc(`${payload.text}\n\n${payload.url}`)}`],
  ];

  pop.textContent = '';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'sh-item sh-copy';
  copyBtn.setAttribute('role', 'menuitem');
  copyBtn.tabIndex = -1;
  copyBtn.textContent = 'Copy link';
  copyBtn.onclick = async () => {
    const ok = await copyText(payload.url);
    closePopover(true);
    if (ok) showToast('Link copied');
  };
  pop.appendChild(copyBtn);

  for (const [label, href] of links) {
    const a = document.createElement('a');
    a.className = 'sh-item';
    a.setAttribute('role', 'menuitem');
    a.tabIndex = -1;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = label;
    a.onclick = () => closePopover(false);
    pop.appendChild(a);
  }

  activeAnchor = anchor;
  anchor.setAttribute('aria-expanded', 'true');
  pop.hidden = false;
  positionPopover(anchor);
  copyBtn.focus();
}

export async function triggerShare(anchor: HTMLElement, payload: SharePayload) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
      return;
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
    }
  }
  openPopover(anchor, payload);
}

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
    if (pop && !pop.hidden && activeAnchor) positionPopover(activeAnchor);
  });

  const btn = document.getElementById('top-share');
  if (btn) {
    btn.addEventListener('click', () => {
      triggerShare(btn, currentPageSharePayload());
    });
  }
}
