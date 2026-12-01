// Privacy-friendly, cookieless analytics hook. Does NOTHING unless configured.
//
// Env vars (set at build time, e.g. in Cloudflare/Netlify/Vercel build settings or web/.env):
//   PUBLIC_ANALYTICS_PROVIDER  'plausible' | 'umami'   (anything else / unset = disabled)
//   PUBLIC_ANALYTICS_DOMAIN    plausible: site domain, e.g. "mapofai.example"
//                              umami:     website ID (UUID)
//   PUBLIC_ANALYTICS_SRC       optional script URL override (self-hosted instance).
//                              Defaults: https://plausible.io/js/script.js
//                                        https://cloud.umami.is/script.js
//
// Usage: call initAnalytics() once on the client; use track('open_card', {id}) anywhere.

type Props = Record<string, string | number | boolean>;

const env = (import.meta as any).env ?? {};
const provider: string = String(env.PUBLIC_ANALYTICS_PROVIDER ?? '').toLowerCase();
const domain: string = String(env.PUBLIC_ANALYTICS_DOMAIN ?? '');
const srcOverride: string = String(env.PUBLIC_ANALYTICS_SRC ?? '');

let enabled = false;

export function initAnalytics(): void {
  if (enabled || typeof document === 'undefined') return;
  if (!domain || (provider !== 'plausible' && provider !== 'umami')) return;
  const s = document.createElement('script');
  s.defer = true;
  if (provider === 'plausible') {
    s.src = srcOverride || 'https://plausible.io/js/script.js';
    s.setAttribute('data-domain', domain);
  } else {
    s.src = srcOverride || 'https://cloud.umami.is/script.js';
    s.setAttribute('data-website-id', domain);
  }
  document.head.appendChild(s);
  enabled = true;
}

export function track(event: string, props?: Props): void {
  if (!enabled) return;
  try {
    const w = window as any;
    if (provider === 'plausible' && typeof w.plausible === 'function') {
      w.plausible(event, props ? { props } : undefined);
    } else if (provider === 'umami' && w.umami?.track) {
      w.umami.track(event, props);
    }
  } catch { /* never break the app for analytics */ }
}
