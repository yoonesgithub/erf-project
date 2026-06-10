import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  if (auth.isUserTokenValid) {
      const authorizedRequest = req.clone({
        headers: req.headers.set('Authorization',  `Bearer ${auth.loggedInUser()!.accessToken}`)
      })
    return next(authorizedRequest);
  } else {
    return next(req);
  }
};
