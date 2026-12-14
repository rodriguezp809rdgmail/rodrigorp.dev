import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../data/profile';
import { Content } from '../i18n/content';
import { Cover } from '../home/work';
import { Reveal, Spotlight } from '../shared/fx';

@Component({
  selector: 'app-case-study',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Reveal, Spotlight, Cover],
  template: `
  @if (project(); as p) {
    <article class="relative pt-32 pb-24">
      <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
           [style.background]="'radial-gradient(ellipse at 50% 0%, ' + p.accent + '30, transparent 65%)'"></div>

      <div class="container-x">
        <a [routerLink]="c.lang.home()" fragment="work" class="text-sm text-slate-400 hover:text-white">{{ t().cs.back }}</a>
        <div class="mt-6 flex flex-wrap gap-2">
          <span class="chip">{{ t().category[p.category] }}</span><span class="chip">{{ p.year }}</span><span class="chip">{{ p.status }}</span>
        </div>
        <h1 reveal class="mt-5 text-5xl font-bold sm:text-7xl">{{ p.title }}</h1>
        <p reveal="80" class="mt-3 font-display text-xl sm:text-2xl" [style.color]="p.accent">{{ p.tagline }}</p>
        <p reveal="160" class="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{{ p.summary }}</p>
        <div reveal="200" class="mt-6 flex flex-wrap items-center gap-3">
          @if (p.live) { <a [href]="p.live.url" target="_blank" rel="noopener" class="btn-primary">{{ t().cs.visit }} {{ p.live.label }} ↗</a> }
          <a [routerLink]="c.lang.home()" fragment="contact" class="btn-ghost">{{ t().cs.walkthrough }}</a>
        </div>

        @if (p.video; as v) {
          <div reveal="240" class="mt-14">
            <p class="eyebrow mb-4">▶ {{ t().cs.demo }}</p>
            <video [src]="v.src" [poster]="v.poster" controls playsinline preload="none" muted
              class="w-full rounded-3xl border border-white/10 bg-panel" [style.box-shadow]="'0 40px 120px -40px ' + p.accent + '66'"></video>
            <p class="mt-2 text-xs text-slate-400">{{ t().cs.demoNote }}</p>
          </div>
        }

        <!-- Gallery -->
        <div reveal="240" class="mt-14">
          <div class="overflow-hidden rounded-3xl border border-white/10 bg-panel shadow-2xl"
               [style.box-shadow]="'0 40px 120px -40px ' + p.accent + '66'">
            @if (p.images.length) {
              <button type="button" class="block w-full cursor-zoom-in" (click)="zoom()" [attr.aria-label]="t().cs.zoom">
                <img [src]="p.images[active()]" [alt]="p.title + ' — ' + (active() + 1)" class="w-full object-cover object-top">
              </button>
            } @else {
              <div class="aspect-[16/7]"><app-cover [p]="p" /></div>
            }
          </div>
          @if (p.images.length > 1) {
            <div class="mt-4 flex gap-3 overflow-x-auto pb-2">
              @for (img of p.images; track img; let i = $index) {
                <button type="button" (click)="active.set(i)" [attr.aria-label]="t().cs.show + ' ' + (i + 1)"
                  class="shrink-0 overflow-hidden rounded-xl border-2 transition" [class]="i === active() ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'">
                  <img [src]="img" alt="" loading="lazy" class="h-20 w-32 object-cover object-top">
                </button>
              }
            </div>
          }
          @if (p.demoData) { <p class="mt-2 text-xs text-slate-400">{{ t().cs.fictional }}</p> }
        </div>

        <!-- Role + stack -->
        <div class="mt-20 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div reveal>
            <p class="eyebrow">{{ t().cs.role }}</p>
            <p class="mt-3 text-lg leading-relaxed text-white">{{ p.role }}</p>
          </div>
          <div reveal="80">
            <p class="eyebrow">{{ t().cs.stack }}</p>
            <ul class="mt-4 flex flex-wrap gap-2">@for (x of p.tech; track x) { <li class="chip !text-sm">{{ x }}</li> }</ul>
          </div>
        </div>

        @if (p.caseStudy; as cs) {
          <section class="mt-24">
            <p reveal class="eyebrow">{{ t().cs.problem }}</p>
            <p reveal="80" class="mt-4 max-w-4xl font-display text-2xl leading-snug text-white sm:text-3xl">{{ cs.problem }}</p>
          </section>

          <section class="mt-24">
            <p reveal class="eyebrow">{{ t().cs.architecture }}</p>
            <div class="mt-8 grid gap-4 lg:grid-cols-4">
              @for (l of cs.architecture; track l.layer; let i = $index; let last = $last) {
                <div [reveal]="i * 120" class="relative">
                  <div spotlight class="glass h-full rounded-2xl p-5">
                    <p class="text-xs font-semibold uppercase tracking-widest" [style.color]="p.accent">{{ i + 1 }} · {{ l.layer }}</p>
                    <ul class="mt-4 space-y-2">
                      @for (it of l.items; track it) { <li class="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-200">{{ it }}</li> }
                    </ul>
                  </div>
                  @if (!last) {
                    <span class="absolute -right-4 top-1/2 z-10 hidden h-px w-4 lg:block" [style.background]="p.accent"></span>
                  }
                </div>
              }
            </div>
          </section>

          <section class="mt-24">
            <p reveal class="eyebrow">{{ t().cs.decisions }}</p>
            <div class="mt-8 grid gap-5 md:grid-cols-2">
              @for (d of cs.decisions; track d.title; let i = $index) {
                <div [reveal]="i * 80" spotlight class="glass rounded-2xl p-6">
                  <h3 class="text-lg font-semibold">{{ d.title }}</h3>
                  <p class="mt-2 leading-relaxed text-slate-400">{{ d.text }}</p>
                </div>
              }
            </div>
          </section>

          <section class="mt-24 grid gap-10 lg:grid-cols-2">
            <div>
              <p reveal class="eyebrow">{{ t().cs.hard }}</p>
              @for (h of cs.hardParts; track h.title; let i = $index) {
                <div [reveal]="i * 80" class="mt-6 border-l-2 pl-5" [style.border-color]="p.accent">
                  <h3 class="text-lg font-semibold">{{ h.title }}</h3>
                  <p class="mt-2 leading-relaxed text-slate-400">{{ h.text }}</p>
                </div>
              }
            </div>
            <div>
              <p reveal class="eyebrow">{{ t().cs.outcome }}</p>
              <ul class="mt-6 space-y-4">
                @for (o of cs.outcome; track o; let i = $index) {
                  <li [reveal]="i * 80" class="glass flex gap-4 rounded-2xl p-5 text-slate-200">
                    <span class="font-display font-bold" [style.color]="p.accent">✓</span>{{ o }}
                  </li>
                }
              </ul>
            </div>
          </section>
        } @else {
          <section class="mt-20">
            <p reveal class="eyebrow">{{ t().cs.highlights }}</p>
            <ul class="mt-6 grid gap-4 md:grid-cols-2">
              @for (h of p.highlights; track h; let i = $index) {
                <li [reveal]="i * 70" class="glass flex gap-4 rounded-2xl p-5 text-slate-200"><span [style.color]="p.accent">✦</span>{{ h }}</li>
              }
            </ul>
          </section>
        }

        <!-- Next / CTA -->
        <div class="mt-28 grid gap-5 md:grid-cols-2">
          <a [routerLink]="c.lang.work(next().slug)" spotlight class="glass group rounded-3xl p-8 transition hover:border-white/25">
            <p class="text-sm text-slate-400">{{ t().cs.next }}</p>
            <p class="mt-2 font-display text-3xl font-bold text-white">{{ next().title }} <span class="inline-block transition group-hover:translate-x-2">→</span></p>
            <p class="mt-1 text-slate-400">{{ next().tagline }}</p>
          </a>
          <div class="glass rounded-3xl p-8">
            <p class="text-sm text-slate-400">{{ t().cs.like }}</p>
            <p class="mt-2 font-display text-3xl font-bold text-white">{{ t().cs.talk }}</p>
            <div class="mt-4 flex flex-wrap gap-3">
              <a [routerLink]="c.lang.home()" fragment="contact" class="btn-primary !py-2">{{ t().cs.contactMe }}</a>
              <a [href]="cv" target="_blank" rel="noopener" class="btn-ghost !py-2">{{ t().cs.cv }}</a>
            </div>
          </div>
        </div>
      </div>
    </article>

    <dialog #lightbox (click)="lightbox.close()" class="m-auto max-h-[95vh] max-w-[95vw] bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur">
      <button type="button" class="chip fixed right-4 top-4 cursor-pointer !bg-black/70" (click)="lightbox.close()">✕ {{ t().nav.close }}</button>
      @if (p.images.length) { <img [src]="p.images[active()]" [alt]="p.title" class="max-h-[95vh] max-w-[95vw] rounded-xl"> }
    </dialog>
  } @else {
    <div class="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 class="text-5xl font-bold">{{ t().cs.notFound }}</h1>
      <a [routerLink]="c.lang.home()" fragment="work" class="btn-primary mt-8">{{ t().cs.seeAll }}</a>
    </div>
  }`,
})
export default class CaseStudy {
  readonly c = inject(Content);
  readonly t = this.c.ui;
  readonly slug = input.required<string>();
  readonly project = computed(() => this.c.project(this.slug()));
  readonly next = computed(() => {
    const all = this.c.projects();
    const i = all.findIndex(p => p.slug === this.slug());
    return all[(i + 1) % all.length];
  });
  readonly cv = PROFILE.cv;
  readonly active = signal(0);
  private readonly lightbox = viewChild<ElementRef<HTMLDialogElement>>('lightbox');

  constructor() {
    const title = inject(Title), meta = inject(Meta);
    effect(() => {
      const p = this.project();
      const ui = this.t();
      untracked(() => this.active.set(0)); // reset gallery when navigating between projects
      const t = p ? `${p.title} — ${p.tagline} | Rodrigo Rodríguez` : `${ui.cs.notFound} | Rodrigo Rodríguez`;
      title.setTitle(t);
      meta.updateTag({ property: 'og:title', content: t });
      if (p) {
        meta.updateTag({ name: 'description', content: p.summary });
        meta.updateTag({ property: 'og:description', content: p.summary });
        meta.updateTag({ property: 'og:image', content: PROFILE.site + (p.images[0] ?? '/og.png') });
      }
    });
  }

  zoom() { this.lightbox()?.nativeElement.showModal(); }
}
