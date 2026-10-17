const fs = require('fs');

let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/70a06211-e99b-4c12-85a6-a5355b5dff19/.system_generated/steps/68/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);

console.log('Transaction ID:', out.transaction ? out.transaction.transaction_id : 'NO TX');
console.log('Total pages:', out.pages ? out.pages.length : 0);

const teknik = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf-8'));

function fmt(n) {
  if (n > 0) return '+' + n;
  return '' + n;
}

const diffs = [];
for (let p = 1; p <= 35; p++) {
  const t = teknik[p-1];
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  const energyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left < 350);
  const joyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 350 && r.containerElement.position.left < 600);
  const stressEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 600);
  const undEl = pageTexts.find(r => r.containerElement.position.top > 1150 && r.containerElement.position.left < 400);
  const progEl = pageTexts.find(r => r.containerElement.position.top > 1150 && r.containerElement.position.left >= 600);

  const check = (el, val, statName) => {
    if (!el) {
      console.log('Page ' + p + ' missing el for ' + statName);
      return;
    }
    const curr = el.regions.map(r => r.text).join('').trim();
    const target = fmt(val);
    if (curr !== target) {
      diffs.push({
        page: p,
        cardId: t.id,
        name: t.name,
        stat: statName,
        currentInCanva: curr,
        targetInJson: target,
        element_id: el.element_id
      });
    }
  };

  check(energyEl, t.energy, 'energy');
  check(joyEl, t.joy, 'joy');
  check(stressEl, t.stress, 'stress');
  check(undEl, t.understanding, 'understanding');
  check(progEl, t.progress, 'progress');
}

console.log('Total diffs found:', diffs.length);
diffs.forEach(d => {
  console.log(`Page ${d.page} [${d.cardId} ${d.name}] ${d.stat}: '${d.currentInCanva}' -> '${d.targetInJson}'`);
});

fs.writeFileSync('d:/JadwalIn/scripts/canva_diffs.json', JSON.stringify({
  transaction_id: out.transaction.transaction_id,
  pages: out.pages,
  diffs
}, null, 2));
