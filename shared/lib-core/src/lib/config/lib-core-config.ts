import { InjectionToken } from '@angular/core';

export type LibCoreConfig = {
  /**
   * Base URL para consumir servicios backend, por ejemplo:
   * - https://api.dev.tu-dominio.com
   * - https://api.qa.tu-dominio.com
   * - https://api.tu-dominio.com
   */
  apiBaseUrl: string;
};

export const LIB_CORE_CONFIG = new InjectionToken<LibCoreConfig>('LIB_CORE_CONFIG');

