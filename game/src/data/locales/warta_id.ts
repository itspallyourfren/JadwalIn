// src/data/locales/warta_id.ts — Catatan Pembaruan Pengembang (Bahasa Indonesia)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ID: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Warta",
    "mastheadBadge": "Catatan Rilis Resmi Pengembang",
    "mastheadLine": "Pembaruan Transparan Jadwal-In! · Edisi V2.6 · Karakter Baru Karsa, 7 Topeng Dosa & Finale Performance",
    "title": "Warta Pembaruan",
    "activeVersionPill": "VERSI 2.6 AKTIF",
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
      "label": "Update V2.6",
      "sub": "Karsa & 7 Topeng Dosa",
      "footerTip": "Mainkan Karsa dengan 7 Topeng Dosa dan kumpulkan FP Counter hingga 49 untuk membuka babak Finale Performance di luar waktu normal!"
    },
    {
      "id": "cards",
      "pageLabel": "HAL. 02",
      "label": "Info Kartu V2.6",
      "sub": "7 Topeng Baru + 23 Catatan",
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
    "badge": "RILIS AKTIF · V2.6",
    "subtitle": "Karakter Baru Karsa (S1 Seni Teater), 7 Topeng Dosa & Babak Khusus Finale Performance",
    "headline": "Update Besar V2.6: Sambut Karsa, 7 Topeng Dosa, Bingkai Kartu Kustom & Finale Performance!",
    "summary": "Versi 2.6 menghadirkan karakter Expert terbaru, Karsa dari S1 Seni Teater FIB! Jelajahi dinamika Id, Superego, dan Ego lewat 7 Topeng Dosa yang merombak aturan kartu di tangan—lalu puncaki panggung dengan Finale Performance di luar waktu normal tanpa efek negatif sedikit pun.",
    "pillarHeader": "PILAR UTAMA PEMBARUAN V2.6",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Karakter Baru",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Karakter Expert Karsa (Seven Deadly Sins)",
        "desc": "Aktor Seni Teater dengan 6 mata kuliah (23 SKS), 20 tugas khusus, dan naskah panggung 7 Topeng Dosa yang mengubah aturan main."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Finale",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Psikodinamika Freud & Finale Performance",
        "desc": "FP Counter (Id + Superego + Ego = 49) membuka 7 aksi panggung di luar waktu normal tanpa efek negatif dan ledakan Bar Performa."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Kartu & UI",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Bingkai 7 Topeng Kustom & HUD Mobile",
        "desc": "Tiap kartu bertopeng mengenakan bingkai topeng unik sembari menjaga ilustrasi aslinya, dilengkapi ikon Status Bar kiri atas dan dukungan layar HP."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Balance V2.5",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Fondasi Penyeimbangan V2.5 Tetap Aktif",
        "desc": "17 kartu V2.5, pengali progres tanpa cap, 8 Dilema Kampus baru, 10 reaksi kimia Pia setara, dan lencana kunci kartu tetap terjaga."
      }
    ],
    "changesHeader": "RINCIAN PEMBARUAN V2.6 & CATATAN V2.5:",
    "filterAllLabel": "Semua",
    "changes": [
      {
        "title": "Karakter Baru Karsa (S1 Seni Teater · Seven Deadly Sins)",
        "categoryKey": "FEATURE",
        "categoryLabel": "Karakter Baru",
        "desc": "Kartu belajar di tangan berpeluang 21% (35% saat kondisi pemicunya aktif) memakai salah satu dari 7 Topeng Dosa (+1 Id), kartu polos menambah +1 Superego, dan Istirahat atau Kuliah menambah +1 Ego. Topeng aktif bertahan hingga diganti oleh topeng baru."
      },
      {
        "title": "Babak Khusus Finale Performance & Bar Performa",
        "categoryKey": "FEATURE",
        "categoryLabel": "Mekanik Utama",
        "desc": "Saat FP Counter mencapai 49, pergantian siklus memicu 7 aksi Finale Performance di luar waktu normal. Pilih 1 Topeng bebas efek negatif sama sekali dan kumpulkan seluruh Progres serta Pemahaman ke Bar Performa untuk diledakkan acak ke semua tugas wajib!"
      },
      {
        "title": "Bingkai 7 Topeng Dosa, Naskah Panggung & Optimasi Mobile",
        "categoryKey": "UX",
        "categoryLabel": "UI & Kartu",
        "desc": "Saat bermain, kartu bertopeng tampil dalam bingkai topeng khas Karsa sambil tetap mempertahankan ilustrasi teknik belajarnya; di Galeri Kartu, 7 kartu Mask tampil utuh bersama simbol topeng binatangnya. Ikon topeng & FP Counter di Status Bar kiri atas dan jarak 5 kartu Greed sudah dioptimalkan untuk layar desktop maupun mobile."
      },
      {
        "title": "Karakter Baru Senja (Film & Televisi · Memoire)",
        "categoryKey": "FEATURE",
        "categoryLabel": "Karakter Baru",
        "desc": "Mainkan Senja dengan Kamera Analog (5 Roll Film, Album 3 slot, tombol POTRET & NOSTALGIA bercahaya saat kondisi krisis—Stres 10 dua babak, Joy 0 dua babak, atau Stres 10 & Joy 0 bersamaan—untuk melompat ke masa lalu sambil memicu Ruminasi 4 babak), kebal seluruh penalti Stres Tinggi, Resiliensi (+1% Progres / +0.5% Pemahaman per babak, maks +80%), Iceberg (+2 Flat per Exhaust), Aturan 85% terkunci, 5 kartu terlarang, dan 5 kartu Pikiran Negatif."
      },
      {
        "title": "Karakter Baru Seruni (Seni Musik · Magical Melody)",
        "categoryKey": "FEATURE",
        "categoryLabel": "Karakter Baru",
        "desc": "Hadiri panggung musik Seruni dengan pasif permanen Sarasvati (+1/not & +3/ledakan = 10 stack/siklus sesuai Stres), 7 Slot Partitur Do-Si bebas not kosong (~60% peluang not), +1 Energi & +1 Joy tiap nada unik baru, aktivasi langsung 7→1 di not ke-7 (efek not ditingkatkan), Tangga Nada Sempurna, improvisasi Si, Cadangan Joy, serta dua Tugas Akhir berantai (100 & 250 Pemahaman)."
      },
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
        "name": "Mask of Wrath",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Stres = 10)",
        "after": "Buff: Progres tugas 2x lipat (+100%) · Beban: Kenaikan Stres 2x lipat & biaya Energi kartu +2 (hilang saat Finale)",
        "reason": "Menghadirkan dorongan ledakan berisiko tinggi ketika Karsa memaksa terobosan di tengah tekanan puncak."
      },
      {
        "name": "Mask of Pride",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Setelah Kumpul Tugas)",
        "after": "Buff: Tepat 1 tugas di meja -> +20 Progres, +20 Pemahaman & 15% percikan ke laci · Beban: Dilarang Cari Ide Lain, Istirahat selalu negatif, >1 tugas +3 Stres",
        "reason": "Menghargai disiplin sorotan tunggal pada satu prioritas dan menghukum pemecahan fokus di atas meja."
      },
      {
        "name": "Mask of Greed",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Joy >= 8)",
        "after": "Buff: Ukuran tangan melebar jadi 5 kartu & Pemahaman 2x lipat · Beban: Dilarang Istirahat, dilarang Cari Ide Lain, & Energi terkunci tetap di 4",
        "reason": "Memberi pilihan kartu melimpah dan lonjakan penguasaan konsep saat Karsa mengorbankan ruang pemulihan."
      },
      {
        "name": "Mask of Sloth",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Energi <= 3)",
        "after": "Buff: Biaya Energi kartu jadi 0 & pemulihan Energi/Joy saat Istirahat 2x lipat · Beban: Perolehan Progres terpotong -60%",
        "reason": "Menjadi katup penyelamat saat stamina menipis agar Karsa bisa memulihkan diri tanpa biaya bermain kartu."
      },
      {
        "name": "Mask of Gluttony",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Setelah Cari Ide Lain)",
        "after": "Buff: Memainkan 1 kartu mengeksekusi hingga 3 kartu sekaligus (2 pendamping kembali ke dek) · Beban: Biaya Energi, Stres tertinggi & Joy terburuk di tangan ikut berlaku",
        "reason": "Memungkinkan kombo tiga adegan dalam satu langkah sembari menagih beban gabungan puncak di tangan."
      },
      {
        "name": "Mask of Envy",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Ada Tugas 0%)",
        "after": "Buff: Progres 2x (0-25%) & +50% (26-50%) · Beban: Progres turun menjadi 0.5x (51-75%) dan berhenti di 0 di atas 75%",
        "reason": "Mendorong akselerasi tajam pada awal tugas baru dan menantang pemain mengganti topeng sebelum menyentuh garis akhir."
      },
      {
        "name": "Mask of Lust",
        "type": "NEW",
        "param": "Topeng Eksklusif Karsa (Pemicu: Semua Tugas di Meja)",
        "after": "Buff: +25% Progres & +25% Pemahaman (+1 Joy/kartu) per 1 poin Joy · Beban: Seluruh sisa Energi langsung terkuras menjadi 0 setelah bermain kartu",
        "reason": "Mengonversi suasana hati positif menjadi lompatan performa raksasa dengan taruhan kehabisan stamina total."
      },
      {
        "name": "Memorabilia",
        "type": "REWORK",
        "param": "Kartu Pikiran Negatif Eksklusif Senja (Normal & Ruminasi)",
        "after": "Normal (20%): -3 Joy & kunci tangan 2 babak · Ruminasi (100%): Tag Memori permanen (semua kartu 3x efek; jika Stres > Biaya Energi, menjadi Kutukan 3x + langsung Exhaust saat dimainkan)",
        "reason": "Menjadikan Memori Negatif terasa seperti kutukan berenergi tinggi: hasil tetap dilipatgandakan 3x tetapi kartu hangus permanen setelah dipakai."
      },
      {
        "name": "Claustrophobia",
        "type": "NEW",
        "param": "Kartu Pikiran Negatif Eksklusif Senja (Normal & Ruminasi)",
        "after": "Normal (20%): Babak depan hanya 1 kartu teknik bersih · Ruminasi (100%): Claustrum langsung Exhaust seluruh kartu teknik & Kesesatan Logika di tangan",
        "reason": "Mensimulasikan penyempitan fokus ruang gerak sekaligus berlaku adil pada kartu Kesesatan Logika di tangan."
      },
      {
        "name": "Learned Helplessness",
        "type": "NEW",
        "param": "Kartu Pikiran Negatif Eksklusif Senja (Normal & Ruminasi)",
        "after": "Normal (20%): Energi terkunci 3 selama 2 babak · Ruminasi (100%): Babak depan Energi 10 + 1 kartu wajib (Fight-Back -> Energi 0)",
        "reason": "Menguji ketahanan pemain antara menyerah pada dorongan pasif atau nekat melawan meski konsekuensinya berat."
      },
      {
        "name": "Avoidant",
        "type": "ADJUST",
        "param": "Kartu Pikiran Negatif Eksklusif Senja (Normal & Ruminasi)",
        "after": "Normal (20%): Babak depan 0 kartu teknik · Ruminasi (100%): Melepas tugas di meja ke laci, +2 Stres, & -20 Progres hingga 2 tugas biasa (tidak menyentuh Tugas Akhir)",
        "reason": "Mempertegas dampak kemunduran progres tugas harian saat menghindar sekaligus melindungi progres Tugas Akhir agar tetap adil."
      },
      {
        "name": "Titled",
        "type": "NEW",
        "param": "Kartu Pikiran Negatif Eksklusif Senja (Normal & Ruminasi)",
        "after": "Normal (20%): Matikan efek khusus kartu 2 babak · Ruminasi (100%): Memberi 1 dari 5 Gelar Permanen (Anak Nakal/Jelek/Kotor/Tidak Berguna/Bodoh)",
        "reason": "Merefleksikan beban stigma masa lalu yang membekas sebagai penalti permanen ketika Senja tenggelam dalam ruminasi."
      },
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
