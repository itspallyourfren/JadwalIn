// src/data/locales/warta_id.ts — Catatan Pembaruan Pengembang (Bahasa Indonesia)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ID: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Warta",
    "mastheadBadge": "Catatan Rilis Resmi Pengembang",
    "mastheadLine": "Pembaruan Transparan Jadwal-In! · Edisi V2.5 · Penyeimbangan Total, 8 Event Baru & Lencana Kunci Kartu",
    "title": "Warta Pembaruan",
    "activeVersionPill": "VERSI 2.5 AKTIF",
    "prevPageTitle": "Halaman Sebelumnya",
    "nextPageTitle": "Halaman Berikutnya",
    "closeTitle": "Tutup Warta",
    "footerBadge": "CATATAN DEV",
    "closeButton": "Tutup Catatan"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "HAL. 01",
      "label": "Update V2.5",
      "sub": "Balance & 8 Event",
      "footerTip": "Pengali progres tetap bebas tanpa batas! Pantau lencana hitung mundur kartu di bar atas dan jelajahi 8 Dilema Kampus baru."
    },
    {
      "id": "cards",
      "pageLabel": "HAL. 02",
      "label": "Info Kartu V2.5",
      "sub": "17 Penyesuaian Kartu",
      "footerTip": "Gunakan filter Buff, Penyesuaian, atau Rework serta kotak Cari untuk mengecek alasan perubahan tiap kartu."
    },
    {
      "id": "app",
      "pageLabel": "HAL. 03",
      "label": "App Jadwal-In",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Kunjungi app.jadwalin.xyz untuk pengelola tugas & jadwal kuliah nyata — gratis dan tanpa iklan."
    }
  ],
  "latest": {
    "badge": "RILIS AKTIF · V2.5",
    "subtitle": "Penyeimbangan Menyeluruh, 8 Dilema Kampus Baru & Lencana Kunci Kartu",
    "headline": "Update Besar V2.5: Penyeimbangan 17 Kartu, 10 Reaksi Kimia Setara & 8 Event Baru!",
    "summary": "Versi 2.5 menyempurnakan keseimbangan permainan secara menyeluruh tanpa membatasi serunya menumpuk pengali combo: 17 kartu ditata ulang, lencana hitung mundur kunci kartu hadir di bar atas, 10 reaksi kimia Pia disetarakan lewat 10.000 simulasi, rentang nilai & bonus pemahaman >100 diperhalus, plus 8 Dilema Kampus baru siap mewarnai semestermu!",
    "pillarHeader": "PILAR UTAMA PEMBARUAN V2.5",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Kartu",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "17 Kartu Disesuaikan & Pengali Bebas Batas",
        "desc": "Rule of 85, Ivy Lee, Biological Prime Time, Seinfeld, Feynman, Leitner hingga Side Hustle diseimbangkan ulang sementara pengali combo tetap bebas tanpa cap."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Bar Atas",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Lencana Hitung Mundur Kunci Kartu",
        "desc": "Setiap kartu yang sedang jeda per Chapter, jeda hari, tertunda, atau terpakai permanen tampil sebagai chip mandiri berisi sisa harinya dan otomatis hilang saat aktif kembali."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Karakter",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Karakter Reguler & 10 Reaksi Kimia Setara",
        "desc": "Buff khusus Celyn, Sheva 3 babak The Zone, Raden peluang Nongkrong 2x, plus 10 reaksi lab Pia yang kini seimbang setara pada seluruh kombinasi."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Event & Kondisi",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "8 Dilema Kampus Baru, Kondisi & Rest",
        "desc": "Hadir 8 event baru dengan perpanjangan tenggat, kuis bersyarat pemahaman >= 50%, dan peluang 50/50, beserta penyegaran The Zone, Calm Noon, dan Beban Mental."
      }
    ],
    "changesHeader": "RINCIAN PEMBARUAN & PENYEIMBANGAN V2.5:",
    "filterAllLabel": "Semua",
    "changes": [
      {
        "title": "Lencana Hitung Mundur Kunci Kartu di Bar Atas",
        "categoryKey": "UX",
        "categoryLabel": "UI Bar Atas",
        "desc": "Menampilkan 1 chip per kartu terkunci (jeda Chapter, jeda siklus, Spaced Echo tertunda, atau permanen) lengkap dengan sisa hari dan lenyap otomatis saat terbuka."
      },
      {
        "title": "Penyeimbangan 17 Kartu & Pengali Bebas Batas",
        "categoryKey": "FEATURE",
        "categoryLabel": "Kartu",
        "desc": "Pengali progres tetap bebas digabung tanpa batas atas. Stat dan aturan Rule of 85, Ivy Lee, Prime Time, All-Nighter, Ulysses, SQ3R, Feynman, Seinfeld, Leitner, dan Side Hustle dirapikan."
      },
      {
        "title": "Perbaikan Jeda Babak Spaced Echo & Pencairan",
        "categoryKey": "FIX",
        "categoryLabel": "Perbaikan",
        "desc": "Memperbaiki jadwal kemunculan kartu tertunda agar tetap kembali tepat waktu setelah 2 hari meski babak Pagi sempat terlewati."
      },
      {
        "title": "Buff Celyn, Sheva, Raden & Penyesuaian Karakter",
        "categoryKey": "FEATURE",
        "categoryLabel": "Karakter",
        "desc": "Celyn mendapat +10% Pemahaman dari kartu >= 10 Progres dan +0.05 IPK dari Skripsi tuntas; Sheva mendapat The Zone 3 babak; Raden 2x peluang Nongkrong; Fabian, Nirmala, Divan disesuaikan."
      },
      {
        "title": "10 Reaksi Kimia Laboratorium Pia Kini Setara",
        "categoryKey": "FEATURE",
        "categoryLabel": "Reaksi Lab",
        "desc": "Diverifikasi lewat simulasi 10.000 run: seluruh kombinasi (termasuk Fischer, Alkaline Buffer, Grignard, Ziegler-Natta, Hydroxide Pagi, dan Le Chatelier pulih otomatis) kini setara di tingkat A."
      },
      {
        "title": "Pemecahan Rentang Nilai & Bonus Skor Pemahaman >100",
        "categoryKey": "UX",
        "categoryLabel": "Sistem Nilai",
        "desc": "Rentang nilai 26-90 dipecah menjadi 6 tingkat lebih halus, dan setiap +10 Pemahaman di atas 100 memberi +50 poin Skor Akhir."
      },
      {
        "title": "Pembaruan The Zone, Calm Noon, Task Freeze & Beban Mental",
        "categoryKey": "FEATURE",
        "categoryLabel": "Kondisi",
        "desc": "The Zone kini aktif di Joy >= 7 & Stres <= 4 (+5 Progres); Calm Noon memberi -3 Stres & +4 Progres Malam dengan jeda 1 hari; Task Freeze 75% (min +2); Beban Mental > 6 memangkas -10%/poin (maks -40%, Nindya kebal)."
      },
      {
        "title": "Penyeimbangan Variasi Istirahat Sejenak",
        "categoryKey": "UX",
        "categoryLabel": "Istirahat",
        "desc": "Power Nap Siang (+3 Energi), Tidur Nyenyak Malam (+1 Joy), Doomscrolling (peluang 40% +1 Joy, Sedang), dan Food Coma (-10% Progres, Sedang)."
      },
      {
        "title": "8 Dilema Kampus Baru Interaktif",
        "categoryKey": "FEATURE",
        "categoryLabel": "Event Baru",
        "desc": "Teman Sakit Minta Catatan, Wifi Mati Total, Pengumuman Beasiswa (-1 Stres harian), Rapat Kacau (+1 Pemahaman/aksi), Kuis Kejutan (>=50% bonus), Perpanjangan Tenggat (+4 Babak), Webinar Karier, dan Ganti Pembimbing (50/50)."
      },
      {
        "title": "Perbaikan Nilai Keputusan 3 Event Lama",
        "categoryKey": "FIX",
        "categoryLabel": "Event",
        "desc": "Menyesuaikan opsi B pada event War Perpus, Alarm Lambung, dan Magang MSIB agar tidak ada pilihan yang selalu gratis atau terlalu berat sebelah."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filter:",
    "filterLabels": {
      "ALL": "Semua",
      "NEW": "Baru",
      "BUFF": "Buff Penguatan",
      "ADJUST": "Penyesuaian",
      "REWORK": "Rework"
    },
    "typeBadges": {
      "NEW": "KARTU BARU",
      "BUFF": "BUFF",
      "ADJUST": "PENYESUAIAN",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Cari nama kartu (mis. Rule of 85, Ivy Lee)...",
    "emptyTemplate": "Tidak ditemukan catatan kartu untuk \"{query}\".",
    "paramPrefix": "Aspek:",
    "notes": [
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "Biaya, Diskon Pagi & Target",
        "before": "E 0 · +2 Joy · -2 Stres · esok -50% E · +10P semua tugas",
        "after": "E -2 · +1 Joy · -1 Stres · esok -1 E · +6P ke 1 tugas pilihan",
        "reason": "Mencegah loop biaya 0 beruntun sekaligus memfokuskan bonus ke tugas prioritas pemain."
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "Frekuensi Pakai & Skala 4 Babak",
        "before": "Biaya 0⚡ tanpa batas pakai sepanjang semester",
        "after": "1x per Chapter · Peluang Sangat Rendah · Skala seimbang Pagi/Siang/Sore/Malam",
        "reason": "Membatasi kartu serba-nol agar tidak selalu dipetik terus-terusan, sambil menjaga ciri khas ritme sirkadian."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "Target Tugas Biasa & Skripsi",
        "before": "Tugas Biasa +100 Progres · Tugas Akhir (<85%) +40",
        "after": "Tugas Biasa +70 Progres · Tugas Akhir (<85%) +30 (tetap 1x/semester)",
        "reason": "Menjaga batas darurat sekali pakai tetap kuat tanpa menyapu habis seluruh progres secara instan."
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "Pengali Progres Malam",
        "before": "Semua progres babak Malam x2.5 (+150%)",
        "after": "Semua progres babak Malam x2.0 (+100%) — tetap bebas berstack tanpa cap",
        "reason": "Pengali tetap bebas digabung setinggi mungkin, hanya menurunkan dasar malam agar lebih selaras dengan kartu lain."
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "Nama Kartu & Stat Dasar",
        "before": "Bernama The 85% Rule · +25 Progres · +3 Stres",
        "after": "Ganti nama menjadi Rule of 85 · +22 Progres · +4 Stres · 1x/Chapter",
        "reason": "Mengurangi kebingungan dengan istilah aturan 85% saat kumpul Tugas Akhir dan menyeimbangkan efisiensi progresnya."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Peluang Muncul & Progres",
        "before": "Sedang · +18 Progres dasar",
        "after": "Rendah · +15 Progres dasar (+8 Pemahaman tetap)",
        "reason": "Menyesuaikan rasio kekuatan terhadap kelangkaannya di sesi belajar malam."
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "Hasil & Peluang Ngobrol",
        "before": "+7 Pemahaman · +12 Progres · Ngobrol 20%/35%",
        "after": "+6 Pemahaman · +10 Progres · Ngobrol 25%/40%",
        "reason": "Menyeimbangkan output ganda lintas matkul agar tidak mendominasi kartu belajar mandiri."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "Biaya Energi & Stres",
        "before": "Energi -4 · Stres 0 · Pemahaman x2",
        "after": "Energi -5 · Stres +1 · Pemahaman x2",
        "reason": "Menambah ongkos sepadan untuk efek penggandaan pemahaman dua kali lipat."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "Biaya, Joy & Bonus Rantai",
        "before": "Energi -3 · Joy -2 · Stres +2",
        "after": "Energi -2 · Joy 0 · Stres +1 · Main >= 2x beruntun memberi +2 Progres ekstra",
        "reason": "Menghilangkan penalti Joy agar strategi konsistensi harian nyaman dimainkan terus."
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "Efisiensi Energi & Bonus Tenang",
        "before": "Energi -6",
        "after": "Energi -5 · Bonus instan +2 Pemahaman jika Stres <= 3",
        "reason": "Membuat metode Feynman lebih terjangkau sekaligus memberi hadiah saat pikiran tenang."
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "Progres & Stres Awal",
        "before": "+10 Progres dasar · +4 Stres",
        "after": "+12 Progres dasar · +3 Stres",
        "reason": "Meningkatkan daya tarik kartu pembuka untuk memecah kebuntuan saat pemahaman masih rendah."
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "Beban Suasana Hati",
        "before": "Joy -2 saat memecah tugas menjadi 3 sub-tugas",
        "after": "Joy -1 saat memecah tugas",
        "reason": "Mengurangi penalti Joy agar strategi memecah tugas besar terasa lebih ringan bagi pemain baru."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Kenaikan Pemahaman Kotak 1-3",
        "before": "+8 Pemahaman dasar (Kotak 1/2/3: +8/+13/+18)",
        "after": "+9 Pemahaman dasar (Kotak 1/2/3: +11/+16/+21)",
        "reason": "Memperkuat nilai pengulangan berjarak di awal hingga kotak ketiga."
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "Redaman Stres",
        "before": "Stres +4",
        "after": "Stres +3",
        "reason": "Meringankan tekanan mental dari latihan mengingat cepat agar seimbang dengan rasio cipratan tugas."
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "Biaya Suasana Hati",
        "before": "Joy -4",
        "after": "Joy -3",
        "reason": "Mengurangi pengorbanan Joy agar kartu manajemen risiko Stres 9 ini lebih layak dipilih."
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "Hasil Acak & Batas Pemakaian",
        "before": "Semua roll positif + peluang kecil Joki nilai A-",
        "after": "Bisa roll ringan -1 Joy · Efek Joki A- dihapus · 1x per Chapter",
        "reason": "Menghapus ketimpangan peluang Joki instan dan membatasi pemakaian ke 1x per Chapter seperti kartu eksklusif lain."
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "Perbaikan Jeda Babak Tertunda",
        "before": "Terkadang gagal kembali jika babak Pagi terlewati",
        "after": "Dijamin kembali masuk tangan tepat setelah 2 hari penuh meski Pagi terlewati",
        "reason": "Memperbaiki jadwal kemunculan kartu tertunda agar selalu akurat dan tampil di lencana kunci kartu."
      },
      {
        "name": "The 10-Minute Rule, Eat That Frog!, Interleaving, Leitner, Prime Time, Adapt, Revival & The Devil Himself",
        "type": "ADJUST",
        "param": "Narasi Kartu Fisik (1 Kalimat)",
        "before": "Sebagian kartu memuat 2 kalimat di bodi kartu fisik",
        "after": "Dirapikan menjadi 1 kalimat ringkas bebas rumus pada kartu fisik",
        "reason": "Menjaga keterbacaan instan di kartu fisik sementara detail angka tetap berada di panel inspektor."
      }
    ]
  },
  "app": {
    "leftBadge": "UTILITAS DUNIA NYATA",
    "leftTag": "GRATIS · TANPA IKLAN · DATA LOKAL",
    "leftHeadline": "Bawa Strategi Anti-Prokrastinasi ke Dunia Nyata dengan Aplikasi Jadwal-In!",
    "leftSummary": "Selain game simulasi ini, kami juga menyediakan aplikasi web pendamping yang bebas iklan dan menyimpan data langsung di perangkatmu untuk membantu mengatur jadwal kuliah dan tenggat tugas sehari-hari.",
    "features": [
      {
        "title": "01 · KALENDER SKS & JADWAL KULIAH",
        "badge": "TERSTRUKTUR",
        "desc": "Catat jam mata kuliah, ruang kelas, dan target tenggat tugas dalam satu tampilan harian yang ringkas."
      },
      {
        "title": "02 · PECAH TUGAS BESAR ANTI-PANIK",
        "badge": "ANTI-BUNTU",
        "desc": "Pecah skripsi atau proyek besar menjadi langkah-langkah kecil seperti Task Chunking agar tidak kewalahan."
      },
      {
        "title": "03 · FOKUS PENUH & RINGAN",
        "badge": "PRIVASI LOKAL",
        "desc": "Berjalan cepat di peramban ponsel atau laptop tanpa pelacak, tanpa iklan, dan terbuka terhadap masukan pemain."
      }
    ],
    "rightBadge": "APLIKASI PENDAMPING RESMI",
    "rightHeadline": "Jadwal-In Web App",
    "rightSubheadline": "Alat Bantu Manajemen Waktu Mahasiswa",
    "rightQuote": "“Kelola waktu kuliah dan cicil tugas beratmu lebih awal di dunia nyata dengan prinsip belajar yang sama.”",
    "rightTipLabel": "TRANSPARANSI & AKSES",
    "rightTipText": "100% Gratis · Tanpa Iklan · Dapat langsung digunakan lewat browser tanpa instalasi rumit.",
    "rightCta": "BUKA APLIKASI JADWAL-IN",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
