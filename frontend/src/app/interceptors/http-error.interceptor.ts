import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

function leerCookieXsrf(): string | null {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith('XSRF-TOKEN='));
  return match ? decodeURIComponent(match.split('=')[1]) : null;
}

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  let peticion = req;

  if (req.method === 'POST' || req.method === 'PUT' || req.method === 'DELETE') {
    const token = leerCookieXsrf();
    if (token && !req.headers.has('X-XSRF-TOKEN')) {
      peticion = req.clone({
        setHeaders: { 'X-XSRF-TOKEN': token }
      });
    }
  }

  return next(peticion).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('/api/auth/login')) {
        router.navigate(['/login'], { queryParams: { motivo: 'sesion' } });
      }
      return throwError(() => error);
    })
  );
};
