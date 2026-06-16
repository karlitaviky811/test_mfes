import { inject, Injectable } from '@angular/core';
import { AuthApiService } from '@mfe-workspace/lib-core';
import { Observable } from 'rxjs';
import { AuthLoginPort } from '../../domain/auth/auth-login.port';
import { AuthLoginRequest, AuthLoginResponse } from '../../domain/auth/auth-login.models';

@Injectable({ providedIn: 'root' })
export class AuthLoginLibCoreService implements AuthLoginPort {
  private readonly authApiService = inject(AuthApiService);

  login(payload: AuthLoginRequest): Observable<AuthLoginResponse> {
    return this.authApiService.login(payload);
  }
}
