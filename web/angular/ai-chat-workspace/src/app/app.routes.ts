import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Threadline — Three sample threads',
    data: { heading: 'Three sample threads' },
  },
  {
    path: 'threads',
    loadComponent: () =>
      import('./pages/threads/threads.component').then((m) => m.ThreadsComponent),
    title: 'Threadline — Three sample threads',
    data: { heading: 'Three sample threads' },
  },
  {
    path: 'inbox',
    loadComponent: () => import('./pages/inbox/inbox.component').then((m) => m.InboxComponent),
    title: 'Threadline — Three sample inbox rows',
    data: { heading: 'Three sample inbox rows' },
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
    title: 'Threadline — Three sample settings',
    data: { heading: 'Three sample settings' },
  },
  { path: '**', redirectTo: '' },
];
