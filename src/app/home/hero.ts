import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../i18n/content';
import { Aurora } from '../shared/aurora';
import { prefersReducedMotion } from '../shared/fx';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Aurora, RouterLink],
  template: `
  <section class="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
    <app-aurora />
    <div class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_60%,#05070d)]"></div>
    <div class="pointer-events-none absolute inset-0 -z-10 opacity-[0.15] [background-image:linear-gradient(rgb(255_255_255/.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"></div>

    <div class="container-x grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <p class="rise chip mb-6 !border-emerald-400/30 !bg-emerald-400/10 !text-emerald-300">
          <span class="pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-400"></span>
          {{ t().hero.open }}
        </p>
        <h1 style="--d:80ms" class="rise text-5xl font-bold leading-[1.02] sm:text-7xl">
          {{ p().name }}<span class="text-gradient">.</span>
        </h1>
        <p style="--d:160ms" class="rise mt-4 font-display text-2xl text-white/90 sm:text-3xl" aria-live="polite">
          <span class="sr-only">{{ p().role }}</span>
          <span aria-hidden="true">{{ typed() }}<span class="caret ml-0.5 text-sky-300">▍</span></span>
        </p>
        <p style="--d:240ms" class="rise mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{{ p().pitch }}</p>
        <div style="--d:320ms" class="rise mt-8 flex flex-wrap gap-3">
          <a [routerLink]="c.lang.home()" fragment="work" class="btn-primary">{{ t().hero.viewWork }}</a>
          <a [href]="p().cv" target="_blank" rel="noopener" class="btn-ghost">{{ t().nav.cv }}</a>
          <a [routerLink]="c.lang.home()" fragment="contact" class="btn-ghost">{{ t().hero.contact }}</a>
        </div>
        <dl style="--d:400ms" class="rise mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
          @for (s of p().stats; track s.label) {
            <div>
              <dt class="sr-only">{{ s.label }}</dt>
              <dd class="font-display text-3xl font-bold text-white">{{ s.value }}</dd>
              <dd class="mt-1 text-xs leading-snug text-slate-400">{{ s.label }}</dd>
            </div>
          }
        </dl>
      </div>

      <div style="--d:200ms" class="rise relative mx-auto hidden w-full max-w-sm lg:block">
        <div class="absolute inset-x-6 bottom-0 top-16 rounded-[2.5rem] bg-gradient-to-br from-brand/40 via-brand-2/30 to-brand-3/30 blur-2xl"></div>
        <div class="glass relative overflow-hidden rounded-[2.5rem] pt-6">
          <img src="/img/people/rodrigo-cutout.png" [alt]="t().hero.portrait" width="390" height="600"
               class="relative mx-auto h-[440px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,.6)]" fetchpriority="high">
        </div>
        <!-- Badges sit below the card so they never cover the photo. -->
        <div class="relative -mx-10 mt-4 flex justify-center gap-3 whitespace-nowrap">
          <div class="glass animate-float rounded-2xl px-4 py-3 text-sm">
            <p class="text-xs text-slate-400">{{ t().hero.now }}</p><p class="font-semibold text-white">Software Engineer · MIREX</p>
          </div>
          <div class="glass animate-float rounded-2xl px-4 py-3 text-sm [animation-delay:-3s]">
            <p class="text-xs text-slate-400">{{ t().hero.stack }}</p><p class="font-semibold text-white">Angular · React · .NET</p>
          </div>
        </div>
      </div>
    </div>

    <a [routerLink]="c.lang.home()" fragment="work" class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs tracking-[0.3em] text-slate-400 hover:text-white sm:block">{{ t().hero.scroll }}</a>
  </section>`,
})
export class Hero {
  readonly c = inject(Content);
  readonly p = this.c.profile;
  readonly t = this.c.ui;
  readonly typed = signal(this.p().roles[0]);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      let word = 0, chars = this.typed().length, deleting = true, timer = 0;
      const tick = () => {
        const target = this.p().roles[word];
        if (deleting) {
          chars--;
          if (chars <= 0) { deleting = false; word = (word + 1) % this.p().roles.length; }
        } else {
          chars++;
          if (chars >= this.p().roles[word].length) { deleting = true; this.typed.set(this.p().roles[word]); timer = window.setTimeout(tick, 2200); return; }
        }
        this.typed.set((deleting ? target : this.p().roles[word]).slice(0, Math.max(chars, 0)));
        timer = window.setTimeout(tick, deleting ? 35 : 70);
      };
      timer = window.setTimeout(tick, 2500);
      destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }
}
