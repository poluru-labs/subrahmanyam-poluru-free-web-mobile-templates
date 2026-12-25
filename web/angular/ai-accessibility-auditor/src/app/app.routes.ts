import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Clearpath — Four sample findings',
    data: { heading: 'Four sample findings' },
  },
  {
    path: 'findings',
    loadComponent: () =>
      import('./pages/findings/findings.component').then((m) => m.FindingsComponent),
    title: 'Clearpath — Sample finding list',
    data: { heading: 'Sample finding list' },
  },
  {
    path: 'pages',
    loadComponent: () =>
      import('./pages/page-inventory/page-inventory.component').then(
        (m) => m.PageInventoryComponent,
      ),
    title: 'Clearpath — Four sample pages',
    data: { heading: 'Four sample pages' },
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports.component').then((m) => m.ReportsComponent),
    title: 'Clearpath — Three sample reports',
    data: { heading: 'Three sample reports' },
  },
  { path: '**', redirectTo: '' },
];
