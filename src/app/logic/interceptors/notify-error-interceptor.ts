import { inject } from '@angular/core';
import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpErrorResponse,
  HttpResponse
} from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';
import { Notif } from '../services/global/notif';
import { ApiResponseTemplate } from '../models/api/api-global.models';

export const apiErrorInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const notif = inject(Notif);

  return next(req).pipe(
    tap((event: HttpEvent<any>) => {
      if (event instanceof HttpResponse) {
        const body = event.body as ApiResponseTemplate<any>;
        if (body && body.isSuccess === false) {
          if (body.message?.length) {
            notif.error('خطا', body.message);
          } else {
            notif.error('خطا', body.message || 'خطایی رخ داده است');
          }
        }
      }
    }),

    catchError((error: HttpErrorResponse) => {
      const errBody = error.error as Partial<ApiResponseTemplate<any>>;
      if (errBody?.message) {
        notif.error('خطا', errBody.message);
      } else {
        notif.error('خطا', 'ارتباط با سرور ناموفق بود');
      }

      return throwError(() => error);
    })
  );
};
