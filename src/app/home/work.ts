import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category, Project } from '../data/projects';
import { Content } from '../i18n/content';
import { Reveal, Spotlight } from '../shared/fx';

/** Cover for projects without screenshots: the project's architecture rendered as a glowing diagram. */
@Component({
  selector: 'app-cover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="relative flex h-full w-full items-center justify-center overflow-hidden"
       [style.background]="'radial-gradient(circle at 30% 20%, ' + p().accent + '33, transparent 60%), #0b1020'">
    <div class="absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(255_255_255/.25)_1px,transparent_1px)] [background-size:18px_18px]"></div>
    @if (p().caseStudy; as cs) {
      <div class="relative flex max-w-full flex-wrap items-center justify-center gap-2 px-4">
        @for (l of cs.architecture; track l.layer; let last = $last) {
          <div class="rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-center backdrop-blur">
            <p class="text-[10px] uppercase tracking-wider" [style.color]="p().accent">{{ l.layer }}</p>
            <p class="mt-0.5 text-[11px] text-white/80">{{ l.items[0] }}</p>
          </div>
          @if (!last) { <span class="text-white/30">→</span> }
        }
      </div>
    } @else {
      <p class="relative font-display text-3xl font-bold" [style.color]="p().accent">{{ p().title }}</p>
    }
  </div>`,
  host: { class: 'block h-full w-full' },
})
export class Cover { readonly p = input.required<Project>(); }

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Spotlight, Cover],
  template: `
  <a [routerLink]="c.lang.work(p().slug)" spotlight
     class="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel/60 transition duration-500 hover:-translate-y-1 hover:border-white/25"
     [style.--tw-shadow-color]="p().accent">
    <div class="relative overflow-hidden" [class]="big() ? 'aspect-[16/9]' : 'aspect-[16/10]'">
      @if (p().images.length) {
        <img [src]="p().images[0]" [alt]="p().title + ' ' + c.ui().work.screenshot" loading="lazy" decoding="async"
             class="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105">
      } @else {
        <app-cover [p]="p()" />
      }
      <div class="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-80"></div>
      <span class="chip absolute left-4 top-4 !bg-black/50 backdrop-blur">{{ c.ui().category[p().category] }} · {{ p().year }}</span>
      @if (p().video) { <span class="chip absolute bottom-4 left-4 !border-white/20 !bg-black/70 backdrop-blur">▶ {{ c.ui().work.video }}</span> }
      @if (p().caseStudy) { <span class="chip absolute right-4 top-4 !border-sky-400/50 !bg-slate-950/80 !text-sky-200 backdrop-blur">{{ c.ui().work.caseStudy }}</span> }
    </div>
    <div class="flex flex-1 flex-col gap-3 p-6">
      <h3 class="flex items-center justify-between text-xl font-semibold" [class.text-2xl]="big()">
        {{ p().title }}
        <span class="text-slate-400 transition group-hover:translate-x-1 group-hover:text-white" aria-hidden="true">↗</span>
      </h3>
      <p class="text-sm leading-relaxed text-slate-400">{{ big() ? p().summary : p().tagline }}</p>
      <ul class="mt-auto flex flex-wrap gap-1.5 pt-2" [attr.aria-label]="c.ui().work.tech">
        @for (t of p().tech.slice(0, big() ? 6 : 4); track t) { <li class="chip !py-0.5 !text-[11px]">{{ t }}</li> }
      </ul>
    </div>
  </a>`,
  host: { class: 'block h-full' },
})
export class ProjectCard {
  readonly p = input.required<Project>();
  readonly big = input(false);
  readonly c = inject(Content);
}

@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCard, Reveal],
  template: `
  <section id="work" class="py-24 sm:py-32">
    <div class="container-x">
      <p reveal class="eyebrow">{{ t().work.eyebrow }}</p>
      <h2 reveal="80" class="h-section mt-3">{{ t().work.title }} <span class="text-gradient">{{ t().work.titleHi }}</span></h2>
      <p reveal="160" class="mt-4 max-w-2xl text-slate-400">{{ t().work.intro }}</p>

      <div class="mt-14 grid grid-cols-1 gap-6 md:grid-cols-6">
        @for (p of featured(); track p.slug; let i = $index) {
          <div [reveal]="i * 80" [class]="i < 2 ? 'md:col-span-3' : 'md:col-span-2'">
            <app-project-card [p]="p" [big]="i < 2" />
          </div>
        }
      </div>

      <div class="mt-24 flex flex-wrap items-end justify-between gap-4">
        <h3 reveal class="text-2xl font-semibold">{{ t().work.more }}</h3>
        <div class="flex flex-wrap gap-2" role="group" [attr.aria-label]="t().work.filter">
          @for (f of filters; track f) {
            <button type="button" (click)="filter.set(f)" [attr.aria-pressed]="filter() === f"
              class="chip cursor-pointer transition" [class]="filter() === f ? '!bg-white !text-ink' : 'hover:border-white/30'">{{ f === 'all' ? t().work.all : t().category[f] }}</button>
          }
        </div>
      </div>
      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (p of more(); track p.slug) {
          <div reveal><app-project-card [p]="p" /></div>
        }
      </div>
    </div>
  </section>`,
})
export class Work {
  private readonly c = inject(Content);
  readonly t = this.c.ui;
  readonly featured = computed(() => this.c.projects().filter(p => p.featured));
  readonly filters: (Category | 'all')[] = ['all', 'personal', 'client', 'government'];
  readonly filter = signal<Category | 'all'>('all');
  readonly more = computed(() => {
    const rest = this.c.projects().filter(p => !p.featured);
    return this.filter() === 'all' ? rest : rest.filter(p => p.category === this.filter());
  });
}
