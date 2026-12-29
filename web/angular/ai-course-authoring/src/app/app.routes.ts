import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Courseline — Three sample courses',
    data: { heading: 'Three sample courses' },
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./pages/courses/courses.component').then((m) => m.CoursesComponent),
    title: 'Courseline — Three sample courses',
    data: { heading: 'Three sample courses' },
  },
  {
    path: 'modules',
    loadComponent: () =>
      import('./pages/modules/modules.component').then((m) => m.ModulesComponent),
    title: 'Courseline — Three sample modules',
    data: { heading: 'Three sample modules' },
  },
  {
    path: 'publish',
    loadComponent: () =>
      import('./pages/publish/publish.component').then((m) => m.PublishComponent),
    title: 'Courseline — Three sample schedule rows',
    data: { heading: 'Three sample schedule rows' },
  },
  { path: '**', redirectTo: '' },
];
