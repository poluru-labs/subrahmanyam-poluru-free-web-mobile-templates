import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Labelwise — Three sample datasets',
    data: { heading: 'Three sample datasets' },
  },
  {
    path: 'datasets',
    loadComponent: () =>
      import('./pages/datasets/datasets.component').then((m) => m.DatasetsComponent),
    title: 'Labelwise — Three sample datasets',
    data: { heading: 'Three sample datasets' },
  },
  {
    path: 'queue',
    loadComponent: () => import('./pages/queue/queue.component').then((m) => m.QueueComponent),
    title: 'Labelwise — Three sample queue rows',
    data: { heading: 'Three sample queue rows' },
  },
  {
    path: 'quality',
    loadComponent: () =>
      import('./pages/quality/quality.component').then((m) => m.QualityComponent),
    title: 'Labelwise — Three sample quality rows',
    data: { heading: 'Three sample quality rows' },
  },
  { path: '**', redirectTo: '' },
];
