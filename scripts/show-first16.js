const fs = require('fs');
const d = JSON.parse(fs.readFileSync('d:/JadwalIn/scripts/canva_descriptions_audit.json', 'utf-8'));
d.slice(0, 16).forEach(r => {
  console.log(`[Page ${r.page}] ${r.id} - ${r.name}`);
  console.log(`  CANVA DESC:   "${r.canvaDesc}"`);
  console.log(`  JSON SPECIAL: "${r.jsonSpecial}"`);
});
