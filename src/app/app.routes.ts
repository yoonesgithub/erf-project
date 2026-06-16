import { Routes } from '@angular/router';
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_FORGOT_PASSWORD_PATH, AUTH_ROUTER_LOGIN_PASSWORD_PATH,AUTH_ROUTER_LOGINOTP_PATH, AUTH_ROUTER_REGISTER_PATH } from './logic/constants/auth/auth-router.conts';
import { DASHBOARD_ROUTER_BASE_PATH, DASHBOARD_ROUTER_EDIT_PROFILE_PATH, DASHBOARD_ROUTER_WEBSITE_PATH, DASHBOARD_WEBSITE_DETAIL_FULL_PATH } from './logic/constants/dashboard/dashboard-routes.consts';
import { usersResolver } from './logic/guards/dashboard/resolvers/user-data.resolver';
import { websiteDetailResolver } from './logic/guards/dashboard/resolvers/website.resolver';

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
        loadComponent: () => import('./ui/components/auth/pages/login-otp/login-otp').then(c => c.LoginOTP),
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
    loadComponent: () => import('./ui/components/dashboard/dashboard-template/dashboard-template').then(c => c.DashboardTemplate),
    children: [
      {
        path: DASHBOARD_ROUTER_EDIT_PROFILE_PATH,
        loadComponent: () => import('./ui/components/dashboard/pages/edit-profile/edit-profile').then(c => c.EditProfile),
        resolve: {
          profile: usersResolver
        }
      },
      {
        path: DASHBOARD_ROUTER_WEBSITE_PATH,
        loadComponent: () => import('./ui/components/dashboard/pages/manage-websites/manage-websites').then(c => c.ManageWebsites)
      },
        {
              path: DASHBOARD_WEBSITE_DETAIL_FULL_PATH,
              loadComponent: () => import('./ui/components/dashboard/pages/manage-websites/website-detail/website-detail')
              .then(c => c.WebsiteDetail),
              resolve: {
                website: websiteDetailResolver
              }
            },
    ]
  },
  {
    path: '',
    redirectTo: AUTH_ROUTER_BASE_PATH,
    pathMatch: 'full'
  }
];
