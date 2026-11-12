const fs = require('fs');
const path = require('path');

function getAllFiles(dir, exts = ['.tsx', '.ts']) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(fullPath, exts));
    } else {
      if (exts.some(ext => file.endsWith(ext)) && !file.includes('.test.') && !file.endsWith('.d.ts')) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

const componentFiles = getAllFiles('game/src/components');
const screenFiles = getAllFiles('game/src/screens');
const allFiles = [...componentFiles, ...screenFiles];

const suspiciousWords = [
  'Mulai', 'Pengaturan', 'KRS', 'Babak', 'Tugas', 'Kuliah',
  'Istirahat', 'Beban', 'Pemahaman', 'Progres', 'Kondisi', 'Catatan', 'Kembali',
  'Simpan', 'Batal', 'Tutup', 'Lanjut', 'Kumpulkan', 'Pilih', 'Buang',
  'Energi', 'Joy', 'Stres', 'Karakter', 'Mahasiswa', 'Tenggat', 'Nilai',
  'Arsip', 'Riwayat', 'Galeri', 'Tutorial', 'Keluar', 'Halaman',
  'Pasti', 'Acak', 'Selesai', 'Lewati', 'Bantuan', 'Katalog', 'Daftar',
  'Laci', 'Meja', 'Pikiran', 'Malam', 'Pagi', 'Siang', 'Sore',
  'Aktif', 'Pasif', 'Syarat', 'Prasyarat', 'Keunggulan', 'Tantangan',
  'Saran', 'Strategi', 'Belajar', 'Keahlian', 'Suasana', 'Musik',
  'Suara', 'Volume', 'Layar', 'Penuh', 'Reset', 'Otomatis'
];

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  const hits = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
    for (const w of suspiciousWords) {
      const regex = new RegExp(`>[^<{}]*\\b${w}\\b[^<{}]*<`, 'i');
      if (regex.test(line) && !line.includes('t(') && !line.includes('tPhase') && !line.includes('tScale') && !line.includes('tDay') && !line.includes('tTier') && !line.includes('tCourse') && !line.includes('tEnding') && !line.includes('localize') && !line.includes('locale ===')) {
        hits.push({ line: idx + 1, text: trimmed });
        break;
      }
    }
  });

  if (hits.length > 0) {
    console.log(`=== ${file} (${hits.length} hits) ===`);
    hits.forEach(h => console.log(`  L${h.line}: ${h.text}`));
    console.log('');
  }
});
