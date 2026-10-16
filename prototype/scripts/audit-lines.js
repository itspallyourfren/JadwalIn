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
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      const lines = fs.readFileSync(full, 'utf8').split('\n').length;
      results.push({ file: full.replace(/\\/g, '/'), lines });
    }
  });
  return results;
}

const targetDir = fs.existsSync('src') ? 'src' : fs.existsSync('prototype/src') ? 'prototype/src' : '../src';
const files = walk(targetDir);
files.sort((a, b) => b.lines - a.lines);
console.log('Top 15 files by line count:');
files.slice(0, 15).forEach((f) => console.log(f.lines + ' lines: ' + f.file));

const over500 = files.filter((f) => f.lines > 500);
console.log('\nFiles > 500 lines:', over500.length);
if (over500.length > 0) {
  console.log(over500);
}
