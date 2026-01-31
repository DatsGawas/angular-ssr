import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login')
        .then(m => m.Login)
  },
   {
    path: 'signup',
    loadComponent: () =>
      import('./signup/signup')
        .then(m => m.Signup)
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
