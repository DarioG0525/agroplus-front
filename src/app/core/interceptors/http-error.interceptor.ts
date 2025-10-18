import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ha ocurrido un error';

      if (error.error instanceof ErrorEvent) {
        // Error del cliente
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // Error del servidor
        if (error.status === 0) {
          errorMessage = 'No se puede conectar al servidor. Verifica que el backend esté corriendo.';
        } else if (error.status === 500) {
          errorMessage = error.error?.message || 'Error interno del servidor. Revisa la consola del backend.';
        } else if (error.status === 404) {
          errorMessage = 'Recurso no encontrado';
        } else {
          errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
        }
      }

      console.error('🔴 HTTP Error:', {
        status: error.status,
        statusText: error.statusText,
        url: error.url,
        error: error.error,
        message: errorMessage
      });
      
      toastr.error(errorMessage, `Error ${error.status}`);

      return throwError(() => error);
    })
  );
};
