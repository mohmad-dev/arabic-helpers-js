// Dual ESM + CJS build with matching declaration flavors.
//
// Why the .d.cts rename + specifier rewrite: TypeScript consumers using
// moduleResolution node16/nodenext in a CommonJS project must get CJS-flavored
// types (index.d.cts), otherwise the ESM types "masquerade" as CJS and can
// misdescribe the runtime shape. Inside a .d.cts file, relative specifiers
// must point at .cjs so they resolve to the sibling .d.cts files.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tsc = join('node_modules', 'typescript', 'bin', 'tsc');

rmSync('dist', { recursive: true, force: true });
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.esm.json'], { stdio: 'inherit' });
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.cjs.json'], { stdio: 'inherit' });

writeFileSync('dist/esm/package.json', JSON.stringify({ type: 'module' }) + '\n');
writeFileSync('dist/cjs/package.json', JSON.stringify({ type: 'commonjs' }) + '\n');

for (const file of readdirSync('dist/cjs')) {
  if (!file.endsWith('.d.ts')) continue;
  const from = join('dist/cjs', file);
  const to = join('dist/cjs', file.replace(/\.d\.ts$/, '.d.cts'));
  const contents = readFileSync(from, 'utf8').replace(
    /(\bfrom\s+["'])(\.\/[^"']+)\.js(["'])/g,
    '$1$2.cjs$3',
  );
  writeFileSync(to, contents);
  rmSync(from);
}
