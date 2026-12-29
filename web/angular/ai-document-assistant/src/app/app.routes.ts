import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Docline — Three sample documents',
    data: { heading: 'Three sample documents' },
  },
  {
    path: 'documents',
    loadComponent: () =>
      import('./pages/documents/documents.component').then((m) => m.DocumentsComponent),
    title: 'Docline — Three sample documents',
    data: { heading: 'Three sample documents' },
  },
  {
    path: 'reviews',
    loadComponent: () =>
      import('./pages/reviews/reviews.component').then((m) => m.ReviewsComponent),
    title: 'Docline — Three sample reviews',
    data: { heading: 'Three sample reviews' },
  },
  {
    path: 'templates',
    loadComponent: () =>
      import('./pages/templates/templates.component').then((m) => m.TemplatesComponent),
    title: 'Docline — Three sample templates',
    data: { heading: 'Three sample templates' },
  },
  { path: '**', redirectTo: '' },
];
