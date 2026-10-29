const fs = require('fs');

const cards = JSON.parse(fs.readFileSync('d:/JadwalIn/game/src/data/teknik.json', 'utf8'));
const descContent = fs.readFileSync('d:/JadwalIn/scripts/step381_descriptions.txt', 'utf8');
const descMap = {};
descContent.split('\n').filter(l => l.includes('| **TEK_')).forEach(l => {
  const parts = l.split('|').map(p => p.trim());
  const id = parts[1].replace(/\*\*/g, '');
  const text = parts[3].replace(/\*\*/g, '');
  descMap[id] = text;
});

function generateBatch(stateFilePath, startPage, endPage, transactionId) {
  const line = fs.readFileSync(stateFilePath, 'utf8').split('\n')[0];
  const data = JSON.parse(line);

  const ops = [];

  for (let p = startPage; p <= endPage; p++) {
    const card = cards[p - 1];
    const targetDesc = descMap[card.id];
    const elems = data.richtexts.filter(r => r.page_index === p);

    const energy = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left < 400);
    const joy = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left >= 400 && e.containerElement.position.left < 650);
    const stress = elems.find(e => e.containerElement.position.top < 850 && e.containerElement.position.left >= 650);
    const und = elems.find(e => e.containerElement.position.top > 1150 && e.containerElement.position.left < 500);
    const prog = elems.find(e => e.containerElement.position.top > 1150 && e.containerElement.position.left >= 500);
    const title = elems.find(e => e.containerElement.position.top >= 850 && e.containerElement.position.top < 1010);
    const desc = elems.find(e => e.containerElement.position.top >= 1010 && e.containerElement.position.top < 1150);

    const eTarget = card.energy > 0 ? '+' + card.energy : '' + card.energy;
    const jTarget = card.joy > 0 ? '+' + card.joy : '' + card.joy;
    const sTarget = card.stress > 0 ? '+' + card.stress : '' + card.stress;
    const uTarget = card.understanding > 0 ? '+' + card.understanding : '' + card.understanding;
    const prTarget = card.progress > 0 ? '+' + card.progress : '' + card.progress;

    // Energy
    const eCur = energy.regions.map(r=>r.text).join('').trim();
    if (eCur !== eTarget) {
      ops.push({ type: 'replace_text', element_id: energy.element_id, text: eTarget });
    }
    ops.push({ type: 'format_text', element_id: energy.element_id, formatting: { color: '#5170FF', font_size: 107, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'position_element', element_id: energy.element_id, top: 780, left: 295 });

    // Joy
    const jCur = joy.regions.map(r=>r.text).join('').trim();
    if (jCur !== jTarget) {
      ops.push({ type: 'replace_text', element_id: joy.element_id, text: jTarget });
    }
    ops.push({ type: 'format_text', element_id: joy.element_id, formatting: { color: '#F0E714', font_size: 107, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'position_element', element_id: joy.element_id, top: 780, left: 495 });

    // Stress
    const sCur = stress.regions.map(r=>r.text).join('').trim();
    if (sCur !== sTarget) {
      ops.push({ type: 'replace_text', element_id: stress.element_id, text: sTarget });
    }
    ops.push({ type: 'format_text', element_id: stress.element_id, formatting: { color: '#FF3600', font_size: 107, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'position_element', element_id: stress.element_id, top: 780, left: 700 });

    // Und
    const uCur = und.regions.map(r=>r.text).join('').trim();
    if (uCur !== uTarget) {
      ops.push({ type: 'replace_text', element_id: und.element_id, text: uTarget });
    }
    ops.push({ type: 'format_text', element_id: und.element_id, formatting: { color: '#FF976A', font_size: 107, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'position_element', element_id: und.element_id, top: 1195, left: 125 });

    // Prog
    const prCur = prog.regions.map(r=>r.text).join('').trim();
    if (prCur !== prTarget) {
      ops.push({ type: 'replace_text', element_id: prog.element_id, text: prTarget });
    }
    ops.push({ type: 'format_text', element_id: prog.element_id, formatting: { color: '#FF73FE', font_size: 107, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'position_element', element_id: prog.element_id, top: 1205, left: 865 });

    // Title
    const titleText = title.regions.map(r=>r.text).join('');
    if (titleText.trim() !== titleText) {
      ops.push({ type: 'replace_text', element_id: title.element_id, text: titleText.trim() });
    }
    ops.push({ type: 'format_text', element_id: title.element_id, formatting: { font_size: 64, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'resize_element', element_id: title.element_id, width: 760 });
    ops.push({ type: 'position_element', element_id: title.element_id, top: 966, left: 164 });

    // Desc
    const dCur = desc.regions.map(r=>r.text).join('').trim();
    if (dCur !== targetDesc) {
      ops.push({ type: 'replace_text', element_id: desc.element_id, text: targetDesc });
    }
    ops.push({ type: 'format_text', element_id: desc.element_id, formatting: { font_size: 45, line_height: 0.97, font_weight: 'normal', text_align: 'center' } });
    ops.push({ type: 'resize_element', element_id: desc.element_id, width: 760 });
    ops.push({ type: 'position_element', element_id: desc.element_id, top: 1038, left: 164 });
  }

  const payload = {
    transaction_id: transactionId,
    page_index: startPage,
    pages: data.pages,
    operations: ops,
    user_intent: `Update cards ${startPage} to ${endPage} with new balancing stats and casual descriptions`
  };

  const outFile = `d:/JadwalIn/scripts/batch_${startPage}_${endPage}.json`;
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2));
  console.log(`Generated ${outFile} with ${ops.length} operations.`);
  return { outFile, opsCount: ops.length };
}

const args = process.argv.slice(2);
if (args.length >= 4) {
  generateBatch(args[0], parseInt(args[1], 10), parseInt(args[2], 10), args[3]);
}

module.exports = { generateBatch };
