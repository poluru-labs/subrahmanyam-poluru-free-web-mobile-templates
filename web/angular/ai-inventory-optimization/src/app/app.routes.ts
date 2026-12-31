import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Stockline — Three sample SKUs',
    data: { heading: 'Three sample SKUs' },
  },
  {
    path: 'inventory',
    loadComponent: () =>
      import('./pages/inventory/inventory.component').then((m) => m.InventoryComponent),
    title: 'Stockline — Three sample SKUs',
    data: { heading: 'Three sample SKUs' },
  },
  {
    path: 'reorder',
    loadComponent: () =>
      import('./pages/reorder/reorder.component').then((m) => m.ReorderComponent),
    title: 'Stockline — Three sample reorder rows',
    data: { heading: 'Three sample reorder rows' },
  },
  {
    path: 'warehouses',
    loadComponent: () =>
      import('./pages/warehouses/warehouses.component').then((m) => m.WarehousesComponent),
    title: 'Stockline — Three sample warehouses',
    data: { heading: 'Three sample warehouses' },
  },
  { path: '**', redirectTo: '' },
];
