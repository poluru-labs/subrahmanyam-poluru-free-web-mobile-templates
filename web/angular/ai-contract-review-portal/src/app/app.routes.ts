import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Clausewise — Three sample contracts',
    data: { heading: 'Three sample contracts' },
  },
  {
    path: 'contracts',
    loadComponent: () =>
      import('./pages/contracts/contracts.component').then((m) => m.ContractsComponent),
    title: 'Clausewise — Three sample contracts',
    data: { heading: 'Three sample contracts' },
  },
  {
    path: 'clauses',
    loadComponent: () =>
      import('./pages/clauses/clauses.component').then((m) => m.ClausesComponent),
    title: 'Clausewise — Three sample clauses',
    data: { heading: 'Three sample clauses' },
  },
  {
    path: 'playbook',
    loadComponent: () =>
      import('./pages/playbook/playbook.component').then((m) => m.PlaybookComponent),
    title: 'Clausewise — Three sample playbook rows',
    data: { heading: 'Three sample playbook rows' },
  },
  { path: '**', redirectTo: '' },
];
