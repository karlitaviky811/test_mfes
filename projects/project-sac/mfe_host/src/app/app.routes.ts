import { Route } from '@angular/router';
import { WelcomeComponent } from './presentation/shared/welcome/welcome.component';
import { LayoutShell } from './presentation/shared/layout/shell/layout-shell';
import { ButtonShowcaseComponent } from './presentation/shared/button-showcase/button-showcase';
import { TextFieldShowcaseComponent } from './presentation/shared/text-field-showcase/text-field-showcase.component';
import { IconButtonShowcaseComponent } from './presentation/shared/icon-button-showcase/icon-button-showcase.component';
import { CheckboxShowcaseComponent } from './presentation/shared/checkbox-showcase/checkbox-showcase.component';
import { ShowDialogStatesComponent } from './presentation/shared/show-dialog-states/show-dialog-states.component';
import { authGuard } from './core/auth/auth.guard';

export const appRoutes: Route[] = [
  {
    path: 'login',
    loadChildren: () =>
      import('mfe_auth/Routes').then((m) => m.remoteRoutes ?? []),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    component: LayoutShell,
    canActivateChild: [authGuard],
    children: [
      {
        path: 'ui/buttons',
        component: ButtonShowcaseComponent,
      },
      {
        path: 'ui/text-fields',
        component: TextFieldShowcaseComponent,
      },
      {
        path: 'ui/icon-buttons',
        component: IconButtonShowcaseComponent,
      },
      {
        path: 'ui/checkboxes',
        component: CheckboxShowcaseComponent,
      },
      {
        path: 'ui/show-dialog-states',
        component: ShowDialogStatesComponent,
      },
      {
        path: 'mfe_origination',
        loadChildren: () =>
          import('mfe_origination/Routes').then((m) => m.remoteRoutes ?? []),
      },

      {
        path: 'home',
        component: WelcomeComponent,
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: '**',
        redirectTo: 'home',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
