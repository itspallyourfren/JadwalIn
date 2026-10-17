const fs = require('fs');

const d = JSON.parse(fs.readFileSync('d:/JadwalIn/scripts/canva_descriptions_audit.json', 'utf-8'));

// The card description container in Canva has width around 700-720px, font size fits ~90-120 characters comfortably (approx 2 lines).
// Let's craft the most accurate, punchy, and flavorful game copywriting for each card that had mechanic changes or inaccuracies.

const copyUpdates = {
  TEK_06: {
    page: 6,
    old: "Mengizinkan tugas diselesaikan dan dikumpulkan lebih awal tanpa harus menunggu progres sempurna.",
    new: "Menuntaskan tugas secara instan jika progres sudah mencapai minimal 85% tanpa terjebak perfeksionisme.",
    reason: "Menegaskan syarat minimal 85% untuk instant finish (Finisher Eksekusi)."
  },
  TEK_09: {
    page: 9,
    old: "Memberikan suntikan pemahaman ekstra di awal atau mempercepat laju progres jika tugas sudah berjalan.",
    new: "Mengerjakan tugas tersulit di awal untuk lonjakan progres besar dan meredakan stres saat baru mulai.",
    reason: "Memperbaiki kesalahan fakta: efek frog memberi bonus PROGRES dan diskon STRES, bukan pemahaman ekstra."
  },
  TEK_11: {
    page: 11,
    old: "Memaksimalkan kualitas jeda dengan melipatgandakan pemulihan energi dan penurunan stres saat beristirahat nanti.",
    new: "Membagi +3 progres ke tugas lain dan melipatgandakan pemulihan pada aksi istirahat berikutnya.",
    reason: "Menambahkan efek pembagian progres ke tugas lain yang sebelumnya tidak tertulis."
  },
  TEK_12: {
    page: 12,
    old: "Mengunci fokus belajar tanpa istirahat selama beberapa saat demi mendongkrak efektivitas seluruh efek kartu.",
    new: "Blok fokus 2 babak: progres nugas +35% dan hemat -1⚡, namun efisiensi aksi istirahat berkurang 50%.",
    reason: "Kritis: menghilangkan kata 'tanpa istirahat' (rework anti-softlock) dan mencantumkan diskon energi serta bonus progres."
  },
  TEK_16: {
    page: 16,
    old: "Menguji ingatan mandiri untuk mendapatkan bonus pemahaman ekstra dari total materi yang sudah dikuasai.",
    new: "Menguji ingatan mandiri untuk memperoleh bonus instan +12% dari total pemahaman yang telah dikuasai.",
    reason: "Mencantumkan angka scaling baru 12% hasil buff."
  },
  TEK_17: {
    page: 17,
    old: "Mendorong lonjakan besar progres tugas secara instan dengan mengorbankan giliran aksi berikutnya.",
    new: "Sesi nugas malam mendalam (khusus Malam, Energi ≥ 4) untuk lonjakan masif +18 Progres dan +8 Pemahaman.",
    reason: "Kritis: menghapus teks 'mengorbankan giliran aksi berikutnya' karena penalti skip babak sudah dihapus."
  },
  TEK_28: {
    page: 28,
    old: "Merencanakan prioritas utama malam sebelumnya untuk menghemat pemakaian energi di babak berikutnya.",
    new: "Merencanakan prioritas malam ini untuk diskon 50% biaya energi belajar di babak Pagi esok hari.",
    reason: "Memperjelas waktu aktifnya diskon 50% energi di babak Pagi."
  },
  TEK_33: {
    page: 33,
    old: "Menyesuaikan jam belajar dengan ritme tubuh untuk mendapatkan berbagai bonus status sesuai waktu penggunaannya.",
    new: "Regen ritme biologis dengan trade-off di tiap fase: pulihkan Energi, Joy, atau Stres sesuai babak.",
    reason: "Menjelaskan identitas baru kartu sebagai kartu Regen 4-fase trade-off (bukan kartu progres overpower)."
  },
  TEK_34: {
    page: 34,
    old: "Memanfaatkan tekanan tenggat waktu yang kian mepet untuk melesatkan progres tugas secara drastis.",
    new: "Melesatkan +10 progres tugas saat mendekati deadline (≤ 1 cycle), dengan lonjakan stres terkontrol.",
    reason: "Menjelaskan batas waktu pemicu (≤ 1 cycle) dan stres yang terkontrol (maks +5)."
  },
  TEK_35: {
    page: 35,
    old: "Membangun kebiasaan rutin yang membuat kekuatan kartu ini makin bertambah kuat setiap kali dimainkan.",
    new: "Membangun kebiasaan rutin yang menambah +4 progres permanen pada run setiap kali kartu ini dimainkan.",
    reason: "Menyebutkan angka buff +4 progres permanen per play secara spesifik."
  }
};

fs.writeFileSync('d:/JadwalIn/scripts/copywriting_revisions.json', JSON.stringify(copyUpdates, null, 2));
console.log('Crafted', Object.keys(copyUpdates).length, 'targeted copywriting improvements:');
Object.entries(copyUpdates).forEach(([k, v]) => {
  console.log(`\n[Page ${v.page} - ${k}]`);
  console.log(`  OLD: "${v.old}" (${v.old.length} chars)`);
  console.log(`  NEW: "${v.new}" (${v.new.length} chars)`);
  console.log(`  REASON: ${v.reason}`);
});
