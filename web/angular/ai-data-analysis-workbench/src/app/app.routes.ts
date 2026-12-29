import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Metriclab — Three sample datasets',
    data: { heading: 'Three sample datasets' },
  },
  {
    path: 'datasets',
    loadComponent: () =>
      import('./pages/datasets/datasets.component').then((m) => m.DatasetsComponent),
    title: 'Metriclab — Three sample datasets',
    data: { heading: 'Three sample datasets' },
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports.component').then((m) => m.ReportsComponent),
    title: 'Metriclab — Three sample reports',
    data: { heading: 'Three sample reports' },
  },
  {
    path: 'notebooks',
    loadComponent: () =>
      import('./pages/notebooks/notebooks.component').then((m) => m.NotebooksComponent),
    title: 'Metriclab — Three sample notebooks',
    data: { heading: 'Three sample notebooks' },
  },
  { path: '**', redirectTo: '' },
];
