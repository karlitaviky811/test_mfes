import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { RemoteEntry } from './app/remote-entry/entry';

bootstrapApplication(RemoteEntry, appConfig).catch((err: unknown) => {
	if (err instanceof Error) {
		console.error('[mfe_auth] Bootstrap failed:', err.message, err);
		return;
	}

	console.warn('[mfe_auth] Bootstrap rejected with a non-Error value:', err);
});
