import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../http/api-client.service';
import { ApiResponse, CoreAuthLoginRequest, CoreAuthLoginResponse, LogoutRequest } from './auth-login.models';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly apiClient = inject(ApiClientService);
  private readonly authBasePath = '/api/auth';
  private readonly authLoginPath = `${this.authBasePath}/login`;
  private readonly authLogoutPath = `${this.authBasePath}/logout`;

  login(payload: CoreAuthLoginRequest): Observable<CoreAuthLoginResponse> {
    return this.apiClient.post<CoreAuthLoginResponse>(this.authLoginPath, payload);
  }

  logout(logoutRequest: LogoutRequest): Observable<ApiResponse<unknown>> {
    return this.apiClient.post<ApiResponse<unknown>>(this.authLogoutPath, logoutRequest);
  }
}
