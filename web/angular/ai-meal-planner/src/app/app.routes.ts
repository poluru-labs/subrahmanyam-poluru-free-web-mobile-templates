import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Mealgrid — Three sample menus',
    data: { heading: 'Three sample menus' },
  },
  {
    path: 'menus',
    loadComponent: () => import('./pages/menus/menus.component').then((m) => m.MenusComponent),
    title: 'Mealgrid — Three sample menus',
    data: { heading: 'Three sample menus' },
  },
  {
    path: 'recipes',
    loadComponent: () =>
      import('./pages/recipes/recipes.component').then((m) => m.RecipesComponent),
    title: 'Mealgrid — Three sample recipe rows',
    data: { heading: 'Three sample recipe rows' },
  },
  {
    path: 'shopping',
    loadComponent: () =>
      import('./pages/shopping/shopping.component').then((m) => m.ShoppingComponent),
    title: 'Mealgrid — Three sample shopping rows',
    data: { heading: 'Three sample shopping rows' },
  },
  { path: '**', redirectTo: '' },
];
