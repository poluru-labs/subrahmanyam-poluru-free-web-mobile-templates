import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Interviewlab — Three sample sessions',
    data: { heading: 'Three sample sessions' },
  },
  {
    path: 'sessions',
    loadComponent: () =>
      import('./pages/sessions/sessions.component').then((m) => m.SessionsComponent),
    title: 'Interviewlab — Three sample sessions',
    data: { heading: 'Three sample sessions' },
  },
  {
    path: 'feedback',
    loadComponent: () =>
      import('./pages/feedback/feedback.component').then((m) => m.FeedbackComponent),
    title: 'Interviewlab — Three sample feedback rows',
    data: { heading: 'Three sample feedback rows' },
  },
  {
    path: 'rubrics',
    loadComponent: () =>
      import('./pages/rubrics/rubrics.component').then((m) => m.RubricsComponent),
    title: 'Interviewlab — Three sample rubrics',
    data: { heading: 'Three sample rubrics' },
  },
  { path: '**', redirectTo: '' },
];
