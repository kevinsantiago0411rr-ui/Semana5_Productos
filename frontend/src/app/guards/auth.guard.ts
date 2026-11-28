import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.usuarioActual()?.autenticado) {
    return true;
  }

  return authService.verificarSesion().pipe(
    map((valida) => (valida ? true : router.createUrlTree(['/login'])))
  );
};
