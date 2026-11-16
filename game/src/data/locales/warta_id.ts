// src/data/locales/warta_id.ts — Catatan Pembaruan Pengembang (Bahasa Indonesia)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ID: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Warta",
    "mastheadBadge": "Catatan Rilis Resmi Pengembang",
    "mastheadLine": "Pembaruan Transparan Jadwal-In! · Edisi V2.3 · Ekspansi 6 Bahasa & Lokalisasi Penuh",
    "title": "Warta Pembaruan",
    "activeVersionPill": "VERSI 2.3 AKTIF",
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
      "label": "Update V2.3",
      "sub": "6 Bahasa & Lokalisasi",
      "footerTip": "Buka Pengaturan di Menu Utama atau Menu Jeda untuk mengganti bahasa permainan kapan saja."
    },
    {
      "id": "cards",
      "pageLabel": "HAL. 02",
      "label": "Tuning & Kartu Baru",
      "sub": "25 Kartu Baru & 32 Balance",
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
    "badge": "RILIS AKTIF · V2.3",
    "subtitle": "Lokalisasi 6 Bahasa & Poles Sistem",
    "headline": "Jadwal-In! Hadir Penuh dalam 6 Bahasa & Perbaikan Menyeluruh!",
    "summary": "Di versi 2.3, seluruh permainan resmi mendukung 6 bahasa (Indonesia, English, Street English, Mandarin, Jepang, dan Spanyol MX) — mencakup kartu, sains nyata, 158 Piagam Capaian, log aksi, efek istirahat, notifikasi melayang, serta perbaikan tutorial interaktif.",
    "pillarHeader": "PILAR UTAMA PEMBARUAN V2.3",
    "highlights": [
      {
        "categoryKey": "L10N",
        "badgeLabel": "6 Bahasa",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Lokalisasi Penuh 6 Locale",
        "desc": "Seluruh UI, cerita Visual Novel, 158 Capaian, dan Warta diterjemahkan sesuai persona kampus masing-masing bahasa."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Kartu & Sains",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Kartu Fisik & Referensi Ilmiah",
        "desc": "Nama kartu tetap Inggris kanonik, deskripsi kartu fisik ringkas 1 kalimat, dan sains nyata terlokalisasi lengkap."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Log & Badge",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Log Aksi, Efek Istirahat & Alert",
        "desc": "Efek istirahat, penalti Kesesatan Logika, dan notifikasi melayang kini otomatis menyesuaikan bahasa aktif."
      },
      {
        "categoryKey": "FIX",
        "badgeLabel": "Perbaikan",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Tutorial Interaktif & Menu Utama",
        "desc": "Memperbaiki langkah kumpul tugas setelah Pomodoro di tutorial dan merapikan menu utama dengan pengaturan bahasa terpusat."
      }
    ],
    "changesHeader": "RINCIAN PEMBARUAN & PERBAIKAN V2.3:",
    "filterAllLabel": "Semua",
    "changes": [
      {
        "title": "Dukungan 6 Bahasa Aktif",
        "categoryKey": "L10N",
        "categoryLabel": "6 Bahasa",
        "desc": "Tersedia dalam Bahasa Indonesia, English Formal, Street English, Mandarin, Jepang, dan Español (México) tanpa merusak save-state."
      },
      {
        "title": "Katalog Sains Dunia Nyata",
        "categoryKey": "FEATURE",
        "categoryLabel": "Kartu & Sains",
        "desc": "Penjelasan ilmiah dan mekanisme kognitif seluruh teknik belajar di Galeri kini mengikuti bahasa yang dipilih."
      },
      {
        "title": "Nama Kartu Kanonik & Bebas Kode",
        "categoryKey": "FEATURE",
        "categoryLabel": "Kartu & Sains",
        "desc": "Menghapus label kode internal dan terjemahan kurung ganda pada kartu teknik maupun Logical Fallacy agar lebih bersih."
      },
      {
        "title": "Terjemahan Efek Istirahat & Log",
        "categoryKey": "UX",
        "categoryLabel": "Log & Badge",
        "desc": "Seluruh 19+ efek khusus istirahat di modal hasil rehat dan riwayat Bitácora/Log Aksi kini terlokalisasi penuh."
      },
      {
        "title": "Float Badge Fallacy Multi-Bahasa",
        "categoryKey": "UX",
        "categoryLabel": "Log & Badge",
        "desc": "Peringatan penalti Straw Man, Survivorship Bias, Ad Hominem, Appeal to Authority, dan False Dilemma tampil dalam bahasa aktif."
      },
      {
        "title": "Pengaturan Bahasa Terpusat",
        "categoryKey": "UX",
        "categoryLabel": "Log & Badge",
        "desc": "Tombol ganti bahasa dipusatkan di menu Pengaturan agar tampilan kiri atas Menu Utama lebih lega dan fokus pada Warta."
      },
      {
        "title": "Perbaikan Alur Tutorial Pomodoro",
        "categoryKey": "FIX",
        "categoryLabel": "Perbaikan",
        "desc": "Memulihkan target tombol kumpul tugas setelah memainkan Pomodoro agar langkah tutorial lanjut mulus dan tanpa banner ganda."
      },
      {
        "title": "Warta 3 Halaman Terstruktur",
        "categoryKey": "FIX",
        "categoryLabel": "Perbaikan",
        "desc": "Warta kini diringkas menjadi 3 halaman fokus: Update Terbaru, Card Tuning & Kartu Baru, serta App Task Manager Jadwal-In."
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
        "name": "Sleep Consolidation",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Malam · Paripurna",
        "after": "+3⚡ · +1 Joy · -3 Stres",
        "reason": "Mengunci Beban Mental di meja jadi 1 seharian besok, menghapus Sleep Debt, dan memberi suntikan Pemahaman pagi sesuai sesi belajar hari ini (1x per Bab)."
      },
      {
        "name": "Power Nap (NSDR)",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Siang · Langka",
        "after": "+4⚡ · -2 Stres · +2 Pemahaman",
        "reason": "Tidur siang singkat yang menyegarkan kepala dan memperkuat penyerapan Pemahaman pada aksi belajar berikutnya."
      },
      {
        "name": "Exercise Snack",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Bebas · Biasa",
        "after": "-1⚡ · +2 Joy · -3 Stres · +1 Pemahaman",
        "reason": "Peregangan singkat di sela belajar yang menambah +1 kartu di tangan pada babak berikutnya dan meningkatkan Progres aksi pertama."
      },
      {
        "name": "Nature Break",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Bebas · Biasa",
        "after": "+1⚡ · +3 Joy · -3 Stres",
        "reason": "Menghirup udara segar taman kampus untuk mendapat 1 Cari Ide Lain gratis di babak berikutnya (bonus ekstra jika habis belajar)."
      },
      {
        "name": "Incubation Walk",
        "type": "NEW",
        "param": "Kesehatan & Pemulihan · Sore · Epik",
        "after": "-2⚡ · +2 Joy · -2 Stres · +6 Pem / +25 Prog",
        "reason": "Jalan sore membiarkan alam bawah sadar mengurai kebuntuan tugas menengah-besar; peluang ide cemerlang melonjak sehabis istirahat."
      },
      {
        "name": "Peer Teaching",
        "type": "NEW",
        "param": "Belajar Bersama & Bantuan · Bebas · Epik",
        "after": "-5⚡ · +2 Joy · +2 Stres · +12 Pem · +5 Prog",
        "reason": "Mengajari teman sekelas; jika baru saja mempelajari matkul yang sama, perolehan Pemahaman melonjak 1,5x lipat."
      },
      {
        "name": "Study Group",
        "type": "NEW",
        "param": "Belajar Bersama & Bantuan · Bebas · Epik",
        "after": "-4⚡ · +3 Joy · -1 Stres · +7 Pem · +12 Prog",
        "reason": "Kerja kelompok yang memajukan tugas pilihanmu sekaligus mencicil 1 tugas matkul lain di meja (hati-hati terdistraksi ngobrol!)."
      },
      {
        "name": "Office Hours",
        "type": "NEW",
        "param": "Belajar Bersama & Bantuan · Siang · Langka",
        "after": "-3⚡ · +1 Joy · -2 Stres · +5 Pem · +6 Prog",
        "reason": "Konsultasi langsung ke ruang dosen di siang hari; menjamin 1 kartu Kognitif/Metakognisi di babak berikutnya dan membuka kombo Deliberate Practice."
      },
      {
        "name": "If-Then Plan",
        "type": "NEW",
        "param": "Strategi Eksekusi & Fokus · Pagi · Epik",
        "after": "-2⚡ · -1 Stres · +4 Prog (+12 saat janji tuntas)",
        "reason": "Menetapkan 1 komitmen pagi hari; begitu janji terpenuhi dalam 2 hari, tugas otomatis maju pesat."
      },
      {
        "name": "Environment Design",
        "type": "NEW",
        "param": "Strategi Eksekusi & Fokus · Bebas · Epik",
        "after": "-2⚡ · +1 Joy · -1 Stres (3 Babak)",
        "reason": "Merapikan meja belajar dan menjauhkan ponsel; selama 3 babak ke depan semua kartu belajar mendapat tambahan Progres dan potongan Stres."
      },
      {
        "name": "Freewriting Sprint",
        "type": "NEW",
        "param": "Strategi Eksekusi & Fokus · Bebas · Biasa",
        "after": "-4⚡ · +1 Joy · -2 Stres · +14 Progres",
        "reason": "Menulis draf kasar tanpa sensor untuk memecah kebuntuan halaman kosong; Progres meningkat 1,5x lipat jika tugas masih 0%."
      },
      {
        "name": "Self-Compassion Break",
        "type": "NEW",
        "param": "Regulasi Diri & Psikologi · Bebas · Epik",
        "after": "+1⚡ · +2 Joy · -5 Stres",
        "reason": "Berdamai dengan diri sendiri saat kewalahan; meredakan Stres secara drastis dan menghapus 1 Beban Pikiran."
      },
      {
        "name": "Error Log",
        "type": "NEW",
        "param": "Metakognisi & Refleksi · Bebas · Langka",
        "after": "-3⚡ · -1 Joy · +4 Pemahaman · +3 Progres",
        "reason": "Membedah letak kesalahan secara mendalam; mempersempit tangan babak berikutnya menjadi fokus tunggal dengan lonjakan Pemahaman 1,5x."
      },
      {
        "name": "Practice Test",
        "type": "NEW",
        "param": "Metakognisi & Refleksi · Bebas · Epik",
        "after": "-5⚡ · -2 Joy · +2 Stres · Pilih Tingkat Soal",
        "reason": "Simulasi ujian mandiri dengan pilihan tingkat soal Mudah, Sedang, atau Sulit; peluang lulus semakin tinggi seiring Pemahaman matkulmu."
      },
      {
        "name": "Judgment of Learning",
        "type": "NEW",
        "param": "Metakognisi & Refleksi · Bebas · Epik",
        "after": "-3⚡ · +1 Stres · Tebak Penguasaan Materi",
        "reason": "Menguji kepekaan metakognisi dengan menebak tingkat pemahamanmu untuk panen Pemahaman & Cari Ide Lain gratis."
      },
      {
        "name": "Elaborative Interrogation",
        "type": "NEW",
        "param": "Metode Belajar Kognitif · Bebas · Langka",
        "after": "-4⚡ · -2 Joy · +2 Stres · +7 s.d. +14 Pemahaman",
        "reason": "Menggali alasan di balik konsep kuliah lewat 3 pilihan pertanyaan kritis untuk menyerap pemahaman mendalam."
      },
      {
        "name": "Cornell Notes",
        "type": "NEW",
        "param": "Metode Belajar Kognitif · Bebas · Langka",
        "after": "-4⚡ · -1 Joy · +1 Stres · +7 Pem · +8 Prog",
        "reason": "Mencatat terstruktur dengan kolom kata kunci dan ringkasan; menjamin 1 kartu belajar dari tumpukan buangan kembali ke tanganmu di babak berikutnya."
      },
      {
        "name": "Spaced Echo",
        "type": "NEW",
        "param": "Metode Belajar Kognitif · Bebas · Epik",
        "after": "-3⚡ · -1 Joy · +1 Stres · +9 Pem (+3 tiap kembali)",
        "reason": "Kartu gema belajar berjarak yang kembali ke tangan setiap pagi berikutnya dengan poin Pemahaman yang terus membesar hingga 3 kali."
      },
      {
        "name": "Desirable Difficulty",
        "type": "NEW",
        "param": "Metode Belajar Kognitif · Bebas · Epik",
        "after": "-6⚡ · -3 Joy · +3 Stres · Zona Pas +18 Pemahaman",
        "reason": "Menantang otak pada mata kuliah yang berada di zona penguasaan menantang (20%–70%) untuk lonjakan Pemahaman masif."
      },
      {
        "name": "Deliberate Practice",
        "type": "NEW",
        "param": "Metode Belajar Kognitif · Bebas · Paripurna",
        "after": "-8⚡ · -4 Joy · +4 Stres · +22 Pem · +10 Prog",
        "reason": "Latihan terfokus tingkat tinggi (syarat Pemahaman ≥ 60%); bersinergi dengan Office Hours untuk mengaktifkan efek permanen Jam Terbang."
      },
      {
        "name": "Ad Hominem",
        "type": "NEW",
        "param": "Logical Fallacy (Pasif di Tangan) · Pasif · Beban Pikiran",
        "after": "Pasif di Tangan: Stres Kartu Belajar +2",
        "reason": "Menyalahkan sifat dosen sebagai alasan malas mengerjakan tugas; membuat saraf makin tegang setiap kali kamu belajar di babak ini."
      },
      {
        "name": "Straw Man",
        "type": "NEW",
        "param": "Logical Fallacy (Pasif di Tangan) · Pasif · Beban Pikiran",
        "after": "Pasif di Tangan: Poin Pemahaman Jadi 0",
        "reason": "Menganggap tugas kuliah cuma akal-akalan tanpa guna sehingga dikerjakan asal jadi tanpa ada ilmu yang terserap di kepala."
      },
      {
        "name": "Survivorship Bias",
        "type": "NEW",
        "param": "Logical Fallacy (Pasif di Tangan) · Pasif · Beban Pikiran",
        "after": "Pasif di Tangan: Progres Tugas Dipotong 50%",
        "reason": "Meniru segelintir orang yang beruntung lulus meski menunda-nunda, sehingga kualitas cicilan tugasmu melambat drastis."
      },
      {
        "name": "Appeal to Authority",
        "type": "NEW",
        "param": "Logical Fallacy (Pasif di Tangan) · Pasif · Beban Pikiran",
        "after": "Pasif di Tangan: Biaya Energi Kartu +2⚡",
        "reason": "Menelan mentah-mentah kata senior tanpa mengecek silabus dosen, membuatmu bekerja dua kali lebih boros energi."
      },
      {
        "name": "False Dilemma",
        "type": "NEW",
        "param": "Logical Fallacy (Pasif di Tangan) · Pasif · Beban Pikiran",
        "after": "Pasif di Tangan: Joy Anjlok -2 Saat Belajar",
        "reason": "Berpikir ekstrem antara sempurna hari ini atau gagal total selamanya, melenyapkan rasa bahagia setiap kali mencoba belajar."
      },
      {
        "name": "Pomodoro Technique",
        "type": "BUFF",
        "param": "Bonus Pemahaman Materi",
        "before": "+14%",
        "after": "+15%",
        "reason": "Pembulatan naik agar efisien di mata kuliah SKS tinggi (minimal +1 poin)."
      },
      {
        "name": "Temptation Bundling",
        "type": "ADJUST",
        "param": "Kelangkaan Kartu",
        "before": "Sedang (Langka)",
        "after": "Tinggi (Biasa)",
        "reason": "Lebih mudah didapatkan di awal semester untuk membantu kestabilan mood dan semangat belajar."
      },
      {
        "name": "The Zeigarnik Effect",
        "type": "BUFF",
        "param": "Lonjakan Pemahaman & Kelangkaan",
        "before": "+16 Poin (Langka)",
        "after": "+20 Poin (Biasa)",
        "reason": "Mencegah kebuntuan di awal semester saat materi masih di bawah 30 poin, serta lebih sering muncul."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "ADJUST",
        "param": "Rantai Beruntun & Jaminan Tarik",
        "before": "Ke-1: +8, Ke-2: +18, Ke-3: +24 (Epik)",
        "after": "8 + (n × 2) poin beruntun (Langka)",
        "reason": "Formula disederhanakan dan kartu dijamin 100% muncul di tangan jika streak rantai aktif."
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
        "name": "Ulysses Pact",
        "type": "BUFF",
        "param": "Pengali Progres Malam",
        "before": "2.0x (+100%) (Langka)",
        "after": "2.5x (+150%) (Epik)",
        "reason": "Mengimbangi biaya tinggi 6⚡, 4 Stres, dan syarat khusus babak malam."
      },
      {
        "name": "The 10-Minute Rule",
        "type": "BUFF",
        "param": "Syarat Pemicu & Hadiah",
        "before": "Joy > 5 (+15% / +10%) (Epik)",
        "after": "Joy > 3 (+30 Progres / +25 Pemahaman) (Langka)",
        "reason": "Syarat dipermudah dan efek diubah ke poin flat agar lonjakannya instan terasa."
      },
      {
        "name": "Eat That Frog!",
        "type": "ADJUST",
        "param": "Kelangkaan Kartu",
        "before": "Sedang (Langka)",
        "after": "Rendah (Epik)",
        "reason": "Disesuaikan ke tier Epik sebagai penyelesai tugas besar di pagi hari."
      },
      {
        "name": "Pareto Principle (80/20)",
        "type": "BUFF",
        "param": "Cap Maksimal Materi Inti",
        "before": "Maksimal +12 Poin",
        "after": "Maksimal +25 Poin",
        "reason": "Memberi imbalan besar saat fokus mendalami mata kuliah materi inti."
      },
      {
        "name": "The 1-3-5 Rule",
        "type": "BUFF",
        "param": "Suntikan Tugas Lain & Istirahat",
        "before": "+3 ke 1 tugas, rehat 2x",
        "after": "+7 ke 2 tugas, Energi rehat 2x",
        "reason": "Memperkuat efisiensi prioritas pagi hari ke tugas-tugas aktif di meja."
      },
      {
        "name": "Time Blocking",
        "type": "ADJUST",
        "param": "Efek Progres & Penalti Rehat",
        "before": "Progres +35%, Rehat -50% (Paripurna)",
        "after": "Progres +25%, Rehat -25% (Langka)",
        "reason": "Penalti pemulihan istirahat diperingan agar tidak menjebak pemain dalam spiral kelelahan."
      },
      {
        "name": "WOOP Framework",
        "type": "ADJUST",
        "param": "Durasi Kunci Batas Stres",
        "before": "3 Babak",
        "after": "2 Babak",
        "reason": "Menyeimbangkan durasi kebal stres agar fase tantangan tetap berbobot."
      },
      {
        "name": "Premortem Analysis",
        "type": "BUFF",
        "param": "Pengali Belajar saat Stres 9",
        "before": "1.5x (+50%)",
        "after": "1.75x (+75%)",
        "reason": "Strategi taruhan risiko tinggi di ambang batas burnout mendapat imbalan belajar masif."
      },
      {
        "name": "Feynman Technique",
        "type": "BUFF",
        "param": "Bonus Poin Pemahaman",
        "before": "+20% (3 Babak)",
        "after": "+25% (3 Babak)",
        "reason": "Penguatan pemahaman materi secara konsisten di seluruh aktivitas belajar."
      },
      {
        "name": "Active Recall & Flashcard",
        "type": "BUFF",
        "param": "Bonus Pemahaman Mandiri",
        "before": "+12% (Biasa)",
        "after": "+17% (Langka)",
        "reason": "Uji ingatan mandiri kini memberikan lonjakan pemahaman yang jauh lebih solid."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Kelangkaan Kartu",
        "before": "Rendah (Epik)",
        "after": "Sedang (Langka)",
        "reason": "Dipindahkan ke tier Langka agar lebih sering muncul saat pemain menyusun strategi bacaan."
      },
      {
        "name": "The Blurting Method",
        "type": "BUFF",
        "param": "Suntikan Progres per Pemahaman",
        "before": "+2 Kemajuan per 1 Pemahaman",
        "after": "+4 Kemajuan per 1 Pemahaman",
        "reason": "Setiap penyerapan materi kuliah melipatgandakan progres seluruh tugas aktif di meja."
      },
      {
        "name": "Interleaving Method",
        "type": "BUFF",
        "param": "Bonus Pergantian Mata Kuliah",
        "before": "+50% Pemahaman & +4 Progres",
        "after": "+15 Pemahaman & +10 Progres (+5 tiap ganti)",
        "reason": "Belajar silang antar-matkul kini memberi bonus bertingkat yang terus membesar."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Skala Kotak Hafalan Bertingkat",
        "before": "Kotak 1: +8, Kotak 2: +12, Kotak 3: +16",
        "after": "Kotak 1: +10, Kotak 2: +15, Kotak 3: +20",
        "reason": "Penguasaan hafalan materi jangka panjang menerima peningkatan nilai poin di tiap kotak."
      },
      {
        "name": "Mind Mapping",
        "type": "ADJUST",
        "param": "Kelangkaan Kartu",
        "before": "Sedang (Langka)",
        "after": "Tinggi (Biasa)",
        "reason": "Mempermudah pemain pemula mendapatkan kartu pemetaan materi sejak chapter awal."
      },
      {
        "name": "Dual Coding",
        "type": "BUFF",
        "param": "Salinan Pemahaman ke Matkul Lain",
        "before": "Salin +6 Pemahaman",
        "after": "Salin +10 Pemahaman",
        "reason": "Paduan visual dan teks menyebarkan pemahaman lebih banyak ke matkul lain secara acak."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Target, Stat & Kemunculan",
        "before": "+39 Progres (-6 Joy, +6 Stres) · Jaminan Hari 16",
        "after": "Tugas Biasa +100 / Tugas Akhir (<85%) +40 (-8 Joy, +7 Stres) · Draft Umum (1x Pakai)",
        "reason": "Kini tersedia di draft umum sebagai kartu darurat hangus 1x pakai untuk menuntaskan tugas biasa seketika atau mendorong Tugas Akhir menuju ambang 85%."
      },
      {
        "name": "Eisenhower Matrix",
        "type": "BUFF",
        "param": "Bonus Pasif Pengerjaan Tugas",
        "before": "Flat +4 (3 Babak)",
        "after": "Flat +8 (3 Babak)",
        "reason": "Pengerjaan tugas di 3 babak ke depan menerima suntikan progres ganda."
      },
      {
        "name": "Structured Procrastination",
        "type": "BUFF",
        "param": "Cicilan Tugas Tambahan",
        "before": "+12% ke 2 tugas meja (Langka)",
        "after": "Flat +15 ke 2 tugas acak (meja/laci, Epik)",
        "reason": "Cicilan tugas kini menembus tugas yang tersimpan di dalam Laci Tugas tanpa perlu ditaruh di meja."
      },
      {
        "name": "Action Method Sprint",
        "type": "BUFF",
        "param": "Syarat Energi & Lonjakan Kilat",
        "before": "Energi > 7 (Bonus +8)",
        "after": "Energi ≥ 8 (Bonus +10, Total +21)",
        "reason": "Menghargai stamina optimal untuk lonjakan progres instan dalam menyelesaikan tugas mendesak."
      },
      {
        "name": "Ivy Lee Method",
        "type": "BUFF",
        "param": "Suntikan Tugas Malam",
        "before": "+6 Kemajuan (Langka)",
        "after": "+10 Kemajuan (Epik)",
        "reason": "Perencanaan 6 prioritas malam memberi bekal tugas yang lebih mantap untuk pagi berikutnya."
      },
      {
        "name": "Flow State Sprint",
        "type": "BUFF",
        "param": "Syarat Stres, Progres, & Kunci",
        "before": "Stres < 6, +6 Progres, Kunci 1 Babak",
        "after": "Stres < 4, +10 Progres, Kunci 2 Babak",
        "reason": "Peningkatan imersi fokus konsentrasi tinggi tanpa penambahan stres selama 2 babak penuh."
      },
      {
        "name": "Kanban Focus",
        "type": "BUFF",
        "param": "Pengali Tugas Aktif di Meja",
        "before": "4x per tugas aktif",
        "after": "6x per tugas aktif (1: +6, 2: +12, 3: +18)",
        "reason": "Mengapresiasi pemain yang berani mengelola banyak tugas aktif sekaligus di atas meja belajar."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "BUFF",
        "param": "Biaya & Kombo Masuk Kuliah",
        "before": "Biaya 4⚡, Pemahaman 2x (Langka)",
        "after": "Biaya 0⚡ (GRATIS), Pemahaman 2x, +2⚡, -3 Stres, +2 Joy (Epik)",
        "reason": "Sangat memuaskan jika dimainkan sehabis jam perkuliahan atau belajar intensif."
      },
      {
        "name": "Biological Prime Time",
        "type": "BUFF",
        "param": "Skala Nilai Ritme Tubuh",
        "before": "Nilai kecil (+2 Joy, +6 Progres) (Langka)",
        "after": "Pagi +5J/+15U, Siang +15P/+20U, Sore +6⚡/-4S, Malam -10S/-5J/+6⚡ (Epik)",
        "reason": "Lonjakan angka masif mengikuti ritme jam biologis alami tubuh mahasiswa sepanjang hari."
      },
      {
        "name": "Parkinson's Law",
        "type": "BUFF",
        "param": "Syarat Deadline & Lonjakan Panik",
        "before": "Sisa ≤ 1 Hari (Bonus +10) (Langka)",
        "after": "Sisa ≤ 2 Hari (Bonus +12, Total +26) (Epik)",
        "reason": "Jendela aktivasi diperlonggar hingga 8 babak untuk eksekusi tugas mepet deadline."
      },
      {
        "name": "Habit Stacking",
        "type": "BUFF",
        "param": "Akumulasi Cicilan per Penggunaan",
        "before": "Bonus +4 / stack (Langka)",
        "after": "Bonus +6 / stack (+6 di ke-2, +12 di ke-3, +18 di ke-4) (Epik)",
        "reason": "Peningkatan nilai eksponensial bagi pemain yang konsisten mempertahankan kebiasaan belajar."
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
