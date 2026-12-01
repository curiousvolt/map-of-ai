/* Reusable mobile bottom sheet + swipe-down-to-close gesture. */

export interface SwipeOpts {
  handle?: HTMLElement | null;
  backdrop?: HTMLElement | null;
  enabled?: () => boolean;
}

export function attachSwipeToClose(
  panel: HTMLElement,
  scrollEl: HTMLElement,
  onClose: () => void,
  opts?: SwipeOpts,
) {
  let pid: number | null = null;
  let startX = 0, startY = 0, lastY = 0, lastT = 0, vy = 0;
  let onHandle = false, dragging = false, suppressClick = false;

  const isEnabled = () => !opts?.enabled || opts.enabled();

  if (opts?.handle) {
    opts.handle.addEventListener('click', e => {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
      if (isEnabled()) onClose();
    });
  }

  panel.addEventListener('pointerdown', e => {
    if (!isEnabled() || !e.isPrimary || e.button > 0) return;
    const target = e.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    onHandle = !!(opts?.handle && target && opts.handle.contains(target));
    if (!onHandle && scrollEl.scrollTop > 0) return;
    pid = e.pointerId;
    startX = e.clientX;
    startY = lastY = e.clientY;
    lastT = performance.now();
    vy = 0;
    dragging = false;
  });

  panel.addEventListener('touchmove', e => {
    if (dragging) e.preventDefault();
  }, { passive: false });

  window.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!dragging) {
      if (Math.hypot(dx, dy) < 8) return;
      if (!onHandle && (scrollEl.scrollTop > 0 || dy <= 0 || Math.abs(dx) > dy * 0.85)) {
        pid = null;
        return;
      }
      if (onHandle && dy <= 4) return;
      dragging = true;
      suppressClick = onHandle;
      panel.classList.add('dragging');
    }
    const pull = Math.max(0, dy);
    panel.style.transform = `translate3d(0,${pull.toFixed(1)}px,0)`;
    if (opts?.backdrop) {
      const h = panel.offsetHeight || 360;
      opts.backdrop.style.opacity = String(Math.max(0.15, 1 - pull / (h * 1.15)));
    }
    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) {
      vy = (e.clientY - lastY) / dt;
      lastY = e.clientY;
      lastT = now;
    }
  });

  const end = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (!dragging) return;
    const pull = Math.max(0, e.clientY - startY);
    dragging = false;
    panel.classList.remove('dragging');
    panel.style.transform = '';
    if (opts?.backdrop) opts.backdrop.style.opacity = '';
    if (suppressClick) setTimeout(() => { suppressClick = false; }, 0);
    if (e.type === 'pointerup' && (pull > 80 || (pull > 36 && vy > 0.45))) {
      onClose();
    }
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

export interface SheetHandle {
  backdrop: HTMLDivElement;
  sheet: HTMLDivElement;
  body: HTMLDivElement;
  open(trigger?: HTMLElement | null): void;
  close(refocus?: boolean): void;
  isOpen(): boolean;
}

let activeSheet: SheetHandle | null = null;
let escWired = false;

function ensureEsc() {
  if (escWired || typeof document === 'undefined') return;
  escWired = true;
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeSheet?.isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      activeSheet.close(true);
    }
  }, true);
}

export function closeActiveSheet(refocus = false) {
  activeSheet?.close(refocus);
}

export function createSheet(opts: { id: string; label: string; onClose?: () => void }): SheetHandle {
  ensureEsc();
  const backdrop = document.createElement('div');
  backdrop.className = 'sheet-backdrop';
  backdrop.id = `${opts.id}-backdrop`;
  backdrop.hidden = true;

  const sheet = document.createElement('div');
  sheet.className = 'sheet glass';
  sheet.id = opts.id;
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-label', opts.label);

  const handleBtn = document.createElement('button');
  handleBtn.type = 'button';
  handleBtn.className = 'sheet-handle';
  handleBtn.setAttribute('aria-label', `Close ${opts.label}`);
  handleBtn.innerHTML = '<span aria-hidden="true"></span>';

  const body = document.createElement('div');
  body.className = 'sheet-body';

  sheet.append(handleBtn, body);
  backdrop.appendChild(sheet);
  document.body.appendChild(backdrop);

  let triggerEl: HTMLElement | null = null;
  let hideTimer = 0;

  const isOpen = () => !backdrop.hidden && backdrop.classList.contains('open');

  const close = (refocus = false) => {
    if (backdrop.hidden) return;
    if (activeSheet === api) activeSheet = null;
    backdrop.classList.remove('open');
    const prev = triggerEl;
    if (prev) prev.setAttribute('aria-expanded', 'false');
    triggerEl = null;
    opts.onClose?.();
    const instant = document.documentElement.classList.contains('reduce-motion')
      || matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(hideTimer);
    if (instant) {
      backdrop.hidden = true;
    } else {
      hideTimer = window.setTimeout(() => {
        if (!backdrop.classList.contains('open')) backdrop.hidden = true;
      }, 280);
    }
    if (refocus) prev?.focus();
  };

  const open = (trigger?: HTMLElement | null) => {
    if (activeSheet && activeSheet !== api) activeSheet.close(false);
    clearTimeout(hideTimer);
    triggerEl = trigger ?? null;
    triggerEl?.setAttribute('aria-expanded', 'true');
    backdrop.hidden = false;
    body.scrollTop = 0;
    void backdrop.offsetWidth;
    backdrop.classList.add('open');
    activeSheet = api;
    handleBtn.focus({ preventScroll: true });
  };

  backdrop.addEventListener('pointerdown', e => {
    if (e.target === backdrop) close(false);
  });

  attachSwipeToClose(sheet, body, () => close(true), { handle: handleBtn, backdrop });

  const api: SheetHandle = { backdrop, sheet, body, open, close, isOpen };
  return api;
}
