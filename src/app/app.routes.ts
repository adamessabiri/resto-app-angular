import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },

  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },

 { path: 'restaurants/:id', loadComponent: () => import('./pages/restaurants/restaurant-detail/restaurant-detail').then(m => m.RestaurantDetail) },
{ path: 'restaurants', loadComponent: () => import('./pages/restaurants/restaurants-list/restaurants-list').then(m => m.RestaurantsList) },


  { path: 'cart', loadComponent: () => import('./pages/cart/cart').then(m => m.Cart) },

  { path: 'orders', loadComponent: () => import('./pages/orders/orders').then(m => m.Orders) },

  { path: 'login', loadComponent: () => import('./pages/auth/login/login').then(m => m.Login) },

  { path: 'register', loadComponent: () => import('./pages/auth/register/register').then(m => m.Register) },

  { path: 'owner', loadComponent: () => import('./pages/owner/dashboard/dashboard').then(m => m.Dashboard) },

  { path: 'courier', loadComponent: () => import('./pages/courier/dashboard/dashboard').then(m => m.Dashboard) },

  { path: '**', redirectTo: 'home' },
];
