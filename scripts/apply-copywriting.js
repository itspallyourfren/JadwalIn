const fs = require('fs');

let txt = fs.readFileSync('C:/Users/itspallyourfren/.gemini/antigravity/brain/70a06211-e99b-4c12-85a6-a5355b5dff19/.system_generated/steps/137/output.txt', 'utf-8');
const jsonStr = txt.replace(/\[Resource offloaded to .*?\]/g, '').trim();
const out = JSON.parse(jsonStr);

const copyUpdates = JSON.parse(fs.readFileSync('d:/JadwalIn/scripts/copywriting_revisions.json', 'utf-8'));

const operations = [];

for (const [cardId, info] of Object.entries(copyUpdates)) {
  const p = info.page;
  const pageTexts = out.richtexts.filter(r => r.page_index === p);
  const descEl = pageTexts.find(r => Math.round(r.containerElement.position.top) === 1048 || (r.containerElement.position.top > 1000 && r.containerElement.position.top < 1120));
  
  if (!descEl) {
    console.error(`ERROR: descEl not found on page ${p} for ${cardId}`);
    continue;
  }
  
  operations.push({
    type: 'replace_text',
    element_id: descEl.element_id,
    text: info.new
  });
}

const payload = {
  transaction_id: out.transaction.transaction_id,
  page_index: copyUpdates.TEK_06.page,
  pages: out.pages,
  operations,
  user_intent: 'Update card copywriting descriptions across 10 technique cards to match latest gameplay mechanics'
};

fs.writeFileSync('d:/JadwalIn/scripts/canva_copywriting_payload.json', JSON.stringify(payload, null, 2));
console.log(`Prepared ${operations.length} copywriting update operations for transaction ${out.transaction.transaction_id}`);
