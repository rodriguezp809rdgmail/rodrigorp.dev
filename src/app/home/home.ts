import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Content } from '../i18n/content';
import { Glance } from './glance';
import { Hero } from './hero';
import { Work } from './work';
import { About, Contact, Experience, Marquee, Testimonials } from './sections';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, Glance, Marquee, Work, Experience, About, Testimonials, Contact],
  template: `
    <app-hero />
    <app-glance />
    <app-marquee />
    <app-work />
    <app-experience />
    <app-about />
    <app-testimonials />
    <app-contact />`,
})
export default class Home {
  constructor() {
    // Case-study pages overwrite these; restore the defaults (in the current language) when coming back home.
    const title = inject(Title), meta = inject(Meta), ui = inject(Content).ui;
    effect(() => {
      const m = ui().meta;
      title.setTitle(m.title);
      meta.updateTag({ name: 'description', content: m.description });
      meta.updateTag({ property: 'og:title', content: m.og });
      meta.updateTag({ property: 'og:description', content: m.description });
      meta.updateTag({ property: 'og:image', content: 'https://www.rodrigorp.dev/og.png' });
    });
  }
}
