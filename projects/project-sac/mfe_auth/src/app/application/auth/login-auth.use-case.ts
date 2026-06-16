import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AUTH_LOGIN_PORT } from '../../domain/auth/auth-login.port';
import { AuthLoginRequest, AuthLoginResponse } from '../../domain/auth/auth-login.models';

@Injectable({ providedIn: 'root' })
export class LoginAuthUseCase {
  private readonly authLoginPort = inject(AUTH_LOGIN_PORT);

  execute(payload: AuthLoginRequest): Observable<AuthLoginResponse> {
    return this.authLoginPort.login(payload);
  }
}
