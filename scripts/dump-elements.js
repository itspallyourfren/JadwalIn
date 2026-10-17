const fs = require('fs');
let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/70a06211-e99b-4c12-85a6-a5355b5dff19/.system_generated/steps/137/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);

for (let p = 1; p <= 35; p++) {
  console.log(`\n=== PAGE ${p} ===`);
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  pageTexts.forEach(el => {
    const t = el.regions.map(r => r.text).join('').trim();
    const pos = el.containerElement.position;
    console.log(`  id=${el.element_id} top=${Math.round(pos.top)} left=${Math.round(pos.left)} w=${Math.round(pos.width)} h=${Math.round(pos.height)} | text: "${t}"`);
  });
}
