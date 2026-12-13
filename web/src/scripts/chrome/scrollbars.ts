// Auto-hiding scrollbars: flag the scrolled element with `is-scrolling`, clear it 900ms after the last scroll.
const timers = new WeakMap<Element, number>();
document.addEventListener('scroll', (e) => {
  const t = e.target;
  const el = t instanceof Element ? t : document.documentElement;
  el.classList.add('is-scrolling');
  clearTimeout(timers.get(el));
  timers.set(el, window.setTimeout(() => el.classList.remove('is-scrolling'), 900));
}, { capture: true, passive: true });
