import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  if(!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  const expectedRole = route.data?.['role'];
  if(expectedRole && authService.getUserRole()?.toLowerCase() != expectedRole.toLowerCase()) {
    debugger;
    router.navigate(['/unauthorized']);
    return false;
  }

  return true;
};
