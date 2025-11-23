import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    {
        path: 'login', loadComponent: () =>
            import('./components/login-component/login-component').then(m => m.LoginComponent)
    },
    {
        path: 'dashboard', loadComponent: () =>
            import('./components/dashboard-component/dashboard-component').then(m => m.DashboardComponent),
        canActivate: [authGuard]
    },
    
];
