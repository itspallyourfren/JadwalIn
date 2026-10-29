const fs = require('fs');

const cards = JSON.parse(fs.readFileSync('game/src/data/teknik.json', 'utf8'));
const descContent = fs.readFileSync('scripts/step381_descriptions.txt', 'utf8');
const descMap = {};
descContent.split('\n').filter(l => l.includes('| **TEK_')).forEach(l => {
  const parts = l.split('|').map(p => p.trim());
  const id = parts[1].replace(/\*\*/g, '');
  const text = parts[3].replace(/\*\*/g, '');
  descMap[id] = text;
});

const line = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/7ae57ea9-e91c-4c43-81a2-7dab8836e5f9/.system_generated/steps/1061/output.txt', 'utf8').split('\n')[0];
const data = JSON.parse(line);

let errors = [];

function getText(elem) {
  if (!elem || !elem.regions) return '';
  return elem.regions.map(r => r.text || '').join('');
}

function getColor(elem) {
  if (!elem || !elem.regions) return '';
  for (const r of elem.regions) {
    if (r.formatting && r.formatting.color) return r.formatting.color;
  }
  return '';
}

for (let p = 1; p <= 35; p++) {
  const card = cards[p - 1];
  const targetDesc = descMap[card.id];
  const elems = data.richtexts.filter(r => r.page_index === p);

  const energy = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left < 400);
  const joy = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left >= 400 && e.containerElement.position.left < 650);
  const stress = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left >= 650);
  const und = elems.find(e => e.containerElement.position.top > 1150 && e.containerElement.position.left < 500);
  const prog = elems.find(e => e.containerElement.position.top > 1150 && e.containerElement.position.left >= 500);
  const title = elems.find(e => e.containerElement.position.top >= 900 && e.containerElement.position.top < 1000);
  const desc = elems.find(e => e.containerElement.position.top >= 1000 && e.containerElement.position.top < 1150);

  function fmtVal(v) { return v > 0 ? '+' + v : '' + v; }

  const eText = getText(energy);
  const jText = getText(joy);
  const sText = getText(stress);
  const uText = getText(und);
  const pText = getText(prog);
  const dText = getText(desc);

  // Check stats text
  if (eText !== fmtVal(card.energy)) errors.push(`P${p} Energy mismatch: got '${eText}', expected '${fmtVal(card.energy)}'`);
  if (jText !== fmtVal(card.joy)) errors.push(`P${p} Joy mismatch: got '${jText}', expected '${fmtVal(card.joy)}'`);
  if (sText !== fmtVal(card.stress)) errors.push(`P${p} Stress mismatch: got '${sText}', expected '${fmtVal(card.stress)}'`);
  if (uText !== fmtVal(card.understanding)) errors.push(`P${p} Und mismatch: got '${uText}', expected '${fmtVal(card.understanding)}'`);
  if (pText !== fmtVal(card.progress)) errors.push(`P${p} Prog mismatch: got '${pText}', expected '${fmtVal(card.progress)}'`);

  // Check description text
  if (dText.trim() !== targetDesc.trim()) {
    errors.push(`P${p} Desc mismatch: got '${dText}', expected '${targetDesc}'`);
  }

  // Check colors
  const undColor = getColor(und);
  const progColor = getColor(prog);
  if (undColor !== '#FF976A') errors.push(`P${p} Und color: got '${undColor}', expected '#FF976A'`);
  if (progColor !== '#FF73FE') errors.push(`P${p} Prog color: got '${progColor}', expected '#FF73FE'`);
}

console.log('Total verification errors across 35 cards:', errors.length);
if (errors.length > 0) {
  console.log('Errors:', errors);
} else {
  console.log('ALL 35 CARDS VERIFIED PERFECTLY! 100% MATCH WITH TEKNIK.JSON AND CASUAL DESCRIPTIONS!');
}
