import { Routes } from '@angular/router';
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_FORGOT_PASSWORD_PATH, AUTH_ROUTER_LOGIN_PASSWORD_PATH,AUTH_ROUTER_LOGINOTP_PATH, AUTH_ROUTER_REGISTER_PATH } from './logic/constants/auth/auth-router.conts';
import { DASHBOARD_ROUTER_BASE_PATH } from './logic/constants/dashboard/dashboard-routes.consts';

export const routes: Routes = [
  {
    path: AUTH_ROUTER_BASE_PATH,
    loadComponent: () => import('./ui/components/auth/auth-template/auth-template').then(c => c.AuthTemplate),
    children: [
      {
        path: AUTH_ROUTER_LOGIN_PASSWORD_PATH,
        loadComponent: () => import('./ui/components/auth/pages/login/login').then(c => c.Login)
      },
      {
        path: AUTH_ROUTER_LOGINOTP_PATH,
        loadComponent: () => import('./ui/components/auth/pages/login-otp/login-otp').then(c => c.LoginOTP)
      },
      {
        path: AUTH_ROUTER_REGISTER_PATH,
        loadComponent: () => import('./ui/components/auth/pages/register/register').then(c => c.Register)
      },
      {
        path: AUTH_ROUTER_FORGOT_PASSWORD_PATH,
        loadComponent: () => import('./ui/components/auth/pages/forgot-password/forgot-password').then(c => c.ForgotPassword)
      },


      {
        path: '',
        redirectTo: AUTH_ROUTER_LOGIN_PASSWORD_PATH,
        pathMatch: 'full'
      }
    ]
  },
  {
    path: DASHBOARD_ROUTER_BASE_PATH,
    loadComponent: () => import('./ui/components/dashboard/dashboard-template/dashboard-template').then(c => c.DashboardTemplate)
  },
  {
    path: '',
    redirectTo: AUTH_ROUTER_BASE_PATH,
    pathMatch: 'full'
  }
];
