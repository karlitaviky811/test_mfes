import { mkdirSync, writeFileSync, existsSync, lstatSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const libs = ['lib-state', 'lib-core'];

for (const lib of libs) {
  const dest = join(root, 'node_modules', '@mfe-workspace', lib);

  // Bun on Linux/Mac creates a proper symlink — skip to avoid overwriting
  if (existsSync(dest) && lstatSync(dest).isSymbolicLink()) {
    console.log(`skipped (symlink exists): node_modules/@mfe-workspace/${lib}`);
    continue;
  }

  mkdirSync(dest, { recursive: true });

  const srcPkg = JSON.parse(readFileSync(join(root, 'shared', lib, 'package.json'), 'utf-8'));

  writeFileSync(join(dest, 'package.json'), JSON.stringify({
    name: `@mfe-workspace/${lib}`,
    version: srcPkg.version ?? '0.0.0',
    type: 'module',
    exports: {
      './package.json': { default: './package.json' },
      '.': {
        types: `../../../shared/${lib}/src/index.ts`,
        default: './index.js',
      },
    },
  }, null, 2) + '\n');

  writeFileSync(join(dest, 'index.js'), `export * from '../../../shared/${lib}/src/index.ts';\n`);

  console.log(`stub created: node_modules/@mfe-workspace/${lib} → shared/${lib}/src/index.ts`);
}
