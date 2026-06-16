import { InjectionToken } from '@angular/core';

export interface ApiEndpointsConfig {
  userApi: string;
  editMassiveApi: string;
  formsApi: string;
  channelsApi: string;
}

export const API_ENDPOINTS_TOKEN = new InjectionToken<ApiEndpointsConfig>('API_ENDPOINTS_TOKEN');
