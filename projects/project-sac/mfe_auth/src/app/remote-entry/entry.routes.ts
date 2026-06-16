import { ENVIRONMENT_INITIALIZER, inject } from '@angular/core';
import { Route } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { registerUiIcons } from 'crdx-components';
import { provideHttpClient } from '@angular/common/http';
import {
  ApiClientService,
  AuthApiService,
  provideLibCoreConfig,
} from '@mfe-workspace/lib-core';
import { environment } from '../../environments/environment';
import { LoginAuthUseCase } from '../application/auth/login-auth.use-case';
import { AUTH_LOGIN_PORT } from '../domain/auth/auth-login.port';
import { AuthLoginLibCoreService } from '../infrastructure/auth/auth-login-lib-core.service';
import { AuthManagement } from '../presentation/feature/auth-management/auth-management';

export const remoteRoutes: Route[] = [
  {
    path: '',
    component: AuthManagement,
    providers: [
      provideHttpClient(),
      provideLibCoreConfig({ apiBaseUrl: environment.apiBaseUrl }),
      // Keep lib-core services in the same route injector as LIB_CORE_CONFIG.
      ApiClientService,
      AuthApiService,
      // Ensure this use case resolves dependencies from remote route injector.
      LoginAuthUseCase,
      { provide: AUTH_LOGIN_PORT, useClass: AuthLoginLibCoreService },
      {
        provide: ENVIRONMENT_INITIALIZER,
        multi: true,
        useValue: () => registerUiIcons(inject(MatIconRegistry), inject(DomSanitizer)),
      },
    ],
  },
];
