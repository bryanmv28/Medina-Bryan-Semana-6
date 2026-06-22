import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const nombreUsuario = authService.obtenerNombreUsuario();

  if (!nombreUsuario) {
    router.navigate(['/login']);
    return false;
  }

  return authService.validarSesion(nombreUsuario).pipe(
    map(response => {
      if (response.exito) {
        return true;
      }

      authService.cerrarSesion();
      router.navigate(['/login']);
      return false;
    }),
    catchError(() => {
      authService.cerrarSesion();
      router.navigate(['/login']);
      return of(false);
    })
  );
};