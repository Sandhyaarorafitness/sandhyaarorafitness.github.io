import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const APP_ROOT = path.resolve(import.meta.dirname, '..');
const TARGETS = ['diet', 'hub', 'strength'];

// Clean stale assets in shared /resources/assets before building hub so hashed filenames stay tidy
const hubAssets = path.resolve(APP_ROOT, '../resources/assets');
if (fs.existsSync(hubAssets)) {
  fs.rmSync(hubAssets, { recursive: true, force: true });
}

for (const target of TARGETS) {
  console.log(`\n=== Building target: ${target} ===`);
  const env = { ...process.env, BUILD_TARGET: target };
  execSync('npx vite build', { cwd: APP_ROOT, env, stdio: 'inherit' });
  execSync('npx vite build --ssr src/entry-server.tsx --outDir .ssr-dist', {
    cwd: APP_ROOT,
    env,
    stdio: 'inherit',
  });
  execSync('node scripts/prerender.mjs', { cwd: APP_ROOT, env, stdio: 'inherit' });
}
