const fs = require('fs');
const dump = JSON.parse(fs.readFileSync('d:/JadwalIn/sheet_dump.json', 'utf-8'));
const csv = fs.readFileSync('d:/JadwalIn/sheet_teknik_live.csv', 'utf-8');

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

const parsed = parseCsv(csv).slice(2);
const dumpTeknik = dump.Teknik.slice(2);

console.log('Live sheet rows:', parsed.length);
console.log('Dump rows:', dumpTeknik.length);

for (let i = 0; i < parsed.length; i++) {
  const liveRow = parsed[i];
  const dumpRow = dumpTeknik[i];
  for (let col = 0; col < 9; col++) {
    const lVal = (liveRow[col] || '').trim();
    const dVal = (dumpRow[col] || '').trim();
    if (lVal !== dVal) {
      console.log(`Diff at ${liveRow[0]} (${liveRow[1]}), col ${col}: Live="${lVal}" vs Dump="${dVal}"`);
    }
  }
}
