const fs = require('fs');

const diffData = JSON.parse(fs.readFileSync('d:/JadwalIn/scripts/canva_diffs.json', 'utf-8'));

const operations = diffData.diffs.map(d => ({
  type: 'replace_text',
  element_id: d.element_id,
  text: d.targetInJson
}));

const payload = {
  transaction_id: diffData.transaction_id,
  page_index: diffData.diffs[0].page,
  pages: diffData.pages,
  operations,
  user_intent: 'Update all 50 stat values across technique cards to match the latest game balance in teknik.json'
};

fs.writeFileSync('d:/JadwalIn/scripts/canva_update_payload.json', JSON.stringify(payload, null, 2));
console.log('Prepared', operations.length, 'operations for transaction', diffData.transaction_id);
