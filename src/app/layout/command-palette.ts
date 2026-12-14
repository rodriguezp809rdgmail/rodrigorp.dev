import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Content } from '../i18n/content';
import { PROFILE } from '../data/profile';

interface Cmd { label: string; hint: string; run: () => void; }

/** ⌘K / Ctrl+K palette to jump anywhere on the site. Native <dialog> handles focus trapping and Esc. */
@Component({
  selector: 'app-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
  <dialog #dlg (close)="query.set('')" (click)="onBackdrop($event)"
    class="m-auto mt-[12vh] w-[min(640px,92vw)] rounded-2xl border border-white/10 bg-panel/95 p-0 text-slate-200 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm">
    <div class="flex items-center gap-3 border-b border-white/10 px-4">
      <span class="text-slate-400" aria-hidden="true">⌘</span>
      <input #inp class="w-full bg-transparent py-4 text-base text-white outline-none placeholder:text-slate-400"
        [placeholder]="t().palette.placeholder" [attr.aria-label]="t().palette.search"
        [value]="query()" (input)="query.set(inp.value); active.set(0)" (keydown)="nav($event)">
      <kbd class="rounded border border-white/10 px-1.5 text-[10px] text-slate-400">ESC</kbd>
    </div>
    <ul class="max-h-[50vh] overflow-y-auto p-2" role="listbox">
      @for (c of results(); track c.label; let i = $index) {
        <li role="option" [attr.aria-selected]="i === active()">
          <button type="button" (click)="exec(c)" (mouseenter)="active.set(i)" [attr.data-active]="i === active() || null"
            class="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm"
            [class.bg-white/10]="i === active()">
            <span>{{ c.label }}</span><span class="text-xs text-slate-400">{{ c.hint }}</span>
          </button>
        </li>
      } @empty {
        <li class="px-3 py-6 text-center text-sm text-slate-400">{{ t().palette.none }}</li>
      }
    </ul>
  </dialog>`,
})
export class CommandPalette {
  private readonly router = inject(Router);
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private readonly inp = viewChild.required<ElementRef<HTMLInputElement>>('inp');
  readonly query = signal('');
  readonly active = signal(0);

  private readonly c = inject(Content);
  readonly t = this.c.ui;

  private readonly cmds = computed<Cmd[]>(() => {
    const t = this.t(), p = t.palette, n = t.nav, lang = this.c.lang;
    const go = (fragment: string) => () => this.router.navigate([lang.home()], { fragment });
    return [
      { label: n.work, hint: p.section, run: go('work') },
      { label: n.experience, hint: p.section, run: go('experience') },
      { label: n.about, hint: p.section, run: go('about') },
      { label: n.contact, hint: p.section, run: go('contact') },
      ...this.c.projects().map(x => ({ label: x.title, hint: x.caseStudy ? p.caseStudy : p.project, run: () => this.router.navigate(lang.work(x.slug)) })),
      { label: p.cv, hint: p.action, run: () => window.open(PROFILE.cv, '_blank') },
      { label: p.copy, hint: p.action, run: () => navigator.clipboard?.writeText(PROFILE.email) },
      { label: p.lang, hint: p.action, run: () => lang.switchTo(lang.code() === 'es' ? 'en' : 'es') },
      { label: p.linkedin, hint: p.link, run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
      { label: p.github, hint: p.link, run: () => window.open(PROFILE.github, '_blank', 'noopener') },
    ];
  });

  readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q ? this.cmds().filter(c => (c.label + ' ' + c.hint).toLowerCase().includes(q)) : this.cmds();
  });

  open() { this.dlg().nativeElement.showModal(); this.inp().nativeElement.focus(); }

  onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); this.open(); }
  }

  nav(e: KeyboardEvent) {
    const n = this.results().length;
    if (e.key === 'ArrowDown') { e.preventDefault(); this.active.update(i => (i + 1) % Math.max(n, 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); this.active.update(i => (i - 1 + n) % Math.max(n, 1)); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') this.dlg().nativeElement.querySelectorAll('[role=option]')[this.active()]?.scrollIntoView({ block: 'nearest' });
    if (e.key === 'Enter') { const c = this.results()[this.active()]; if (c) this.exec(c); }
  }

  exec(c: Cmd) { this.dlg().nativeElement.close(); c.run(); }

  onBackdrop(e: MouseEvent) { if (e.target === this.dlg().nativeElement) this.dlg().nativeElement.close(); }
}
