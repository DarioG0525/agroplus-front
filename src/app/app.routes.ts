import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'categorias',
    loadComponent: () => import('./features/categorias/lista-categorias/lista-categorias.component').then(m => m.ListaCategoriasComponent),
    canActivate: [authGuard]
  },
  {
    path: 'roles',
    loadComponent: () => import('./features/roles/lista-roles/lista-roles.component').then(m => m.ListaRolesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'unidades-medida',
    loadComponent: () => import('./features/unidades-medida/lista-unidades/lista-unidades.component').then(m => m.ListaUnidadesComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
