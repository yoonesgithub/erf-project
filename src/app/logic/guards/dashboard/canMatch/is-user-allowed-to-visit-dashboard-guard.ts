import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { Auth } from '../../../services/auth/auth';
import { AUTH_ROUTER_BASE_PATH } from '../../../constants/auth/auth-router.conts';

export const isUserAllowedToVisitDashboardGuard: CanMatchFn = (route, segments) => {
  const auth = inject(Auth);
  const router = inject(Router);
  return auth.isUserTokenValid || router.navigate([AUTH_ROUTER_BASE_PATH])
};
