import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Pixelflow — Three sample assets',
    data: { heading: 'Three sample assets' },
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./pages/gallery/gallery.component').then((m) => m.GalleryComponent),
    title: 'Pixelflow — Three sample assets',
    data: { heading: 'Three sample assets' },
  },
  {
    path: 'collections',
    loadComponent: () =>
      import('./pages/collections/collections.component').then((m) => m.CollectionsComponent),
    title: 'Pixelflow — Three sample collections',
    data: { heading: 'Three sample collections' },
  },
  {
    path: 'usage',
    loadComponent: () => import('./pages/usage/usage.component').then((m) => m.UsageComponent),
    title: 'Pixelflow — Three sample usage rows',
    data: { heading: 'Three sample usage rows' },
  },
  { path: '**', redirectTo: '' },
];
