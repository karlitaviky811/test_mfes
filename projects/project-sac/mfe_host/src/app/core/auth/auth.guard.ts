import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const authGuard: CanActivateChildFn = () => {
  return true;
  const router = inject(Router);

  try {
    const token = localStorage.getItem('auth_token');
    const refreshToken = localStorage.getItem('auth_refresh_token');
    const isLoggedIn = localStorage.getItem('auth_logged_in') === '1';

    if (isLoggedIn || !!token || !!refreshToken) {
      return true;
    }
  } catch {
    // Ignore storage access errors and redirect to login.
  }

  return router.createUrlTree(['/login']);
};
