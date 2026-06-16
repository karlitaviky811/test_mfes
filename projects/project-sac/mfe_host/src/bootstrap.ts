import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Importar Angular Material aquí para asegurar que se carga antes que los remotes
// Esto ayuda a prevenir colisiones de ID de componentes (NG0912)
import '@angular/material/button';
import '@angular/material/icon';
import '@angular/material/form-field';
import '@angular/material/input';
import '@angular/material/select';
import '@angular/material/tabs';
import '@angular/material/menu';
import '@angular/material/checkbox';
import '@angular/material/list';

bootstrapApplication(App, appConfig).catch((err: unknown) => {
	if (err instanceof Error) {
		console.error('[mfe_host] Bootstrap failed:', err.message, err);
		return;
	}

	console.warn('[mfe_host] Bootstrap rejected with a non-Error value:', err);
});
