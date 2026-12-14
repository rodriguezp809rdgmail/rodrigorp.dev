import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

export type LangCode = 'en' | 'es';
export const LANGS: LangCode[] = ['en', 'es'];
const PREF_KEY = 'lang';

/** Current language, derived from the URL: everything under /es is Spanish, the rest English. */
@Injectable({ providedIn: 'root' })
export class Lang {
  private readonly router = inject(Router);
  readonly code = signal<LangCode>('en');

  constructor() {
    // NavigationStart fires before routed components are created, so they read the right language.
    const doc = inject(DOCUMENT);
    this.router.events.subscribe(e => {
      if (e instanceof NavigationStart) this.code.set(langOf(e.url));
      if (e instanceof NavigationEnd) setAlternates(doc, e.urlAfterRedirects);
    });
    effect(() => doc.documentElement.lang = this.code());
  }

  /** Home path for the current language. */
  home() { return this.code() === 'es' ? '/es' : '/'; }
  /** Case-study path for the current language. */
  work(slug: string) { return this.code() === 'es' ? ['/es', 'work', slug] : ['/work', slug]; }

  /** Same page in the other language; remembers the choice so auto-detection won't override it. */
  switchTo(target: LangCode) {
    localStorage.setItem(PREF_KEY, target);
    const tree = this.router.parseUrl(this.router.url);
    const path = stripLang(this.router.url.split(/[?#]/)[0]);
    const next = target === 'es' ? '/es' + (path === '/' ? '' : path) : path;
    this.router.navigate([next], { fragment: tree.fragment ?? undefined });
  }

  /** First visit only: follow the browser language if the user never chose one. Browser-only. */
  autoDetect() {
    if (localStorage.getItem(PREF_KEY)) return;
    const wantsEs = (navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase().startsWith('es');
    if (wantsEs && this.code() !== 'es') {
      const path = stripLang(location.pathname);
      this.router.navigateByUrl('/es' + (path === '/' ? '' : path) + location.hash, { replaceUrl: true });
    }
  }
}

const langOf = (url: string): LangCode => (url === '/es' || url.startsWith('/es/') || url.startsWith('/es#') || url.startsWith('/es?') ? 'es' : 'en');
const stripLang = (path: string) => {
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path; // Netlify serves '/work/x/' — drop the trailing slash
  return (p === '/es' ? '/' : p.startsWith('/es/') ? p.slice(3) : p) || '/';
};

const SITE = 'https://www.rodrigorp.dev';
/** Per-page canonical URL + hreflang alternates, so search engines index both languages correctly. */
function setAlternates(doc: Document, url: string) {
  const path = stripLang(url.split(/[?#]/)[0]);
  const slash = (p: string) => (p === '/' ? '/' : p + '/'); // Netlify serves '/work/x/' (pretty URLs)
  const en = SITE + slash(path), es = SITE + '/es' + slash(path);
  const link = (rel: string, href: string, hreflang?: string) => {
    const sel = hreflang ? `link[rel=${rel}][hreflang=${hreflang}]` : `link[rel=${rel}]:not([hreflang])`;
    let el = doc.head.querySelector<HTMLLinkElement>(sel);
    if (!el) { el = doc.createElement('link'); el.rel = rel; if (hreflang) el.hreflang = hreflang; doc.head.appendChild(el); }
    el.href = href;
  };
  link('canonical', langOf(url) === 'es' ? es : en);
  link('alternate', en, 'en');
  link('alternate', es, 'es');
  link('alternate', en, 'x-default');
  doc.head.querySelector('meta[property="og:url"]')?.setAttribute('content', langOf(url) === 'es' ? es : en);
  doc.head.querySelector('meta[property="og:locale"]')?.setAttribute('content', langOf(url) === 'es' ? 'es_DO' : 'en_US');
}
