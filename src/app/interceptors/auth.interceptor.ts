import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Auth interceptor hit:', req.url);
  const authService = inject(AuthService);
  const token = authService.getToken();

  let authReq = req;
  if(token) {
     authReq = req.clone({
      setHeaders: {
        Authorization : `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error:HttpErrorResponse) => {
      debugger;
      console.log("error status:" + error.status);
      if(error.status == 401 && !req.url.includes('api/auth/refresh')) {
        console.log("catch error interceptor calling:" + error);
        debugger;
        //refresh token flow
        return authService.refreshToken().pipe(
          switchMap((newTokens:any) => {
            debugger;
            authService.saveTokens(newTokens);

            //retry the failed request with new tokens
            const cloned = req.clone({
              setHeaders: {Authorization:`Bearer ${newTokens.accessToken}`}
            });
            return next(cloned);
          }),
          catchError(err => {
            debugger;
            authService.logout();
            return throwError(() => err);
          })
        );
      }
      return throwError(() => error);
    })
  )
};
