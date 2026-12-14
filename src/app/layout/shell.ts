import { ChangeDetectionStrategy, Component, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../data/profile';
import { Content } from '../i18n/content';
import { CommandPalette } from './command-palette';

@Component({
  selector: 'app-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CommandPalette],
  host: { '(window:scroll)': 'onScroll()' },
  template: `
  <div class="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-brand via-brand-2 to-brand-3"
       [style.transform]="'scaleX(' + progress() + ')'" aria-hidden="true"></div>
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink">{{ t().nav.skip }}</a>
  <header class="fixed inset-x-0 top-0 z-40 transition-all duration-500"
          [class]="scrolled() ? 'bg-ink/70 backdrop-blur-xl border-b border-white/5 py-3' : 'py-5'">
    <nav class="container-x flex items-center justify-between gap-4" [attr.aria-label]="t().nav.main">
      <a [routerLink]="c.lang.home()" class="group flex items-center gap-2.5 font-display text-lg font-bold text-white" [attr.aria-label]="t().nav.homeLink">
        <img src="/logo.svg" alt="" width="34" height="34" class="h-[34px] w-[34px] transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
        <span>rodrigo<span class="text-gradient">rp</span><span class="text-slate-400">.dev</span></span>
      </a>
      <ul class="hidden items-center gap-7 text-sm md:flex">
        @for (l of links(); track l.f) {
          <li><a [routerLink]="c.lang.home()" [fragment]="l.f" class="text-slate-300 transition hover:text-white">{{ l.label }}</a></li>
        }
      </ul>
      <div class="flex items-center gap-2">
        <button type="button" (click)="palette().open()" class="chip hidden cursor-pointer hover:border-white/30 sm:inline-flex" [attr.aria-label]="t().nav.palette">
          {{ t().nav.search }} <kbd class="text-[10px] text-slate-400">Ctrl K</kbd>
        </button>
        <a [href]="cv" target="_blank" rel="noopener" class="btn-primary !hidden !px-4 !py-2 sm:!inline-flex">{{ t().nav.cv }}</a>
        <button type="button" (click)="c.lang.switchTo(other())" class="chip cursor-pointer font-semibold uppercase hover:border-white/30"
          [attr.aria-label]="other() === 'es' ? 'Ver en español' : 'View in English'" [attr.lang]="other()">{{ other() }}</button>
        <button type="button" class="md:hidden chip" (click)="palette().open()" [attr.aria-label]="t().nav.menu">☰</button>
      </div>
    </nav>
  </header>
  <app-command-palette />`,
})
export class Nav {
  readonly palette = viewChild.required(CommandPalette);
  readonly c = inject(Content);
  readonly t = this.c.ui;
  readonly cv = PROFILE.cv;
  readonly other = computed(() => (this.c.lang.code() === 'es' ? 'en' : 'es'));
  readonly links = computed(() => {
    const n = this.t().nav;
    return [{ f: 'work', label: n.work }, { f: 'experience', label: n.experience }, { f: 'about', label: n.about }, { f: 'contact', label: n.contact }];
  });
  readonly scrolled = signal(false);
  readonly progress = signal(0);

  onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    this.scrolled.set(scrollY > 20);
    this.progress.set(max > 0 ? scrollY / max : 0);
  }
}

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <footer class="border-t border-white/5 py-10 text-sm text-slate-400">
    <div class="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p>© {{ year }} {{ p.fullName }} · <a [href]="p.source" target="_blank" rel="noopener" class="underline decoration-white/20 underline-offset-4 hover:text-white">{{ c.ui().footer }}</a></p>
      <div class="flex gap-5">
        <a [href]="p.linkedin" target="_blank" rel="noopener" class="hover:text-white">LinkedIn</a>
        <a [href]="p.github" target="_blank" rel="noopener" class="hover:text-white">GitHub</a>
        <a [href]="'mailto:' + p.email" class="hover:text-white">Email</a>
        <a [href]="p.cv" target="_blank" rel="noopener" class="hover:text-white">CV</a>
      </div>
    </div>
  </footer>`,
})
export class Footer {
  readonly c = inject(Content);
  readonly p = PROFILE;
  readonly year = new Date().getFullYear();
}
