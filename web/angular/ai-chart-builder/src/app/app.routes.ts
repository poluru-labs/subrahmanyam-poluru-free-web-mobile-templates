import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Chartsmith — Four sample charts',
    data: { heading: 'Four sample charts' },
  },
  {
    path: 'charts',
    loadComponent: () => import('./pages/charts/charts.component').then((m) => m.ChartsComponent),
    title: 'Chartsmith — Four sample charts',
    data: { heading: 'Four sample charts' },
  },
  {
    path: 'datasets',
    loadComponent: () =>
      import('./pages/datasets/datasets.component').then((m) => m.DatasetsComponent),
    title: 'Chartsmith — Three sample datasets',
    data: { heading: 'Three sample datasets' },
  },
  {
    path: 'sharing',
    loadComponent: () =>
      import('./pages/sharing/sharing.component').then((m) => m.SharingComponent),
    title: 'Chartsmith — Three sample embed rows',
    data: { heading: 'Three sample embed rows' },
  },
  { path: '**', redirectTo: '' },
];
