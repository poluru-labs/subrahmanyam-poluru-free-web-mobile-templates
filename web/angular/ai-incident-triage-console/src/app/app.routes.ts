import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Opsbridge — Three sample incidents',
    data: { heading: 'Three sample incidents' },
  },
  {
    path: 'incidents',
    loadComponent: () =>
      import('./pages/incidents/incidents.component').then((m) => m.IncidentsComponent),
    title: 'Opsbridge — Three sample incidents',
    data: { heading: 'Three sample incidents' },
  },
  {
    path: 'on-call',
    loadComponent: () => import('./pages/on-call/on-call.component').then((m) => m.OnCallComponent),
    title: 'Opsbridge — Three sample on-call rows',
    data: { heading: 'Three sample on-call rows' },
  },
  {
    path: 'postmortems',
    loadComponent: () =>
      import('./pages/postmortems/postmortems.component').then((m) => m.PostmortemsComponent),
    title: 'Opsbridge — Three sample postmortems',
    data: { heading: 'Three sample postmortems' },
  },
  { path: '**', redirectTo: '' },
];
