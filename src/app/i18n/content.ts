import { Injectable, computed, inject } from '@angular/core';
import { EDUCATION, JOBS } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS, Project } from '../data/projects';
import { EDUCATION_ES, JOBS_ES, PROFILE_ES, PROJECTS_ES } from './es';
import { Lang } from './lang';
import { UI } from './ui';

const PROJECTS_IN_ES: Project[] = PROJECTS.map(p => ({ ...p, ...PROJECTS_ES[p.slug] }));

/** All copy for the current language. English data files are the source of truth for facts. */
@Injectable({ providedIn: 'root' })
export class Content {
  readonly lang = inject(Lang);
  private readonly es = computed(() => this.lang.code() === 'es');

  readonly ui = computed(() => UI[this.lang.code()]);
  readonly profile = computed(() => (this.es() ? PROFILE_ES : PROFILE));
  readonly jobs = computed(() => (this.es() ? JOBS_ES : JOBS));
  readonly education = computed(() => (this.es() ? EDUCATION_ES : EDUCATION));
  readonly projects = computed(() => (this.es() ? PROJECTS_IN_ES : PROJECTS));

  project(slug: string) { return this.projects().find(p => p.slug === slug); }
}
