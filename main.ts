// Hand-in for the Indonesia statistics portal. `app/` is the whole site: plain HTML, one stylesheet and two small
// local scripts, with every chart drawn as inline SVG. There is no build step and the pages make no network requests.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   npm run handin            (or: MAKEFUN_OUTPUT_DIR=out node main.ts)
//
// The dossier is written from the copies in the output directory, using the vendored make.fun library, so the bytes
// match what the scorer's own copy of that library produces.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outApp = join(target, 'app');
const outShots = join(target, 'screenshots');

if (existsSync(outApp)) rmSync(outApp, { recursive: true, force: true });
if (existsSync(outShots)) rmSync(outShots, { recursive: true, force: true });

mkdirSync(target, { recursive: true });
cpSync(join(root, 'app'), outApp, { recursive: true });

if (!existsSync(join(root, 'screenshots'))) {
  throw new Error('screenshots/ is missing: an entry needs 3 or 4 real renders, the first by name the cover');
}
mkdirSync(outShots, { recursive: true });
cpSync(join(root, 'screenshots'), outShots, { recursive: true });

// Caps from reference/gate.json: 4 screenshots, 256 KiB each; 993 files and 16 MiB under app/; 160 KiB of dossier text.
const dossier = buildDossier(target, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(target, 'dossier.json'), dossier);

console.log(`wrote ${join(target, 'dossier.json')} (${dossier.length} bytes)`);
