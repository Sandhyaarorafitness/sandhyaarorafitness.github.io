import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const APP_ROOT = path.resolve(import.meta.dirname, '..');
const SSR_DIR = path.resolve(APP_ROOT, '.ssr-dist');

const TARGET_MAP = {
  diet: {
    outDir: path.resolve(APP_ROOT, '../free-fitness-resources/indian-weight-loss-diet-plan'),
    builtHtmlName: 'index.html',
  },
  strength: {
    outDir: path.resolve(APP_ROOT, '../resources/free-strength-training-plan-indian-women'),
    builtHtmlName: 'strength.html',
  },
  hub: {
    outDir: path.resolve(APP_ROOT, '../resources'),
    builtHtmlName: 'resources.html',
  },
};

const target = process.env.BUILD_TARGET || 'diet';
const config = TARGET_MAP[target];
if (!config) {
  throw new Error(`Unknown BUILD_TARGET: ${target}`);
}

async function main() {
  const builtPath = path.join(config.outDir, config.builtHtmlName);
  const finalIndexPath = path.join(config.outDir, 'index.html');

  if (!fs.existsSync(builtPath)) {
    throw new Error(`Expected Vite build output at ${builtPath}`);
  }

  const entryCandidates = fs
    .readdirSync(SSR_DIR)
    .filter((f) => f.startsWith('entry-server') && (f.endsWith('.mjs') || f.endsWith('.js')));

  if (entryCandidates.length === 0) {
    throw new Error(`Could not find compiled entry-server module inside ${SSR_DIR}`);
  }

  const ssrModuleUrl = pathToFileURL(path.join(SSR_DIR, entryCandidates[0])).href;
  const { render } = await import(ssrModuleUrl);

  const renderedHtml = render(target);
  const templateHtml = fs.readFileSync(builtPath, 'utf8');

  const markerRegex = /<!--ssr-start-->[\s\S]*?<!--ssr-end-->/;
  if (!markerRegex.test(templateHtml)) {
    throw new Error(`Missing <!--ssr-start-->...<!--ssr-end--> markers in ${builtPath}`);
  }

  const finalHtml = templateHtml.replace(markerRegex, renderedHtml);

  fs.writeFileSync(finalIndexPath, finalHtml, 'utf8');
  if (builtPath !== finalIndexPath && fs.existsSync(builtPath)) {
    fs.unlinkSync(builtPath);
  }
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`[${target}] Pre-rendered SSR HTML -> ${finalIndexPath} (${finalHtml.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
