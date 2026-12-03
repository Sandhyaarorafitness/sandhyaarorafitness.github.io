import fs from 'node:fs';
import path from 'node:path';

const TARGET_HTML = path.resolve(
  import.meta.dirname,
  '../../free-fitness-resources/indian-weight-loss-diet-plan/index.html'
);

if (!fs.existsSync(TARGET_HTML)) {
  console.error(`Missing built HTML at ${TARGET_HTML}`);
  process.exit(1);
}

const rawHtml = fs.readFileSync(TARGET_HTML, 'utf8');
const mainMatch = rawHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
if (!mainMatch) {
  console.error('Could not find <main>...</main> in built HTML.');
  process.exit(1);
}

let proseHtml = mainMatch[1];

// Strip non-reader sections / UI controls / forms / scripts / comments / reference section / hidden traps
proseHtml = proseHtml
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
  .replace(/<form[\s\S]*?<\/form>/gi, ' ')
  .replace(/<button[\s\S]*?<\/button>/gi, ' ')
  .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
  .replace(/<section[^>]*id="references"[\s\S]*?<\/section>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z0-9#]+;/gi, ' ');

const words = proseHtml
  .trim()
  .split(/\s+/)
  .filter((w) => /[a-zA-Z0-9\u0900-\u097F]/.test(w));

console.log(`Substantive visible reader word count inside <main>: ${words.length}`);

if (words.length < 3000) {
  console.error(`ERROR: Reader word count (${words.length}) is below minimum threshold of 3,000.`);
  process.exit(1);
}

console.log('PASS: Reader word count meets >= 3,000 editorial words requirement.');
