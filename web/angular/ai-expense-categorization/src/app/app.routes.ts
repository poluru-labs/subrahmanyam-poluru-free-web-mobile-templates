import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Spendsort — Three sample expenses',
    data: { heading: 'Three sample expenses' },
  },
  {
    path: 'expenses',
    loadComponent: () =>
      import('./pages/expenses/expenses.component').then((m) => m.ExpensesComponent),
    title: 'Spendsort — Three sample expenses',
    data: { heading: 'Three sample expenses' },
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/categories/categories.component').then((m) => m.CategoriesComponent),
    title: 'Spendsort — Three sample categories',
    data: { heading: 'Three sample categories' },
  },
  {
    path: 'policies',
    loadComponent: () =>
      import('./pages/policies/policies.component').then((m) => m.PoliciesComponent),
    title: 'Spendsort — Three sample policy rows',
    data: { heading: 'Three sample policy rows' },
  },
  { path: '**', redirectTo: '' },
];
