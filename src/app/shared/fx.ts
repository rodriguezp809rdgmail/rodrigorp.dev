import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Fades/slides an element in the first time it enters the viewport. */
@Directive({ selector: '[reveal]', host: { class: 'reveal', '[style.--d]': 'delay() + "ms"' } })
export class Reveal {
  readonly delay = input(0, { alias: 'reveal', transform: (v: unknown) => Number(v) || 0 });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const io = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { el.classList.add('is-in'); io.disconnect(); }
      }, { threshold: 0.12 });
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}

/** Feeds the cursor position into --mx/--my for the .spotlight glow. */
@Directive({ selector: '[spotlight]', host: { class: 'spotlight', '(pointermove)': 'move($event)' } })
export class Spotlight {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  move(e: PointerEvent) {
    const r = this.el.getBoundingClientRect();
    this.el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    this.el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
