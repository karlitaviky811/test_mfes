import { ChangeDetectionStrategy, Component, inject, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService, LogoutRequest } from '@mfe-workspace/lib-core';
import { finalize } from 'rxjs';
import { environment } from 'projects/project-sac/mfe_host/src/environments/environment';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';
import { HeaderComponent as LibHeaderComponent, HeaderAction } from 'crdx-components';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LibHeaderComponent],
  template: `
    <lib-header
      [trailingActions]="headerActions"
      brandIcon="smiley"
      brandLabel="Credix"
      (leadingClick)="toggleSidebar()"
      (actionClick)="onHeaderAction($event)"
    ></lib-header>
  `,
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly sideBarAnimationState = inject(SideBarAnimationState);
  private readonly router = inject(Router);
  private readonly authApiService = inject(AuthApiService);
  readonly isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;

  readonly headerActions: HeaderAction[] = [
    { icon: 'notifications', ariaLabel: 'Ver notificaciones' },
    { icon: 'profile', ariaLabel: 'Abrir perfil' },
    { icon: 'logout', ariaLabel: 'Cerrar sesión' },
  ];

  toggleSidebar(): void {
    this.sideBarAnimationState.toggleExpanded();
  }

  onHeaderAction(action: HeaderAction): void {
    if (action.icon === 'logout') {
      this.authApiService
        .logout(this.buildLogoutRequest())
        .pipe(finalize(() => this.completeLogout()))
        .subscribe({
          error: (error) => {
            console.error('Logout error', error);
          },
        });
      return;
    }

    console.log('Acción del header:', action);
  }

  private buildLogoutRequest(): LogoutRequest {
    return {
      userId: this.getCurrentUserId(),
      resultCode: 'LOGT',
      secretKey: environment.secretKey,
    };
  }

  private getCurrentUserId(): string | number {
    try {
      const persistedUserId = localStorage.getItem('auth_user_id');
      if (persistedUserId) {
        return persistedUserId;
      }

      const token = localStorage.getItem('auth_token');
      if (!token) {
        return '';
      }

      const [, payloadSegment] = token.split('.');
      if (!payloadSegment) {
        return '';
      }

      const payload = JSON.parse(this.decodeBase64Url(payloadSegment)) as Record<string, unknown>;
      const userId = payload['userId'] ?? payload['user_id'] ?? payload['sub'];

      if (typeof userId === 'string' || typeof userId === 'number') {
        return String(userId);
      }
    } catch {
      // Ignore malformed token errors and continue with local logout.
    }

    return '';
  }

  private decodeBase64Url(value: string): string {
    const normalizedValue = value.replace(/-/g, '+').replace(/_/g, '/');
    const padding = normalizedValue.length % 4;
    const paddedValue =
      padding === 0
        ? normalizedValue
        : normalizedValue.padEnd(normalizedValue.length + (4 - padding), '=');

    return atob(paddedValue);
  }

  private completeLogout(): void {
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_refresh_token');
      localStorage.removeItem('auth_logged_in');
      localStorage.removeItem('auth_user_id');
    } catch {
      // Ignore storage access errors.
    }

    void this.router.navigateByUrl('/login');
  }
}
