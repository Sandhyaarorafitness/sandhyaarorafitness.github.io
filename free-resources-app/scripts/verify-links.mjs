import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = path.resolve(import.meta.dirname, '../..');
const TARGET_HTML = path.join(REPO_ROOT, 'free-fitness-resources/indian-weight-loss-diet-plan/index.html');

const html = fs.readFileSync(TARGET_HTML, 'utf8');
const matches = [...html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1]);
const uniquePaths = [...new Set(matches)].sort();

const missing = [];
for (const p of uniquePaths) {
  let fsRel = p.replace(/^\/+/, '');
  if (fsRel === '') {
    fsRel = 'index.html';
  } else if (fsRel.endsWith('/')) {
    fsRel += 'index.html';
  }
  const full = path.join(REPO_ROOT, fsRel);
  if (!fs.existsSync(full)) {
    missing.push(p);
  }
}

const pdfPath = path.join(REPO_ROOT, 'assets/downloads/free-7-day-indian-fat-loss-meal-planner.pdf');
const pdfOk = fs.existsSync(pdfPath);

console.log(`Checked ${uniquePaths.length} internal routes/assets.`);
console.log('PDF hosted asset present:', pdfOk, `(${pdfOk ? fs.statSync(pdfPath).size : 0} bytes)`);
console.log('Missing internal paths:', missing);

if (!pdfOk || missing.length > 0) {
  process.exit(1);
}
console.log('PASS: All internal links, styles, bundles, images, and downloadable PDF resolve cleanly.');
