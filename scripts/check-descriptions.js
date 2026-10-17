const fs = require('fs');

let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/70a06211-e99b-4c12-85a6-a5355b5dff19/.system_generated/steps/137/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);

const teknik = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf-8'));

const results = [];

for (let p = 1; p <= 35; p++) {
  const t = teknik[p-1];
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  const descEl = pageTexts.find(r => Math.round(r.containerElement.position.top) === 1048 || (r.containerElement.position.top > 1000 && r.containerElement.position.top < 1120));
  const descText = descEl ? descEl.regions.map(r => r.text).join('').trim() : 'NOT_FOUND';
  
  results.push({
    page: p,
    id: t.id,
    name: t.name,
    descElId: descEl ? descEl.element_id : null,
    canvaDesc: descText,
    jsonDesc: t.description,
    jsonSpecial: t.specialEffect,
    timeReq: t.timeRequirement
  });
}

fs.writeFileSync('d:/JadwalIn/scripts/canva_descriptions_audit.json', JSON.stringify(results, null, 2));

results.forEach(r => {
  console.log(`\n[Page ${r.page}] ${r.id} - ${r.name}`);
  console.log(`  CANVA DESC:   "${r.canvaDesc}"`);
  console.log(`  JSON DESC:    "${r.jsonDesc}"`);
  console.log(`  JSON SPECIAL: "${r.jsonSpecial}"`);
});
