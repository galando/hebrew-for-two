// Writes into site/sw.js the list of the files that a tablet keeps, and a version made from what
// is in them. Run it after every change in site/:  node tools/offline.mjs
// tools/check.mjs says if it was forgotten: the tablets would then stay on the old game.
import crypto from 'node:crypto';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const site = new URL('../site/', import.meta.url);
const worker = new URL('sw.js', site);

export function offlineLines() {
  const files = fs.readdirSync(site, { recursive: true }).map((name) => name.replaceAll('\\', '/'))
    .filter((name) => fs.statSync(new URL(name, site)).isFile() && !/^(sw\.js|record\.\w+)$|(^|\/)\./.test(name)).sort();
  const hash = crypto.createHash('sha256');
  for (const name of files) hash.update(name + '\0').update(fs.readFileSync(new URL(name, site)));
  return [
    `const VERSION = '${hash.digest('hex').slice(0, 12)}';`,
    `const FILES = [${files.map((name) => `'${name === 'index.html' ? './' : name}'`).join(', ')}];`
  ];
}
export const offlineIsReady = () => offlineLines().every((line) => fs.readFileSync(worker, 'utf8').includes(line + '\n'));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [version, files] = offlineLines();
  fs.writeFileSync(worker, fs.readFileSync(worker, 'utf8').replace(/^const VERSION = .*$/m, version).replace(/^const FILES = .*$/m, files));
  console.log(version);
}
