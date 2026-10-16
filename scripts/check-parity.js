const fs = require('fs');
const teknik = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf-8'));
const csv = fs.readFileSync('d:/JadwalIn/sheet_teknik_live.csv', 'utf-8');

function parseVal(v) {
  if (typeof v === 'number') return v;
  if (!v || typeof v !== 'string') return 0;
  const clean = v.replace(/Plus\s*/gi, '').replace(/Minus\s*/gi, '-').replace(',', '.').trim();
  const n = parseFloat(clean);
  return isNaN(n) ? 0 : n;
}

function parseCsv(str) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '"') {
      if (inQuotes && str[i+1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      row.push(cur);
      cur = '';
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && str[i+1] === '\n') i++;
      row.push(cur);
      cur = '';
      if (row.some(x => x.trim().length > 0)) rows.push(row);
      row = [];
    } else {
      cur += c;
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    if (row.some(x => x.trim().length > 0)) rows.push(row);
  }
  return rows;
}

const parsed = parseCsv(csv);
console.log('Total parsed rows:', parsed.length);
const rows = parsed.slice(2);
console.log('Data rows:', rows.length);

let mismatch = 0;
for (let i = 0; i < rows.length; i++) {
  const r = rows[i];
  const t = teknik[i];
  const csvStats = {
    id: r[0],
    und: parseVal(r[4]),
    prog: parseVal(r[5]),
    eng: parseVal(r[6]),
    joy: parseVal(r[7]),
    str: parseVal(r[8]),
  };
  const jsonStats = {
    id: t.id,
    und: t.understanding,
    prog: t.progress,
    eng: t.energy,
    joy: t.joy,
    str: t.stress,
  };
  if (JSON.stringify(csvStats) !== JSON.stringify(jsonStats)) {
    console.log('Mismatch at row', i+1, csvStats, jsonStats);
    mismatch++;
  }
}
if (mismatch === 0) {
  console.log('PERFECT MATCH: teknik.json is 100% in sync with the live Google Sheet!');
}
