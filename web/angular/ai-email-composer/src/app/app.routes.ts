import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Inboxcraft — Three sample campaigns',
    data: { heading: 'Three sample campaigns' },
  },
  {
    path: 'campaigns',
    loadComponent: () =>
      import('./pages/campaigns/campaigns.component').then((m) => m.CampaignsComponent),
    title: 'Inboxcraft — Three sample campaigns',
    data: { heading: 'Three sample campaigns' },
  },
  {
    path: 'drafts',
    loadComponent: () => import('./pages/drafts/drafts.component').then((m) => m.DraftsComponent),
    title: 'Inboxcraft — Three sample drafts',
    data: { heading: 'Three sample drafts' },
  },
  {
    path: 'delivery',
    loadComponent: () =>
      import('./pages/delivery/delivery.component').then((m) => m.DeliveryComponent),
    title: 'Inboxcraft — Three sample delivery rows',
    data: { heading: 'Three sample delivery rows' },
  },
  { path: '**', redirectTo: '' },
];
