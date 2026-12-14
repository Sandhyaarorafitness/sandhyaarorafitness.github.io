import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = path.resolve(import.meta.dirname, '../..');
const PAGES = [
  'free-fitness-resources/indian-weight-loss-diet-plan/index.html',
  'resources/index.html',
  'resources/free-strength-training-plan-indian-women/index.html',
];

const missing = [];
let checkedTotal = 0;

for (const pageRel of PAGES) {
  const fullHtml = path.join(REPO_ROOT, pageRel);
  if (!fs.existsSync(fullHtml)) {
    throw new Error(`Missing built page: ${pageRel}`);
  }
  const html = fs.readFileSync(fullHtml, 'utf8');
  const matches = [...html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1]);
  const uniquePaths = [...new Set(matches)].sort();
  for (const p of uniquePaths) {
    checkedTotal += 1;
    let fsRel = p.replace(/^\/+/, '');
    if (fsRel === '') {
      fsRel = 'index.html';
    } else if (fsRel.endsWith('/')) {
      fsRel += 'index.html';
    }
    const resolved = path.join(REPO_ROOT, fsRel);
    if (!fs.existsSync(resolved)) {
      missing.push(`${pageRel} -> ${p}`);
    }
  }
}

const pdfs = [
  'assets/downloads/free-7-day-indian-fat-loss-meal-planner.pdf',
  'assets/downloads/free-4-week-strength-training-starter-plan-indian-women.pdf',
];

for (const pdf of pdfs) {
  const fullPdf = path.join(REPO_ROOT, pdf);
  if (!fs.existsSync(fullPdf)) {
    throw new Error(`Missing PDF asset: ${pdf}`);
  }
  console.log(`PDF hosted asset present: ${pdf} (${fs.statSync(fullPdf).size} bytes)`);
}

console.log(`Checked ${checkedTotal} route/asset references across ${PAGES.length} React pages.`);
console.log('Missing internal paths:', missing);
if (missing.length > 0) {
  process.exit(1);
}
console.log('PASS: All internal links, styles, bundles, images, and downloadable PDFs resolve cleanly.');
