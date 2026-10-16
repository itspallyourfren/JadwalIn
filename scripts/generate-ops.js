const fs = require('fs');
let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/7ae57ea9-e91c-4c43-81a2-7dab8836e5f9/.system_generated/steps/42/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);
const teknik = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf-8'));

function fmt(n) {
  if (n > 0) return '+' + n;
  return '' + n;
}

const ops = [];
const summary = [];

for (let p = 1; p <= 35; p++) {
  const t = teknik[p-1];
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  const energyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left < 350);
  const joyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 350 && r.containerElement.position.left < 600);
  const stressEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 600);
  const undEl = pageTexts.find(r => r.containerElement.position.top > 1150 && r.containerElement.position.left < 400);
  const progEl = pageTexts.find(r => r.containerElement.position.top > 1150 && r.containerElement.position.left >= 600);

  const cardChanges = [];

  const check = (el, val, statName, label) => {
    if (!el) {
      console.error('Missing el on page', p, statName);
      return;
    }
    const curr = el.regions.map(r => r.text).join('');
    const target = fmt(val);
    if (curr !== target) {
      ops.push({
        type: 'replace_text',
        element_id: el.element_id,
        text: target
      });
      cardChanges.push({ stat: label, from: curr, to: target });
    }
  };

  check(energyEl, t.energy, 'energy', 'Energi (Biru)');
  check(joyEl, t.joy, 'joy', 'Joy (Kuning)');
  check(stressEl, t.stress, 'stress', 'Stres (Merah)');
  check(undEl, t.understanding, 'understanding', 'Pemahaman (Ungu)');
  check(progEl, t.progress, 'progress', 'Progres (Hijau)');

  if (cardChanges.length > 0) {
    summary.push({ page: p, id: t.id, name: t.name, changes: cardChanges });
  }
}

console.log('Total operations:', ops.length);
fs.writeFileSync('d:/JadwalIn/scripts/canva-ops.json', JSON.stringify({
  transaction_id: out.transaction.transaction_id,
  page_index: 1,
  pages: out.pages,
  operations: ops,
  summary
}, null, 2));

console.log('Wrote canva-ops.json successfully.');
