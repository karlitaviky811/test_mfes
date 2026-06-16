import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthLoginRequest, AuthLoginResponse } from './auth-login.models';

export interface AuthLoginPort {
  login(payload: AuthLoginRequest): Observable<AuthLoginResponse>;
}

export const AUTH_LOGIN_PORT = new InjectionToken<AuthLoginPort>('AUTH_LOGIN_PORT');
