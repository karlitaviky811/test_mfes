import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideLibCoreConfig } from '@mfe-workspace/lib-core';
import { environment } from '../environments/environment';
import { AUTH_LOGIN_PORT } from './domain/auth/auth-login.port';
import { AuthLoginLibCoreService } from './infrastructure/auth/auth-login-lib-core.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withComponentInputBinding(), withHashLocation()),
    provideAnimations(),
    provideHttpClient(),
    provideLibCoreConfig({ apiBaseUrl: environment.apiBaseUrl }),
    { provide: AUTH_LOGIN_PORT, useExisting: AuthLoginLibCoreService },
  ],
};
