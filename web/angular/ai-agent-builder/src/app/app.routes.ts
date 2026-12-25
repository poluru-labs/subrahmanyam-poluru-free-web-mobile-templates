import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Flowagent — Four sample agents',
    data: { heading: 'Four sample agents' },
  },
  {
    path: 'agents',
    loadComponent: () => import('./pages/agents/agents.component').then((m) => m.AgentsComponent),
    title: 'Flowagent — Four sample agents',
    data: { heading: 'Four sample agents' },
  },
  {
    path: 'tools',
    loadComponent: () => import('./pages/tools/tools.component').then((m) => m.ToolsComponent),
    title: 'Flowagent — Four sample tools',
    data: { heading: 'Four sample tools' },
  },
  {
    path: 'deployments',
    loadComponent: () =>
      import('./pages/deployments/deployments.component').then((m) => m.DeploymentsComponent),
    title: 'Flowagent — Three sample deployments',
    data: { heading: 'Three sample deployments' },
  },
  { path: '**', redirectTo: '' },
];
