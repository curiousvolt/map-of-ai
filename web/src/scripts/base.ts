/* Prefixes a root path ("/topic/x") with the site's base path, so the site also works
   from a subfolder (GitHub Pages: /map-of-ai/). With the default base "/" it changes nothing. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => BASE + path;
