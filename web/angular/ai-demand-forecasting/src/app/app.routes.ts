import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Forecasthub — Three sample forecasts',
    data: { heading: 'Three sample forecasts' },
  },
  {
    path: 'forecasts',
    loadComponent: () =>
      import('./pages/forecasts/forecasts.component').then((m) => m.ForecastsComponent),
    title: 'Forecasthub — Three sample forecasts',
    data: { heading: 'Three sample forecasts' },
  },
  {
    path: 'skus',
    loadComponent: () => import('./pages/skus/skus.component').then((m) => m.SkusComponent),
    title: 'Forecasthub — Three sample SKUs',
    data: { heading: 'Three sample SKUs' },
  },
  {
    path: 'adjustments',
    loadComponent: () =>
      import('./pages/adjustments/adjustments.component').then((m) => m.AdjustmentsComponent),
    title: 'Forecasthub — Three sample adjustments',
    data: { heading: 'Three sample adjustments' },
  },
  { path: '**', redirectTo: '' },
];
