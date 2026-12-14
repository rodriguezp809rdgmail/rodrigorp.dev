# rodrigorp.dev

My personal portfolio: **[www.rodrigorp.dev](https://www.rodrigorp.dev)** (English) · **[/es](https://www.rodrigorp.dev/es)** (Spanish).

Most of my professional work lives in private repositories, so this site is where I show how I build things: case studies with architecture and decisions for each project, and this repository as a public code sample.

## Stack

- **Angular 21**: standalone components, signals, `OnPush` everywhere, zoneless change detection.
- **Static prerendering** (`@angular/ssr`, `outputMode: static`): every page, in both languages, ships as plain HTML. 30 routes, no server.
- **Tailwind CSS 4** with a few `@utility` building blocks in [`styles.css`](src/styles.css).
- **Hand-written WebGL shader** for the hero background ([`aurora.ts`](src/app/shared/aurora.ts)). No three.js.
- Deployed on **Netlify**.

## What's worth looking at

| Where | What |
|---|---|
| [`src/app/shared/aurora.ts`](src/app/shared/aurora.ts) | Domain-warped noise shader that follows the cursor. Renders at half resolution, pauses when off-screen or the tab is hidden, and is skipped entirely with `prefers-reduced-motion`. Everything is cleaned up through `DestroyRef`. |
| [`src/app/i18n/`](src/app/i18n) | English/Spanish without a library. The language comes from the URL (`/es/...`), a `Lang` service exposes it as a signal, and a `Content` service returns the copy for the current language. Facts live once in [`src/app/data`](src/app/data) and the Spanish file only translates them. First visit follows the browser language; an explicit choice is remembered. Per-page `canonical` + `hreflang`. |
| [`src/app/layout/command-palette.ts`](src/app/layout/command-palette.ts) | `Ctrl/⌘ + K` palette on a native `<dialog>` (free focus trap and `Esc`), keyboard navigation, commands as a `computed` that follows the language. |
| [`src/app/shared/fx.ts`](src/app/shared/fx.ts) | Two tiny directives: scroll reveal with `IntersectionObserver`, and a cursor spotlight driven by CSS variables. |
| [`src/app/app.routes.server.ts`](src/app/app.routes.server.ts) | Prerender configuration that generates one page per project and language from the data file. |

## Principles

- **Data, not markup.** Projects, experience and profile are typed data; components only render them.
- **SSR-safe.** Browser-only code runs in `afterNextRender`.
- **No leaks.** Every observer, listener, timer and WebGL context is released on destroy.
- **Accessible by default.** Semantic landmarks, skip link, visible focus, labelled form fields, and reduced motion respected everywhere.
- **Small.** About 95 KB of JavaScript and CSS transferred on first load.

## Run it

```bash
npm install
npx ng serve          # http://localhost:4200
npx ng build          # static output in dist/rodrigorp-v2/browser
```

Screenshots of private projects use **fictional demo data**.

---

Rodrigo Rodríguez · [LinkedIn](https://www.linkedin.com/in/rodrigorodriguezpaulino) · [CV](https://www.rodrigorp.dev/Rodrigo-Rodriguez-CV.pdf)
