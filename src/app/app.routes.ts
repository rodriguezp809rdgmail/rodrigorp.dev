import { Routes } from '@angular/router';

const home = () => import('./home/home');
const caseStudy = () => import('./work/case-study');

// Spanish lives under /es; the Lang service derives the language from the URL.
export const routes: Routes = [
  { path: '', loadComponent: home },
  { path: 'work/:slug', loadComponent: caseStudy },
  { path: 'es', loadComponent: home },
  { path: 'es/work/:slug', loadComponent: caseStudy },
  { path: '**', redirectTo: '' },
];
