import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Helpline — Three sample tickets',
    data: { heading: 'Three sample tickets' },
  },
  {
    path: 'tickets',
    loadComponent: () =>
      import('./pages/tickets/tickets.component').then((m) => m.TicketsComponent),
    title: 'Helpline — Three sample tickets',
    data: { heading: 'Three sample tickets' },
  },
  {
    path: 'teams',
    loadComponent: () => import('./pages/teams/teams.component').then((m) => m.TeamsComponent),
    title: 'Helpline — Three sample teams',
    data: { heading: 'Three sample teams' },
  },
  {
    path: 'satisfaction',
    loadComponent: () =>
      import('./pages/satisfaction/satisfaction.component').then((m) => m.SatisfactionComponent),
    title: 'Helpline — Three sample status rows',
    data: { heading: 'Three sample status rows' },
  },
  { path: '**', redirectTo: '' },
];
