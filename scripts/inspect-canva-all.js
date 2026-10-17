const fs = require('fs');

let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/70a06211-e99b-4c12-85a6-a5355b5dff19/.system_generated/steps/137/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);

console.log('Transaction ID:', out.transaction ? out.transaction.transaction_id : 'NO TX');
console.log('Total pages:', out.pages ? out.pages.length : 0);

const teknik = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf-8'));

const cardsData = [];

for (let p = 1; p <= 35; p++) {
  const t = teknik[p-1];
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  
  // Sort elements by top position
  const sorted = [...pageTexts].sort((a, b) => a.containerElement.position.top - b.containerElement.position.top);
  
  // Title is usually around top 850-1000
  // Description is usually at the bottom (top 1000-1200, below title)
  const titleEl = pageTexts.find(r => r.containerElement.position.top > 800 && r.containerElement.position.top < 1050 && r.containerElement.position.left < 500);
  const descEl = pageTexts.find(r => r.containerElement.position.top >= 1000 && r.containerElement.position.top < 1200);

  const energyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left < 350);
  const joyEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 350 && r.containerElement.position.left < 600);
  const stressEl = pageTexts.find(r => r.containerElement.position.top < 850 && r.containerElement.position.left >= 600);
  const undEl = pageTexts.find(r => r.containerElement.position.top > 1200 && r.containerElement.position.left < 400);
  const progEl = pageTexts.find(r => r.containerElement.position.top > 1200 && r.containerElement.position.left >= 600);

  const getT = el => el ? el.regions.map(r => r.text).join('').trim() : '';

  cardsData.push({
    page: p,
    id: t.id,
    name: t.name,
    canvaTitle: getT(titleEl),
    canvaDesc: getT(descEl),
    canvaDescElId: descEl ? descEl.element_id : null,
    jsonDesc: t.description,
    jsonSpecial: t.specialEffect,
    stats: {
      energy: getT(energyEl),
      joy: getT(joyEl),
      stress: getT(stressEl),
      und: getT(undEl),
      prog: getT(progEl)
    }
  });
}

fs.writeFileSync('d:/JadwalIn/scripts/canva_all_cards.json', JSON.stringify({
  transaction_id: out.transaction ? out.transaction.transaction_id : null,
  pages: out.pages,
  cards: cardsData
}, null, 2));

cardsData.forEach(c => {
  console.log(`\n=== Page ${c.page}: [${c.id}] ${c.name} ===`);
  console.log(`Canva Title: "${c.canvaTitle}"`);
  console.log(`Canva Desc:  "${c.canvaDesc}"`);
  console.log(`Stats Canva: E=${c.stats.energy}, J=${c.stats.joy}, S=${c.stats.stress}, U=${c.stats.und}, P=${c.stats.prog}`);
  console.log(`JSON Desc:   "${c.jsonDesc}"`);
  console.log(`JSON Effect: "${c.jsonSpecial.slice(0, 100)}..."`);
});
