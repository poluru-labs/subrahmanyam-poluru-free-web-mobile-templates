import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Linguapath — Three sample lessons',
    data: { heading: 'Three sample lessons' },
  },
  {
    path: 'lessons',
    loadComponent: () =>
      import('./pages/lessons/lessons.component').then((m) => m.LessonsComponent),
    title: 'Linguapath — Three sample lessons',
    data: { heading: 'Three sample lessons' },
  },
  {
    path: 'learners',
    loadComponent: () =>
      import('./pages/learners/learners.component').then((m) => m.LearnersComponent),
    title: 'Linguapath — Three sample learner rows',
    data: { heading: 'Three sample learner rows' },
  },
  {
    path: 'progress',
    loadComponent: () =>
      import('./pages/progress/progress.component').then((m) => m.ProgressComponent),
    title: 'Linguapath — Three sample progress rows',
    data: { heading: 'Three sample progress rows' },
  },
  { path: '**', redirectTo: '' },
];
