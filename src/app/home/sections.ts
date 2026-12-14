import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Content } from '../i18n/content';
import { Reveal, Spotlight } from '../shared/fx';

@Component({
  selector: 'app-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
    <p class="sr-only">{{ c.ui().marquee }}: {{ orgs().join(', ') }}</p>
    <div class="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-lg text-slate-400" aria-hidden="true">
      @for (x of loop(); track $index) {
        <span>{{ x }}</span><span class="text-brand/50">✦</span>
      }
    </div>
  </div>`,
})
export class Marquee {
  readonly c = inject(Content);
  private readonly tech = ['Angular', 'React', 'Next.js', '.NET', 'TypeScript', 'PostgreSQL', 'Tauri', 'Azure DevOps'];
  // Company names come from the experience data so they follow the language.
  readonly orgs = () => this.c.jobs().filter(j => j.company !== 'Independent' && j.company !== 'Independiente').map(j => j.company.replace(/\s*\(.*\)$/, ''));
  readonly loop = () => [...this.orgs(), ...this.tech, ...this.orgs(), ...this.tech];
}

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, Spotlight],
  template: `
  <section id="experience" class="py-24 sm:py-32">
    <div class="container-x">
      <p reveal class="eyebrow">{{ t().exp.eyebrow }}</p>
      <h2 reveal="80" class="h-section mt-3">{{ t().exp.title }} <span class="text-gradient">{{ t().exp.titleHi }}</span></h2>

      <ol class="relative mt-14 space-y-8 before:absolute before:left-[11px] before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-brand before:via-brand-2 before:to-transparent sm:before:left-[15px]">
        @for (j of c.jobs(); track j.company + j.dates; let first = $first) {
          <li reveal class="relative pl-10 sm:pl-14">
            <span class="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-ink sm:h-8 sm:w-8">
              <span class="h-2.5 w-2.5 rounded-full" [class]="first ? 'pulse-dot bg-emerald-400' : 'bg-brand'"></span>
            </span>
            <article spotlight class="glass rounded-3xl p-6 sm:p-8">
              <header class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 class="text-xl font-semibold">{{ j.title }} <span class="text-slate-400">· {{ j.company }}</span></h3>
                <p class="text-sm text-slate-400">{{ j.dates }}</p>
              </header>
              <p class="mt-1 text-xs text-slate-400">{{ j.location }}</p>
              @if (j.summary) { <p class="mt-4 text-slate-300">{{ j.summary }}</p> }
              @if (j.bullets.length) {
                <ul class="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  @for (b of j.bullets; track b) { <li class="flex gap-3"><span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand"></span>{{ b }}</li> }
                </ul>
              }
              <ul class="mt-5 flex flex-wrap gap-1.5" [attr.aria-label]="t().exp.stack">
                @for (s of j.stack; track s) { <li class="chip !text-[11px]">{{ s }}</li> }
              </ul>
            </article>
          </li>
        }
        <li reveal class="relative pl-10 sm:pl-14">
          <span class="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-ink text-xs sm:h-8 sm:w-8">🎓</span>
          <article class="glass rounded-3xl p-6 sm:p-8">
            <h3 class="text-xl font-semibold">{{ c.education().degree }}</h3>
            <p class="mt-1 text-sm text-slate-400">{{ c.education().school }} · {{ c.education().place }}</p>
            <p class="mt-3 text-sm text-slate-300">{{ c.education().languages }}</p>
          </article>
        </li>
      </ol>
    </div>
  </section>`,
})
export class Experience {
  readonly c = inject(Content);
  readonly t = this.c.ui;
}

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, Spotlight],
  template: `
  <section id="about" class="relative py-24 sm:py-32">
    <div class="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
      <div reveal class="relative">
        <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/30 to-brand-3/20 blur-2xl"></div>
        <img src="/img/people/rodrigo-portrait.jpg" alt="Rodrigo Rodríguez" width="640" height="1199" loading="lazy"
             class="relative aspect-[4/5] w-full rounded-[2rem] border border-white/10 object-cover object-top">
      </div>
      <div>
        <p reveal class="eyebrow">{{ t().about.eyebrow }}</p>
        <h2 reveal="80" class="h-section mt-3">{{ t().about.title }} <span class="text-gradient">{{ t().about.titleHi }}</span> {{ t().about.titleEnd }}</h2>
        @for (para of p().about; track $index) { <p [reveal]="120 + $index * 60" class="mt-5 leading-relaxed text-slate-300">{{ para }}</p> }

        <div class="mt-10 grid gap-4 sm:grid-cols-2">
          @for (g of p().stack; track g.group; let i = $index) {
            <div [reveal]="i * 70" spotlight class="glass rounded-2xl p-5">
              <p class="text-xs uppercase tracking-widest text-sky-300/80">{{ g.group }}</p>
              <ul class="mt-3 flex flex-wrap gap-1.5">
                @for (s of g.items; track s) { <li class="chip">{{ s }}</li> }
              </ul>
            </div>
          }
        </div>
      </div>
    </div>

    <div class="container-x mt-24">
      <h3 reveal class="text-2xl font-semibold">{{ t().about.how }}</h3>
      <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        @for (x of p().principles; track x.title; let i = $index) {
          <div [reveal]="i * 80" spotlight class="glass rounded-2xl p-6">
            <p class="font-display text-4xl font-bold text-white/10">0{{ i + 1 }}</p>
            <h4 class="mt-2 font-semibold">{{ x.title }}</h4>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ x.text }}</p>
          </div>
        }
      </div>
    </div>
  </section>`,
})
export class About {
  private readonly c = inject(Content);
  readonly p = this.c.profile;
  readonly t = this.c.ui;
}

@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
  <section class="py-24">
    <div class="container-x">
      <p reveal class="eyebrow">{{ t().testimonials.eyebrow }}</p>
      <h2 reveal="80" class="h-section mt-3">{{ t().testimonials.title }}</h2>
      <div class="mt-12 grid gap-5 md:grid-cols-3">
        @for (q of p().testimonials; track q.name; let i = $index) {
          <figure [reveal]="i * 90" class="glass flex flex-col rounded-3xl p-7">
            <span class="font-display text-5xl leading-none text-gradient" aria-hidden="true">“</span>
            <blockquote class="mt-2 flex-1 leading-relaxed text-slate-300" lang="en">{{ q.quote }}</blockquote>
            <figcaption class="mt-6 flex items-center gap-3">
              @if (q.photo) {
                <img [src]="q.photo" [alt]="q.name" width="40" height="40" loading="lazy" class="h-10 w-10 rounded-full object-cover">
              } @else {
                <span class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-sm font-bold text-ink">{{ initials(q.name) }}</span>
              }
              <span><span class="block font-semibold text-white">{{ q.name }}</span><span class="text-sm text-slate-400">{{ q.org }}</span></span>
            </figcaption>
          </figure>
        }
      </div>
    </div>
  </section>`,
})
export class Testimonials {
  private readonly c = inject(Content);
  readonly p = this.c.profile;
  readonly t = this.c.ui;
  initials(n: string) { return n.split(' ').map(w => w[0]).join('').slice(0, 2); }
}

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
  <section id="contact" class="relative overflow-hidden py-24 sm:py-32">
    <div class="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand/20 via-brand-2/20 to-brand-3/20 blur-3xl"></div>
    <div class="container-x grid gap-12 lg:grid-cols-2">
      <div>
        <p reveal class="eyebrow">{{ t().contact.eyebrow }}</p>
        <h2 reveal="80" class="mt-3 text-4xl font-bold sm:text-6xl">{{ t().contact.title }} <span class="text-gradient">{{ t().contact.titleHi }}</span></h2>
        <p reveal="160" class="mt-6 max-w-md text-lg text-slate-300">{{ t().contact.text }}</p>
        <div reveal="240" class="mt-8 flex flex-wrap gap-2">
          @for (a of p().availability; track a) { <span class="chip">✓ {{ a }}</span> }
        </div>
        <div reveal="320" class="mt-10 space-y-3">
          <button type="button" (click)="copy()" class="group flex items-center gap-3 text-left text-lg text-white">
            <span class="glass flex h-11 w-11 items-center justify-center rounded-full">@</span>
            <span>{{ p().email }}<span class="block text-xs text-slate-400">{{ copied() ? t().contact.copied : t().contact.copy }}</span></span>
          </button>
          <div class="flex flex-wrap gap-3 pt-2">
            @if (p().calendar) { <a [href]="p().calendar" target="_blank" rel="noopener" class="btn-primary !py-2">{{ t().glance.call }}</a> }
            <a [href]="p().whatsapp + '?text=' + waText()" target="_blank" rel="noopener" class="btn-ghost !py-2">WhatsApp ↗</a>
            <a [href]="p().linkedin" target="_blank" rel="noopener" class="btn-ghost !py-2">LinkedIn ↗</a>
            <a [href]="p().github" target="_blank" rel="noopener" class="btn-ghost !py-2">GitHub ↗</a>
            <a [href]="p().cv" target="_blank" rel="noopener" class="btn-ghost !py-2">{{ t().contact.cv }}</a>
          </div>
        </div>
      </div>

      <form reveal="200" class="glass space-y-4 rounded-3xl p-6 sm:p-8" (submit)="send($event)" novalidate>
        @if (state() === 'sent') {
          <div class="py-16 text-center">
            <p class="text-5xl">🚀</p>
            <p class="mt-4 font-display text-2xl text-white">{{ t().contact.sentTitle }}</p>
            <p class="mt-2 text-slate-400">{{ t().contact.sentText }}</p>
          </div>
        } @else {
          <div>
            <label for="name" class="text-sm text-slate-300">{{ t().contact.name }}</label>
            <input id="name" name="name" required autocomplete="name" class="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition focus:border-sky-400/60">
          </div>
          <div>
            <label for="email" class="text-sm text-slate-300">{{ t().contact.email }}</label>
            <input id="email" name="email" type="email" required autocomplete="email" class="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition focus:border-sky-400/60">
          </div>
          <div>
            <label for="company" class="text-sm text-slate-300">{{ t().contact.company }} <span class="text-slate-400">{{ t().contact.optional }}</span></label>
            <input id="company" name="company" autocomplete="organization" class="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition focus:border-sky-400/60">
          </div>
          <div>
            <label for="message" class="text-sm text-slate-300">{{ t().contact.message }}</label>
            <textarea id="message" name="message" required rows="4" class="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition focus:border-sky-400/60"></textarea>
          </div>
          <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true">
          @if (error()) { <p class="text-sm text-rose-300" role="alert">{{ error() }}</p> }
          <button type="submit" class="btn-primary w-full" [disabled]="state() === 'sending'">
            {{ state() === 'sending' ? t().contact.sending : t().contact.send }}
          </button>
        }
      </form>
    </div>
  </section>`,
})
export class Contact {
  private readonly c = inject(Content);
  readonly p = this.c.profile;
  readonly t = this.c.ui;
  readonly waText = () => encodeURIComponent(this.t().glance.waText);
  readonly copied = signal(false);
  readonly state = signal<'idle' | 'sending' | 'sent'>('idle');
  readonly error = signal('');

  copy() { navigator.clipboard?.writeText(this.p().email).then(() => this.copied.set(true)); }

  async send(e: SubmitEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    if (!form.checkValidity()) { this.error.set(this.t().contact.invalid); form.reportValidity(); return; }
    this.error.set(''); this.state.set('sending');
    try {
      const data = new FormData(form);
      data.append('_language', this.c.lang.code());
      const res = await fetch(this.p().formspree, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      this.state.set('sent');
    } catch {
      this.state.set('idle');
      this.error.set(`${this.t().contact.failed} ${this.p().email}.`);
    }
  }
}
