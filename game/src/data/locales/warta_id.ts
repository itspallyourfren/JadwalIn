// src/data/locales/warta_id.ts — Catatan Pembaruan Pengembang (Bahasa Indonesia)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ID: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Warta",
    "mastheadBadge": "Catatan Rilis Resmi Pengembang",
    "mastheadLine": "Pembaruan Transparan Jadwal-In! · Edisi V2.4 · Sistem Tugas V2, Tugas Opsional & Fase Penutup",
    "title": "Warta Pembaruan",
    "activeVersionPill": "VERSI 2.4 AKTIF",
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
      "label": "Update V2.4",
      "sub": "Tugas V2 & Penutup",
      "footerTip": "Selesaikan seluruh tugas wajib untuk memilih Selesaikan Semester Lebih Awal (+850/babak) atau Lanjutkan Bermain di Fase Penutup."
    },
    {
      "id": "cards",
      "pageLabel": "HAL. 02",
      "label": "Tuning & Kartu Baru",
      "sub": "2 Kartu Baru & 2 Rework",
      "footerTip": "Gunakan filter Baru, Buff, Adjust, atau Rework serta kotak Cari untuk mengecek alasan perubahan tiap kartu."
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
    "badge": "RILIS AKTIF · V2.4",
    "subtitle": "Sistem Tugas & Mata Kuliah V2, Tugas Opsional & Fase Penutup",
    "headline": "Pembaruan Besar Tugas V2: Matkul Aktif/Pasif, Tugas Opsional & Fase Penutup!",
    "summary": "Di versi 2.4, sistem tugas dirombak agar selaras dengan jadwal kuliah nyata tiap karakter: mata kuliah tanpa jadwal kuliah kini bernilai rata-rata otomatis, tugas wajib hadir via peluang progresif & beat terjamin, 3 jalur Tugas Opsional universal hadir di semestermu, dan tuntas tugas wajib lebih awal membuka pilihan bonus 850/babak atau Fase Penutup dengan 2 kartu Life Quality baru!",
    "pillarHeader": "PILAR UTAMA PEMBARUAN V2.4",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Tugas V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Matkul Aktif/Pasif & Kemunculan Terjamin",
        "desc": "Tugas wajib hanya muncul di matkul aktif, dengan jaminan beat penting agar pemain tetap aman meski tertahan soft cap."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Opsional",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3 Jalur Tugas Opsional Kampus",
        "desc": "Ambil Organisasi (+2 Joy, -2 Stres), Penelitian (+20 Pemahaman & +15 Progres ke tugas wajib), atau Perlombaan bertingkat (+0.03 s.d. +0.15 IPK)."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Fase Penutup",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Tuntas Cepat (+850/babak) atau Lanjutkan",
        "desc": "Saat seluruh tugas wajib beres: klaim 850 poin & +2 Pemahaman per sisa babak, atau lanjut ke Fase Penutup dengan biaya energi setengah."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "UI & Log",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Homecoming Break, Me Time & Laci Matkul Lipat",
        "desc": "2 kartu Life Quality baru masuk saat lanjut bermain, Laci Matkul bisa dilipat ringkas, dan seluruh pilihanmu tercatat di Action Log serta Arsip."
      }
    ],
    "changesHeader": "RINCIAN PEMBARUAN & PENYEIMBANGAN V2.4:",
    "filterAllLabel": "Semua",
    "changes": [
      {
        "title": "Integrasi Psikologi MBTI, Rapor Cermin & Afinitas Mikro",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "Briefing kini membedah sumber energi & jebakan prokrastinasi MBTI karakter, Rapor Akhir membandingkan MBTI karakter vs gaya mainmu, serta bonus mikro E/I saat istirahat dan J/P saat kumpul tugas."
      },
      {
        "title": "Sinkronisasi Matkul Aktif & Nilai Matkul Pasif",
        "categoryKey": "FEATURE",
        "categoryLabel": "Tugas V2",
        "desc": "Mata kuliah pasif kini bebas tugas wajib dan nilai akhirnya otomatis diturunkan dari rata-rata nilai seluruh matkul aktif."
      },
      {
        "title": "Kemunculan Tugas Wajib Berbasis Jendela Babak",
        "categoryKey": "FEATURE",
        "categoryLabel": "Tugas V2",
        "desc": "Tugas awal, tengah, dan Tugas Akhir mengikuti rentang babak terstruktur dengan soft cap 4 tugas aktif, pembekuan acak di Hari 14, serta jaminan beat penting."
      },
      {
        "title": "Tugas Opsional Organisasi & Penelitian",
        "categoryKey": "FEATURE",
        "categoryLabel": "Opsional",
        "desc": "Organisasi memberi Joy +2 & Stres -2 langsung. Penelitian menyalurkan +20 Pemahaman & +15 Progres ke tugas wajib aktif (atau +10 Pemahaman ke matkul terendah jika tugas wajib kosong)."
      },
      {
        "title": "Perlombaan 5 Tingkat Penambah IPK",
        "categoryKey": "FEATURE",
        "categoryLabel": "Opsional",
        "desc": "Raih gelar Universitas (+0.03) hingga Internasional (+0.15 IPK); gagal atau dibatalkan memberi beban Stres +1 selama 8 babak."
      },
      {
        "title": "Keputusan Jalur Akhir: Selesai Cepat (+850/Babak)",
        "categoryKey": "UX",
        "categoryLabel": "Fase Penutup",
        "desc": "Setelah semua tugas wajib tuntas, pilih langsung menyelesaikan semester dengan bonus 850 poin & +2 Pemahaman acak per sisa babak."
      },
      {
        "title": "Fase Penutup Lanjutan & Lanjut Mempelajari Matkul",
        "categoryKey": "UX",
        "categoryLabel": "Fase Penutup",
        "desc": "Memilih Lanjutkan Bermain membuka tugas pendalaman matkul bebas tenggat, biaya Energi kartu 50%, Pemahaman x0.7, dan bebas kejadian istirahat negatif."
      },
      {
        "title": "2 Kartu Baru Life Quality Fase Penutup",
        "categoryKey": "FEATURE",
        "categoryLabel": "Kartu Baru",
        "desc": "Homecoming Break (skip 2 hari bebas penalti bolos & pulih besar) dan Me Time (+4 Energi, +4 Joy, -4 Stres, +1 Cari Ide Lain) hadir dengan ilustrasi baru khusus saat lanjut."
      },
      {
        "title": "Laci Matkul Lipat, Meja 3-Slot Tetap & Log Pilihan",
        "categoryKey": "FIX",
        "categoryLabel": "UI & Log",
        "desc": "Daftar Matkul kini berupa laci lipat dengan proyeksi nilai paruh semester, Papan Meja tetap 3 slot, dan seluruh pilihan opsional, lomba, serta jalur akhir tercatat di History."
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
    "searchPlaceholder": "Cari nama kartu (mis. Pomodoro, SKS)...",
    "emptyTemplate": "Tidak ditemukan catatan kartu untuk \"{query}\".",
    "paramPrefix": "Aspek:",
    "notes": [
      {
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Bebas · Paripurna (Fase Penutup)",
        "after": "+8⚡ · +5 Joy · -6 Stres · Skip 2 Siklus Penuh",
        "reason": "Kartu Life Quality eksklusif saat memilih Lanjutkan Bermain di Fase Penutup: pulang kampung melewati 2 hari penuh tanpa penalti bolos, menyegarkan fisik & mental total, menghapus kondisi negatif sementara, dan langsung hangus sekali pakai."
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "Regulasi Diri & Psikologi · Bebas · Paripurna (Fase Penutup)",
        "after": "+4⚡ · +4 Joy · -4 Stres · +1 Cari Ide Lain",
        "reason": "Kartu Life Quality eksklusif saat memilih Lanjutkan Bermain di Fase Penutup: waktu santai tanpa skip hari untuk memulihkan vitalitas, menghapus 1 beban pikiran sementara, dan langsung hangus sekali pakai."
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "Stat & Efek Penuntasan",
        "before": "+14 Progres (-4 Energi) · Penuntasan instan tugas biasa ≥ 85%",
        "after": "+25 Progres (-5 Energi) · Turun ke +1 jika tugas ≥ 85% atau Tugas Akhir · 1x/Chapter (tidak hangus)",
        "reason": "Diubah dari kartu finisher menjadi pendorong inti sebelum ambang 85%, sehingga pemain lebih terdorong mengumpulkan tugas yang sudah layak."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Target, Stat & Kemunculan",
        "before": "+39 Progres (-6 Joy, +6 Stres) · Jaminan Hari 16",
        "after": "Tugas Biasa +100 / Tugas Akhir (<85%) +40 (-8 Joy, +7 Stres) · Draft Umum (1x Pakai)",
        "reason": "Kini tersedia di draft umum sebagai kartu darurat hangus 1x pakai untuk menuntaskan tugas biasa seketika atau mendorong Tugas Akhir menuju ambang 85%."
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
