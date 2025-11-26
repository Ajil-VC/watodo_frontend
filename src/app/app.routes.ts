import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./feature/landingpage/landingpage.component').then(m => m.LandingpageComponent) },
    { path: 'home', loadComponent: () => import('./feature/app-layout/layout/layout.component').then(m => m.LayoutComponent) },
    { path: 'login', loadComponent: () => import('./feature/auth/signin/signin.component').then(m => m.SigninComponent) },
    { path: 'signup', loadComponent: () => import('./feature/auth/signup/signup.component').then(m => m.SignupComponent) },
    { path: '**', loadComponent: () => import('./feature/landingpage/landingpage.component').then(m => m.LandingpageComponent) }
];
