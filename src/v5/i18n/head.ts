import { LANG, HOME, t } from './lang';

/** Document head for the current language. index.html's head is the English one; html lang/dir and the Arabic font
 *  weights are already set before first paint by its inline script, this sets the rest at boot. */
export function applyHead() {
  const d = document;
  const html = d.documentElement;
  html.lang = LANG;
  html.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  const meta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = d.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) { el = d.createElement('meta'); el.setAttribute(attr, key); d.head.appendChild(el); }
    el.setAttribute('content', content);
  };
  const link = (rel: string, href: string, hreflang?: string) => {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let el = d.head.querySelector<HTMLLinkElement>(sel);
    if (!el) { el = d.createElement('link'); el.rel = rel; if (hreflang) el.hreflang = hreflang; d.head.appendChild(el); }
    el.href = href;
  };
  const abs = (p: string) => new URL(p, window.location.origin).href;
  d.title = t.meta.title;
  meta('name', 'description', t.meta.description);
  meta('property', 'og:title', t.meta.ogTitle);
  meta('property', 'og:description', t.meta.ogDescription);
  meta('property', 'og:locale', LANG === 'ar' ? 'ar_SA' : 'en_US');
  meta('property', 'og:locale:alternate', LANG === 'ar' ? 'en_US' : 'ar_SA');
  meta('property', 'og:url', abs(HOME[LANG]));
  link('canonical', abs(HOME[LANG]));
  link('alternate', abs(HOME.en), 'en');
  link('alternate', abs(HOME.ar), 'ar');
  link('alternate', abs(HOME.en), 'x-default');
}
