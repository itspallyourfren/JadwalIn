import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (/\.(ts|tsx|json|html|css)$/.test(file)) {
      results.push(full);
    }
  });
  return results;
}

const targetDirs = ['src', 'game/src'];
const publicDirs = ['public', 'game/public'];

let targetDir = targetDirs.find(d => fs.existsSync(d));
let publicDir = publicDirs.find(d => fs.existsSync(d));

const files = walk(targetDir);
const assetRegex = /\/assets\/[a-zA-Z0-9_\-\.\/]+/g;
const missing = new Set();
const found = new Set();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(assetRegex);
  if (matches) {
    for (const match of matches) {
      const clean = match.replace(/[\),;\"']+$/, '');
      if (clean.includes('.')) {
        const fullPath = path.join(publicDir, clean);
        if (!fs.existsSync(fullPath)) {
          missing.add(`${clean} (in ${path.relative('.', file)})`);
        } else {
          found.add(clean);
        }
      }
    }
  }
}

console.log(`Verified ${found.size} valid asset references.`);
if (missing.size > 0) {
  console.error(`MISSING ASSETS (${missing.size}):`);
  for (const m of missing) console.error(' ❌ ' + m);
  process.exit(1);
} else {
  console.log('✅ All referenced assets exist!');
}
