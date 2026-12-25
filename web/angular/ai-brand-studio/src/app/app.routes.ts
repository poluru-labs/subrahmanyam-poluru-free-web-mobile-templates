import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Brandmark — Four sample assets',
    data: { heading: 'Four sample assets' },
  },
  {
    path: 'assets',
    loadComponent: () => import('./pages/assets/assets.component').then((m) => m.AssetsComponent),
    title: 'Brandmark — Four sample assets',
    data: { heading: 'Four sample assets' },
  },
  {
    path: 'guidelines',
    loadComponent: () =>
      import('./pages/guidelines/guidelines.component').then((m) => m.GuidelinesComponent),
    title: 'Brandmark — Four sample guideline sections',
    data: { heading: 'Four sample guideline sections' },
  },
  {
    path: 'approvals',
    loadComponent: () =>
      import('./pages/approvals/approvals.component').then((m) => m.ApprovalsComponent),
    title: 'Brandmark — Three sample approvals',
    data: { heading: 'Three sample approvals' },
  },
  { path: '**', redirectTo: '' },
];
