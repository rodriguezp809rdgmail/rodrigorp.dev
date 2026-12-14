import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Content } from '../i18n/content';
import { Reveal } from '../shared/fx';

/** Recruiter-facing summary: the facts a hiring manager checks in the first 30 seconds, plus the fastest ways to reach me. */
@Component({
  selector: 'app-glance',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
  <section class="relative pb-8 pt-4" [attr.aria-label]="t().glance.title">
    <div class="container-x">
      <div reveal class="glass overflow-hidden rounded-3xl">
        <div class="grid gap-0 lg:grid-cols-[1fr_auto]">
          <dl class="grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
            @for (g of p().glance; track g.k) {
              <div class="bg-ink/80 p-5">
                <dt class="text-[11px] uppercase tracking-[0.2em] text-sky-300/80">{{ g.k }}</dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-white">{{ g.v }}</dd>
              </div>
            }
          </dl>
          <div class="flex flex-col justify-center gap-2.5 border-t border-white/5 bg-gradient-to-br from-brand/10 to-brand-3/10 p-6 lg:w-72 lg:border-l lg:border-t-0">
            <p class="eyebrow">{{ t().glance.eyebrow }}</p>
            <a [href]="p().cv" target="_blank" rel="noopener" class="btn-primary w-full">{{ t().nav.cv }} ↓</a>
            @if (p().calendar) {
              <a [href]="p().calendar" target="_blank" rel="noopener" class="btn-ghost w-full">{{ t().glance.call }}</a>
            }
            <a [href]="whatsapp()" target="_blank" rel="noopener" class="btn-ghost w-full">{{ t().glance.whatsapp }}</a>
            <a [href]="'mailto:' + p().email" class="btn-ghost w-full">{{ t().glance.email }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`,
})
export class Glance {
  private readonly c = inject(Content);
  readonly p = this.c.profile;
  readonly t = this.c.ui;
  readonly whatsapp = computed(() => `${this.p().whatsapp}?text=${encodeURIComponent(this.t().glance.waText)}`);
}
