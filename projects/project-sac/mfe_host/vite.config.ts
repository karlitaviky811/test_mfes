import { resolve } from 'path';
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import angular from '@analogjs/vite-plugin-angular';
import tsconfigPaths from 'vite-tsconfig-paths';

const workspaceRoot = resolve(__dirname, '../../..');

const sharedEager = {
  singleton: true,
  strictVersion: false,
  requiredVersion: '*',
  eager: true,
};

const sharedLazy = {
  ...sharedEager,
  eager: false,
};

type RemoteConfig = { type: 'module'; name: string; entry: string };

const makeRemotes = (urls: Record<string, string>): Record<string, RemoteConfig> =>
  Object.fromEntries(
    Object.entries(urls).map(([name, entry]) => [
      name,
      { type: 'module', name, entry },
    ])
  );

const remoteUrls: Record<string, Record<string, string>> = {
  development: {
    mfe_auth: 'http://localhost:4202/remoteEntry.js',
    mfe_origination: 'http://localhost:4201/remoteEntry.js',
  },
  qa: {
    mfe_auth: '/mfe_auth/remoteEntry.js',
    mfe_origination: '/mfe_origination/remoteEntry.js',
  },
  production: {
    mfe_auth: '/mfe_auth/remoteEntry.js',
    mfe_origination: '/mfe_origination/remoteEntry.js',
  },
};

const resolveDevRemoteFilter = (): string[] | null => {
  const envSelection = process.env['MFE_DEV_REMOTES']?.trim();
  if (envSelection) {
    return envSelection
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  const scriptName = process.env['npm_lifecycle_event']?.trim();
  if (!scriptName) {
    return null;
  }

  const scriptToRemote: Record<string, string> = {
    'serve:dev:auth': 'mfe_auth',
    'serve:dev:origination': 'mfe_origination',
  };

  const selected = scriptToRemote[scriptName];
  return selected ? [selected] : null;
};

export default defineConfig(({ mode }) => {
  const envFiles: Record<string, string> = {
    production: resolve(__dirname, 'src/environments/environment.production.ts'),
    qa: resolve(__dirname, 'src/environments/environment.qa.ts'),
    development: resolve(__dirname, 'src/environments/environment.development.ts'),
  };
  const envFile = envFiles[mode] ?? envFiles['development'];
  const modeUrls = remoteUrls[mode] ?? remoteUrls['development'];
  const devRemoteFilter = mode === 'development' ? resolveDevRemoteFilter() : null;
  const filteredModeUrls = devRemoteFilter
    ? Object.fromEntries(
        Object.entries(modeUrls).filter(([remoteName]) => devRemoteFilter.includes(remoteName))
      )
    : modeUrls;
  const remotes = makeRemotes(filteredModeUrls);

  return {
    root: resolve(__dirname, 'src'),
    publicDir: resolve(__dirname, 'public'),
    build: {
      target: 'esnext',
      outDir: resolve(__dirname, 'dist/mfe_host'),
      emptyOutDir: true,
    },
    optimizeDeps: {
      exclude: ['@mfe-workspace/lib-state', '@mfe-workspace/lib-core'],
    },
    server: {
      port: 4200,
      fs: { allow: [workspaceRoot] },
      warmup: {
        clientFiles: [
          './main.ts',
          './bootstrap.ts',
          './app/**/*.ts',
        ],
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [workspaceRoot],
          quietDeps: true,
        },
      },
    },
    resolve: {
      alias: [
        { find: /.*\/environments\/environment$/, replacement: envFile },
      ],
    },
    plugins: [
      federation({
        name: 'mfe_host',
        remotes,
        dts: false,
        shared: {
          '@angular/core': sharedEager,
          '@angular/common': sharedEager,
          '@angular/common/http': sharedEager,
          '@angular/platform-browser': sharedLazy,
          '@angular/platform-browser-dynamic': sharedLazy,
          '@angular/forms': sharedLazy,
          '@angular/router': sharedLazy,
          '@angular/animations': sharedLazy,
          '@angular/material': sharedEager,
          '@angular/cdk': sharedEager,
          'rxjs': sharedLazy,      // ✅ Usamos sharedLazy (sin eager explícito en el objeto)
          '@ngx-translate/core': sharedLazy,
          '@ngx-translate/http-loader': sharedLazy,
          'crdx-components': sharedEager,
          '@mfe-workspace/lib-state': sharedEager,
          '@mfe-workspace/lib-core': sharedEager,
        },
      }),
      angular({
        tsconfig: resolve(__dirname, 'tsconfig.app.json'),
        workspaceRoot,
      }),
      tsconfigPaths({ root: workspaceRoot, skip: (importee) => importee.startsWith('@mfe-workspace/') }),
    ],
  };
});
