import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Invoiceline — Three sample invoices',
    data: { heading: 'Three sample invoices' },
  },
  {
    path: 'invoices',
    loadComponent: () =>
      import('./pages/invoices/invoices.component').then((m) => m.InvoicesComponent),
    title: 'Invoiceline — Three sample invoices',
    data: { heading: 'Three sample invoices' },
  },
  {
    path: 'vendors',
    loadComponent: () =>
      import('./pages/vendors/vendors.component').then((m) => m.VendorsComponent),
    title: 'Invoiceline — Three sample vendor rows',
    data: { heading: 'Three sample vendor rows' },
  },
  {
    path: 'exceptions',
    loadComponent: () =>
      import('./pages/exceptions/exceptions.component').then((m) => m.ExceptionsComponent),
    title: 'Invoiceline — Three sample exceptions',
    data: { heading: 'Three sample exceptions' },
  },
  { path: '**', redirectTo: '' },
];
