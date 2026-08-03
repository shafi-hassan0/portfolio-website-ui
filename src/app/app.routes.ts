import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./features/experience/experience').then((m) => m.Experience),
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'projects/:id',
    loadComponent: () =>
      import('./features/projects/project-detail/project-detail').then(
        (m) => m.ProjectDetail,
      ),
  },
  {
    path: 'skills',
    loadComponent: () =>
      import('./features/skills/skills').then((m) => m.Skills),
  },
  {
    path: 'certifications',
    loadComponent: () =>
      import('./features/certifications/certifications').then(
        (m) => m.Certifications,
      ),
  },
  {
    path: 'education',
    loadComponent: () =>
      import('./features/education/education').then((m) => m.Education),
  },
  {
    path: 'resume',
    loadComponent: () =>
      import('./features/resume/resume').then((m) => m.Resume),
  },
  {
    path: 'now',
    loadComponent: () => import('./features/now/now').then((m) => m.Now),
  },
  {
    path: 'playground',
    loadComponent: () =>
      import('./features/playground/playground').then((m) => m.Playground),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
