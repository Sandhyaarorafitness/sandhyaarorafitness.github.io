import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const APP_ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.resolve(APP_ROOT, '../free-fitness-resources/indian-weight-loss-diet-plan');
const SSR_DIR = path.resolve(APP_ROOT, '.ssr-dist');
const INDEX_HTML_PATH = path.join(OUT_DIR, 'index.html');

async function main() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error(`Expected Vite build output at ${INDEX_HTML_PATH}`);
  }

  const entryCandidates = fs
    .readdirSync(SSR_DIR)
    .filter((f) => f.startsWith('entry-server') && (f.endsWith('.mjs') || f.endsWith('.js')));

  if (entryCandidates.length === 0) {
    throw new Error(`Could not find compiled entry-server module inside ${SSR_DIR}`);
  }

  const ssrModuleUrl = pathToFileURL(path.join(SSR_DIR, entryCandidates[0])).href;
  const { render } = await import(ssrModuleUrl);

  const renderedHtml = render();
  const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');

  const markerRegex = /<!--ssr-start-->[\s\S]*?<!--ssr-end-->/;
  if (!markerRegex.test(templateHtml)) {
    throw new Error('Missing <!--ssr-start-->...<!--ssr-end--> markers in index.html');
  }

  const finalHtml = templateHtml.replace(
    markerRegex,
    renderedHtml
  );

  fs.writeFileSync(INDEX_HTML_PATH, finalHtml, 'utf8');
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`Pre-rendered SSR HTML cleanly into ${INDEX_HTML_PATH} (${finalHtml.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
