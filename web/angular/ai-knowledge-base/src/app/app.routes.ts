import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Handbook — Three sample articles',
    data: { heading: 'Three sample articles' },
  },
  {
    path: 'articles',
    loadComponent: () =>
      import('./pages/articles/articles.component').then((m) => m.ArticlesComponent),
    title: 'Handbook — Three sample articles',
    data: { heading: 'Three sample articles' },
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/categories/categories.component').then((m) => m.CategoriesComponent),
    title: 'Handbook — Three sample category rows',
    data: { heading: 'Three sample category rows' },
  },
  {
    path: 'analytics',
    loadComponent: () =>
      import('./pages/analytics/analytics.component').then((m) => m.AnalyticsComponent),
    title: 'Handbook — Three sample search terms',
    data: { heading: 'Three sample search terms' },
  },
  { path: '**', redirectTo: '' },
];
