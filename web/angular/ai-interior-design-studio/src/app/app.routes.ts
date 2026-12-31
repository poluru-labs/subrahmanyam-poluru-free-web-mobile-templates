import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Roomcraft — Three sample projects',
    data: { heading: 'Three sample projects' },
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Roomcraft — Three sample projects',
    data: { heading: 'Three sample projects' },
  },
  {
    path: 'moodboards',
    loadComponent: () =>
      import('./pages/moodboards/moodboards.component').then((m) => m.MoodboardsComponent),
    title: 'Roomcraft — Three sample moodboards',
    data: { heading: 'Three sample moodboards' },
  },
  {
    path: 'vendors',
    loadComponent: () =>
      import('./pages/vendors/vendors.component').then((m) => m.VendorsComponent),
    title: 'Roomcraft — Three sample vendor rows',
    data: { heading: 'Three sample vendor rows' },
  },
  { path: '**', redirectTo: '' },
];
