import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Shieldline — Three sample cases',
    data: { heading: 'Three sample cases' },
  },
  {
    path: 'cases',
    loadComponent: () => import('./pages/cases/cases.component').then((m) => m.CasesComponent),
    title: 'Shieldline — Three sample cases',
    data: { heading: 'Three sample cases' },
  },
  {
    path: 'signals',
    loadComponent: () =>
      import('./pages/signals/signals.component').then((m) => m.SignalsComponent),
    title: 'Shieldline — Three sample signals',
    data: { heading: 'Three sample signals' },
  },
  {
    path: 'dispositions',
    loadComponent: () =>
      import('./pages/dispositions/dispositions.component').then((m) => m.DispositionsComponent),
    title: 'Shieldline — Three sample dispositions',
    data: { heading: 'Three sample dispositions' },
  },
  { path: '**', redirectTo: '' },
];
