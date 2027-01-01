import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Campaignhq — Three sample campaigns',
    data: { heading: 'Three sample campaigns' },
  },
  {
    path: 'campaigns',
    loadComponent: () =>
      import('./pages/campaigns/campaigns.component').then((m) => m.CampaignsComponent),
    title: 'Campaignhq — Three sample campaigns',
    data: { heading: 'Three sample campaigns' },
  },
  {
    path: 'audiences',
    loadComponent: () =>
      import('./pages/audiences/audiences.component').then((m) => m.AudiencesComponent),
    title: 'Campaignhq — Three sample audience rows',
    data: { heading: 'Three sample audience rows' },
  },
  {
    path: 'performance',
    loadComponent: () =>
      import('./pages/performance/performance.component').then((m) => m.PerformanceComponent),
    title: 'Campaignhq — Three sample performance rows',
    data: { heading: 'Three sample performance rows' },
  },
  { path: '**', redirectTo: '' },
];
