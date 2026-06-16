import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
  provideRouter,
  withComponentInputBinding,
  withHashLocation,
} from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideLibCoreConfig } from '@mfe-workspace/lib-core';
import { environment } from '../environments/environment';
import { appRoutes } from './app.routes';
import { TranslateModule } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withHashLocation(),
    ),
    provideAnimations(),
    provideHttpClient(),
    provideLibCoreConfig({ apiBaseUrl: environment.apiBaseUrl }),
    importProvidersFrom(TranslateModule.forRoot()),
    ...provideTranslateHttpLoader({
      prefix: 'assets/i18n/',
      suffix: '.json',
    }),
  ],
};
