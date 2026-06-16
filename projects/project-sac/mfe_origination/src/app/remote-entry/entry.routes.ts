
import { ENVIRONMENT_INITIALIZER, inject } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import {
  ApiClientService,
  provideLibCoreConfig,
  UsersApiService,
} from '@mfe-workspace/lib-core';
import { registerUiIcons } from 'crdx-components';

import { RemoteEntry } from './entry';
import { ChannelManagementComponent } from '../presentation/features/channel/channel-management/channel-management';
import { ChannelListComponent } from '../presentation/features/channel/channel-list/channel-list';
import { FormManagement } from '../presentation/features/form/form-management/form-management';
import { FormList } from '../presentation/features/form/form-list/form-list';
import { UserAdministrationComponent } from '../presentation/features/user/user-administration/user-administration';
import { UserListComponent } from '../presentation/features/user/user-list/user-list';
import { UserEditComponent } from '../presentation/features/user/user-edit/user-edit';
import { EditMassiveManageComponent } from '../presentation/features/massive_edit/edit-massive-manage/edit-massive-manage';
import { EditMassiveListComponent } from '../presentation/features/massive_edit/edit-massive-list/edit-massive-list';
import { USER_HEXAGONAL_PROVIDERS } from '../user.providers';
import { environment } from '../../environments/environment';
import { Route } from '@angular/router';

function baseProviders() {
  return [
    provideHttpClient(),
    provideLibCoreConfig({ apiBaseUrl: environment.apiBaseUrl }),
    {
      provide: ENVIRONMENT_INITIALIZER,
      multi: true,
      useValue: () => registerUiIcons(inject(MatIconRegistry), inject(DomSanitizer)),
    },
  ];
}

export const remoteRoutes: Route[] = [
  {
    path: '',
    component: RemoteEntry,
    children: [
      {
        path: 'user',
        component: UserAdministrationComponent,
        providers: [
          ...baseProviders(),
          ApiClientService,
          UsersApiService,
          ...USER_HEXAGONAL_PROVIDERS,
        ],
        children: [
          {
            path: '',
            component: UserListComponent,
            data: { breadcrumb: 'Administración de usuarios', parentBreadcrumb: 'Originación de Solicitudes', parentUrl: 'home' },
          },
          {
            path: 'edit',
            component: UserEditComponent,
            data: { breadcrumb: 'Editar usuario', parentBreadcrumb: 'Administración de usuarios', parentUrl: 'mfe_origination/user' },
          },
        ],
      },
      {
        path: 'channel',
        component: ChannelManagementComponent,
         providers: [
          ...baseProviders(),
          ApiClientService,
          UsersApiService,
          ...USER_HEXAGONAL_PROVIDERS,
        ],
        children: [
          {
            path: '',
            component: ChannelListComponent,
            data: { breadcrumb: 'Gestión de canales', parentBreadcrumb: 'Originación de Solicitudes', parentUrl: 'home' },
          },
        ],
      },
      {
        path: 'form',
        component: FormManagement,
          providers: [
          ...baseProviders(),
          ApiClientService,
          UsersApiService,
          ...USER_HEXAGONAL_PROVIDERS,
        ],
        children: [
          {
            path: '',
            component: FormList,
            data: { breadcrumb: 'Gestión de formularios', parentBreadcrumb: 'Originación de Solicitudes', parentUrl: 'home' },
          },
        ],
      },
      {
        path: 'massive_edit',
        component: EditMassiveManageComponent,
        providers: baseProviders(),
        children: [
          {
            path: '',
            component: EditMassiveListComponent,
            data: { breadcrumb: 'Edición masiva', parentBreadcrumb: 'Originación de Solicitudes', parentUrl: 'home' },
          },
        ],
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: '',
      },
    ],
  },
];
