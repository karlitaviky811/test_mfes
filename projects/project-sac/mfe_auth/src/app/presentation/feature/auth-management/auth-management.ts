import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmModalStore, LibButtonComponent, LibTextFieldComponent } from 'crdx-components';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginAuthUseCase } from '../../../application/auth/login-auth.use-case';
import { AuthLoginRequest, AuthLoginResponse } from '../../../domain/auth/auth-login.models';
import { environment } from 'projects/project-sac/mfe_auth/src/environments/environment';
import { Crypto } from './cryptoUtil';


@Component({
  selector: 'app-auth-management',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LibButtonComponent,
    LibTextFieldComponent,
    MatIconModule,
  ],
  templateUrl: './auth-management.html',
  styleUrl: './auth-management.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthManagement {
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder);
  private readonly loginAuthUseCase = inject(LoginAuthUseCase);
  private readonly confirmModalStore = inject(ConfirmModalStore);
  private readonly crypto = inject(Crypto);
  readonly isLoading = signal(false);
  readonly showPassword = signal(false);
  readonly loginToastMessage = signal<string | null>(null);
  private loginToastTimeoutId: number | null = null;

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  onLogin(): void {
    this.executeLogin(false);
  }

  private executeLogin(revokingSessions: boolean): void {
    this.clearLoginToast();
    const payload = this.buildPayload(revokingSessions);

    this.isLoading.set(true);
    this.loginAuthUseCase.execute(payload)
      .subscribe({
        next: (response) => {
          this.persistSession(response);
          this.router.navigate(['/home']);
        },
        error: (error) => {
          this.handleLoginError(error, revokingSessions);
          console.error('Login error', error);
        },
      });
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((value) => !value);
  }

  private persistSession(response: AuthLoginResponse): void {
    const session = response.data && typeof response.data === 'object' ? response.data : response;

    try {
      if (typeof session.token === 'string' && session.token.length > 0) {
        localStorage.setItem('auth_token', session.token);
      }

      if (typeof session.refreshToken === 'string' && session.refreshToken.length > 0) {
        localStorage.setItem('auth_refresh_token', session.refreshToken);
      }

      if (typeof session.userId === 'string' || typeof session.userId === 'number') {
        localStorage.setItem('auth_user_id', String(session.userId));
      }

      localStorage.setItem('auth_logged_in', '1');
    } catch {
      // Ignore storage access errors.
    }
  }

  private buildPayload(revokingSessions: boolean): AuthLoginRequest {
    return {
      username: this.loginForm.controls.username.value.trim(),
      password: this.loginForm.controls.password.value,
      entryType: 'USER',
      revokingSessions,
      authenticationType: 'AD',
      secretKey: environment.secretKey,
      loginFunction: '2001',
      domain: 'credix',
    };
  }

  private handleLoginError(error: unknown, revokingSessions: boolean): void {
    const message = this.extractErrorMessage(error);

    if (
      !revokingSessions &&
      this.isBackendError(error) &&
      this.isActiveSessionError(message)
    ) {
      const dialogRef = this.confirmModalStore.openWithDescription(
        'Sesión activa detectada',
        'Se detectó otra sesión activa. Presione "Continuar" para cerrarla y seguir usando esta.',
        'Continuar',
        'Cancelar'
      );

      dialogRef.closed.subscribe((result: unknown) => {
        if (result === true) {
          this.executeLogin(true);
        }
      });
      return;
    }

    if (this.isInvalidCredentialsError(error, message)) {
      this.showLoginToast(
        message || 'No tiene permisos habilitados para acceder a este sistema.'
      );
      return;
    }

    this.showLoginToast('Ocurrió un problema técnico al intentar iniciar sesión.');
  }

  private isBackendError(error: unknown): boolean {
    const errorObj = error as {
      status?: number;
      error?: unknown;
    };

    return typeof errorObj?.status === 'number' || errorObj?.error !== undefined;
  }

  private extractErrorMessage(error: unknown): string {
    const errorObj = error as {
      error?: { message?: string; description?: string; detail?: string };
      message?: string;
    };

    return (
      errorObj?.error?.message ||
      errorObj?.error?.description ||
      errorObj?.error?.detail ||
      errorObj?.message ||
      ''
    );
  }

  private isActiveSessionError(message: string): boolean {
    const normalized = message.toLowerCase();
    return (
      normalized.includes('sesion activa') ||
      normalized.includes('sesión activa') ||
      normalized.includes('session active') ||
      normalized.includes('otra sesión') ||
      normalized.includes('otra sesion')
    );
  }

  private isInvalidCredentialsError(error: unknown, message: string): boolean {
    const errorObj = error as { status?: number };
    if (errorObj?.status === 401 || errorObj?.status === 403) {
      return true;
    }

    const normalized = message.toLowerCase();
    return (
      normalized.includes('credencial') ||
      normalized.includes('credenciales') ||
      normalized.includes('usuario') ||
      normalized.includes('clave') ||
      normalized.includes('invalid credential') ||
      normalized.includes('bad credentials')
    );
  }

  private showLoginToast(message: string): void {
    this.loginToastMessage.set(message);

    if (this.loginToastTimeoutId !== null) {
      window.clearTimeout(this.loginToastTimeoutId);
    }

    this.loginToastTimeoutId = window.setTimeout(() => {
      this.loginToastMessage.set(null);
      this.loginToastTimeoutId = null;
    }, 5000);
  }

  private clearLoginToast(): void {
    this.loginToastMessage.set(null);
    if (this.loginToastTimeoutId !== null) {
      window.clearTimeout(this.loginToastTimeoutId);
      this.loginToastTimeoutId = null;
    }
  }
}
