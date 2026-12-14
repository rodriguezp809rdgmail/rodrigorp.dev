import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lang } from './i18n/lang';
import { Footer, Nav } from './layout/shell';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Nav, Footer],
  template: `<app-nav /><main id="main"><router-outlet /></main><app-footer />`,
})
export class App {
  constructor() {
    const lang = inject(Lang); // created before the first navigation so it sees NavigationStart
    afterNextRender(() => lang.autoDetect());
  }
}
