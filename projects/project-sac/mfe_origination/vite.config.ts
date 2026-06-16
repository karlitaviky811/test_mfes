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
  singleton: true,
  strictVersion: false,
  requiredVersion: '*',
  eager: false,
};

export default defineConfig(({ mode }) => {
  const envFiles: Record<string, string> = {
    production: resolve(__dirname, 'src/environments/environment.production.ts'),
    qa: resolve(__dirname, 'src/environments/environment.qa.ts'),
    development: resolve(__dirname, 'src/environments/environment.development.ts'),
  };
  const envFile = envFiles[mode] ?? envFiles['development'];

  return {
    root: resolve(__dirname, 'src'),
    publicDir: resolve(__dirname, 'public'),
    build: {
      target: 'esnext',
      outDir: resolve(__dirname, 'dist/mfe_origination'),
      emptyOutDir: true,
    },
    optimizeDeps: {
      exclude: ['@mfe-workspace/lib-state', '@mfe-workspace/lib-core'],
    },
    server: {
      port: 4201,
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
        name: 'mfe_origination',
        filename: 'remoteEntry.js',
        dts: false,
        exposes: {
          './Routes': resolve(__dirname, 'src/app/remote-entry/entry.routes.ts'),
        },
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
          'rxjs': sharedLazy,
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
