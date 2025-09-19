import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AdminComponent } from './components/admin/admin.component';
import { authGuard } from './gaurds/auth.guard';

export const routes: Routes = [
    { 
      path: 'login', 
      loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) 
    },
    {
      path:'register',
      loadComponent: () => import('./components/register/register.component').then(m=> m.RegisterComponent)
    },
    { 
      path: 'dashboard', 
      loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent), 
      canActivate: [authGuard] 
    },
    { 
      path: 'admin', 
      loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent),
      canActivate: [authGuard],
      data: {role:'admin'}
    },
    { 
      path: 'unauthorized', 
      loadComponent: () => import('./components/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent) 
    },
    { 
      path: '**', 
      redirectTo: 'login' 
    }

];
