import fs from 'node:fs';
import path from 'node:path';
import { CHARACTER_ASSETS, CARD_ASSETS, NPC_ASSETS } from '../src/data/assetMap';

const publicDir = 'public';
let missingCount = 0;

function check(filePath: string, desc: string) {
  const full = path.join(publicDir, filePath);
  if (!fs.existsSync(full)) {
    console.error(`❌ Missing asset [${desc}]: ${filePath}`);
    missingCount++;
  }
}

// 1. Characters
for (const [id, c] of Object.entries(CHARACTER_ASSETS)) {
  check(c.avatar, `${id} avatar`);
  check(c.sprite, `${id} sprite`);
  check(c.splash, `${id} splash`);
  check(c.bg, `${id} bg`);
}

// 2. Cards
for (const [id, cardPath] of Object.entries(CARD_ASSETS)) {
  check(cardPath, `${id} card`);
}

// 3. Endings
for (let i = 1; i <= 10; i++) {
  const endNum = String(i).padStart(2, '0');
  check(`/assets/ending/end_${endNum}.webp`, `Ending ${i}`);
}

// 4. Expressions
const exprs = ['biasa', 'senang', 'panik', 'lelah', 'fokus'];
const charCodes = [
  'chr_01_raden',
  'chr_02_nirmala',
  'chr_03_celyn',
  'chr_04_fabian',
  'chr_05_divan',
  'chr_06_sheva',
];
for (const code of charCodes) {
  for (const expr of exprs) {
    check(`/assets/char/expressions/${code}_${expr}.webp`, `${code} ${expr}`);
  }
}

// 5. NPCs
for (const [key, npcPath] of Object.entries(NPC_ASSETS)) {
  check(npcPath, `NPC ${key}`);
}

// 6. Mascot Anna expressions
const annaExprs = [
  'mascot_anna.webp',
  'mascot_anna_berpikir.webp',
  'mascot_anna_kaget.webp',
  'mascot_anna_kaget_lucu.webp',
  'mascot_anna_ketawa.webp',
  'mascot_anna_malu.webp',
  'mascot_anna_marah.webp',
  'mascot_anna_marah_serius.webp',
  'mascot_anna_menjelaskan.webp',
  'mascot_anna_menyapa.webp',
  'mascot_anna_ngantuk.webp',
  'mascot_anna_percaya_diri.webp',
  'mascot_anna_semangat.webp',
];
for (const anna of annaExprs) {
  check(`/assets/char/${anna}`, `Mascot ${anna}`);
}

if (missingCount === 0) {
  console.log('✅ ALL dynamic assets verified successfully! (0 missing)');
} else {
  console.error(`❌ Total missing dynamic assets: ${missingCount}`);
  process.exit(1);
}
