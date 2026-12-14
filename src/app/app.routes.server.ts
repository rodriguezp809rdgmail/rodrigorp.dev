import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './data/projects';

// Static site: every page is prerendered at build time, in English and Spanish.
const slugs = async () => PROJECTS.map(p => ({ slug: p.slug }));
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'es', renderMode: RenderMode.Prerender },
  { path: 'work/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugs },
  { path: 'es/work/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugs },
  { path: '**', renderMode: RenderMode.Prerender },
];
