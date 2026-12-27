import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Reviewkit — Three sample reviews',
    data: { heading: 'Three sample reviews' },
  },
  {
    path: 'reviews',
    loadComponent: () =>
      import('./pages/reviews/reviews.component').then((m) => m.ReviewsComponent),
    title: 'Reviewkit — Three sample reviews',
    data: { heading: 'Three sample reviews' },
  },
  {
    path: 'repositories',
    loadComponent: () =>
      import('./pages/repositories/repositories.component').then((m) => m.RepositoriesComponent),
    title: 'Reviewkit — Three sample repositories',
    data: { heading: 'Three sample repositories' },
  },
  {
    path: 'metrics',
    loadComponent: () =>
      import('./pages/metrics/metrics.component').then((m) => m.MetricsComponent),
    title: 'Reviewkit — Three sample metrics',
    data: { heading: 'Three sample metrics' },
  },
  { path: '**', redirectTo: '' },
];
