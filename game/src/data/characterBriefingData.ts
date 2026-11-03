import type { CharacterId } from './types'

export interface LaymanSkillExplanation {
  skillName: string
  summary: string
  advantageTitle: string
  advantageDesc: string
  challengeTitle: string
  challengeDesc: string
  studentAdvice: string
}

export interface CharacterBriefingInfo {
  characterId: CharacterId
  extendedLore: string
  laymanSkill: LaymanSkillExplanation
}

export const CHARACTER_THEMES: Record<
  CharacterId,
  { primary: string; badgeBg: string; badgeText: string; photoBg: string }
> = {
  'CHR-01': { primary: '#0284C7', badgeBg: 'bg-[#E0F2FE]', badgeText: 'text-[#0369A1]', photoBg: 'bg-[#F0F9FF]' },
  'CHR-02': { primary: '#DB2777', badgeBg: 'bg-[#FCE7F3]', badgeText: 'text-[#9D174D]', photoBg: 'bg-[#FDF2F8]' },
  'CHR-03': { primary: '#7C3AED', badgeBg: 'bg-[#EDE9FE]', badgeText: 'text-[#5B21B6]', photoBg: 'bg-[#F5F3FF]' },
  'CHR-04': { primary: '#D97706', badgeBg: 'bg-[#FEF3C7]', badgeText: 'text-[#92400E]', photoBg: 'bg-[#FFFBEB]' },
  'CHR-05': { primary: '#16A34A', badgeBg: 'bg-[#DCFCE7]', badgeText: 'text-[#15803D]', photoBg: 'bg-[#F0FDF4]' },
  'CHR-06': { primary: '#4F46E5', badgeBg: 'bg-[#EEF2FF]', badgeText: 'text-[#3730A3]', photoBg: 'bg-[#F8FAFC]' },
  'CHR-07': { primary: '#C26724', badgeBg: 'bg-[#FFEDD5]', badgeText: 'text-[#9A3412]', photoBg: 'bg-[#FFF7ED]' },
  'CHR-08': { primary: '#E11D48', badgeBg: 'bg-[#FFE4E6]', badgeText: 'text-[#9F1239]', photoBg: 'bg-[#FFF1F2]' },
  'CHR-09': { primary: '#881337', badgeBg: 'bg-[#FEE2E2]', badgeText: 'text-[#7F1D1D]', photoBg: 'bg-[#FEF2F2]' },
  'CHR-10': { primary: '#06B6D4', badgeBg: 'bg-[#CFFAFE]', badgeText: 'text-[#0E7490]', photoBg: 'bg-[#ECFEFF]' },
  'CHR-11': { primary: '#2563EB', badgeBg: 'bg-[#DBEAFE]', badgeText: 'text-[#1E40AF]', photoBg: 'bg-[#EFF6FF]' },
  'CHR-12': { primary: '#9333EA', badgeBg: 'bg-[#F3E8FF]', badgeText: 'text-[#6B21A8]', photoBg: 'bg-[#FAF5FF]' },
}

export const CHARACTER_BRIEFINGS: Record<CharacterId, CharacterBriefingInfo> = {
  'CHR-01': {
    characterId: 'CHR-01',
    extendedLore:
      'Raden adalah mahasiswa Hubungan Masyarakat yang aktif berorganisasi dan dikenal luas di seantero fakultas. ' +
      'Baterai energinya terisi penuh lewat obrolan kantin, diskusi hangat, dan tawa bersama teman-temannya. ' +
      'Namun di balik sifat supelnya, Raden sangat kesulitan belajar sendirian di kamar kos saat larut malam; keheningan justru membuat konsentrasinya buyar dan staminanya cepat anjlok.',
    laymanSkill: {
      skillName: 'Jiwa Sosial (Social Butterfly)',
      summary: 'Mengisi semangat dan kebahagiaan saat nongkrong santai, namun cepat kelelahan jika dipaksa begadang sendirian.',
      advantageTitle: 'Semangat dari Teman (Bonus Joy)',
      advantageDesc: 'Setiap kali mengambil istirahat sosial (nongkrong di kantin atau main bareng), Raden mendapat bonus +2 Joy ekstra untuk menjaga suasana hatinya tetap ceria.',
      challengeTitle: 'Anti Begadang Sendiri (Boros Energi Malam)',
      challengeDesc: 'Belajar di babak Malam memakan +1 Energi lebih banyak. Keheningan malam menguras staminanya lebih cepat.',
      studentAdvice: 'Gunakan babak Malam untuk tidur lelap atau istirahat, lalu manfaatkan waktu siang untuk belajar kelompok dan menyelesaikan tugas.',
    },
  },
  'CHR-02': {
    characterId: 'CHR-02',
    extendedLore:
      'Nirmala adalah mahasiswi Sastra Indonesia yang menyukai ketenangan dan perenungan mendalam. ' +
      'Di siang hari ia sering terlihat mengantuk atau melamun di pojok perpustakaan. ' +
      'Tetapi begitu malam tiba dan suasana kos hening, imajinasi serta ketajaman berpikirnya meledak dengan luar biasa—menjadikannya penulis dan periset yang sangat produktif.',
    laymanSkill: {
      skillName: 'Inspirasi Malam (Nocturnal Muse)',
      summary: 'Daya produktivitas melonjak drastis di malam hari, namun mengawali pagi hari dengan langkah gontai dan lesu.',
      advantageTitle: 'Kekuatan Jam Larut (+75% Progres & Paham)',
      advantageDesc: 'Semua kemajuan tugas dan materi yang dipelajari pada babak Malam berlipat ganda 1.75x lipat (+75%). Malam adalah waktu emasnya berkarya.',
      challengeTitle: 'Goyah di Pagi Hari (-1 Pilihan & Rehat Terpangkas)',
      challengeDesc: 'Pada babak Pagi hanya memegang 2 kartu (berkurang 1), dan pemulihan energi dari rehat pagi terpotong 50%.',
      studentAdvice: 'Hemat tenaga di pagi hari, hadiri kuliah dengan tenang, lalu tumpahkan seluruh fokus mencicil tugas besar pada babak Malam.',
    },
  },
  'CHR-03': {
    characterId: 'CHR-03',
    extendedLore:
      'Celyn adalah mahasiswi Desain Komunikasi Visual dengan standar estetika yang sangat tinggi. ' +
      'Setiap garis, warna, dan tata letak karyanya harus sempurna sebelum diperlihatkan ke dosen. ' +
      'Sifat perfeksionis ini menghasilkan portofolio visual kelas atas, namun juga menjadi bumerang: Celyn mudah panik jika ada detail yang kurang dan menolak keras mengumpulkan tugas setengah jadi.',
    laymanSkill: {
      skillName: 'Sentuhan Perfeksionis (Perfectionist Touch)',
      summary: 'Mampu memoles tugas hingga melampaui 100% untuk nilai tinggi, namun anti jalan pintas dan rentan tertekan target besar.',
      advantageTitle: 'Karya Di Atas Maksimal (Kapasitas Hingga 120%)',
      advantageDesc: 'Celyn bisa mengerjakan tugas hingga 120%. Kelebihan progres ini menaikkan peluang indeks prestasi dan memberi bonus kuota Cari Ide Lain.',
      challengeTitle: 'Haram Setengah Jadi (Anti Kumpul Nekat)',
      challengeDesc: 'Celyn menolak Aturan 85% Kumpul Nekat—semua tugas wajib tuntas 100%. Kartu dengan target kemajuan besar (>10) juga memicu +1 Stres.',
      studentAdvice: 'Cicil tugas menggunakan teknik bertahap (skala kecil-sedang) agar stres tetap aman, dan hindari menunda hingga deadline mepet.',
    },
  },
  'CHR-04': {
    characterId: 'CHR-04',
    extendedLore:
      'Fabian adalah mahasiswa Manajemen Keuangan yang serba terencana, taktis, dan menyukai kesibukan berbisnis. ' +
      'Ia memiliki visi masa depan yang jelas dan mental baja menghadapi tenggat waktu tugas yang menumpuk. ' +
      'Namun karena terlalu memforsir diri mengejar target akademis dan proyek sampingan, tubuhnya bisa kolaps jika tidak diberi jeda istirahat harian.',
    laymanSkill: {
      skillName: 'Pebisnis Taktis (Pragmatic Hustler)',
      summary: 'Perencanaan matang dengan banyak pilihan aksi dan tahan stres deadline, namun wajib istirahat agar tidak tumbang keesokan harinya.',
      advantageTitle: 'Langkah Terencana (+1 Pilihan Pagi & Tahan Stres)',
      advantageDesc: 'Memulai pagi hari dengan 4 kartu di tangan, dibekali kartu eksklusif Side Hustle, dan stres akibat deadline terpotong 50%.',
      challengeTitle: 'Tubuh Tetap Butuh Jeda (-2 Energi jika Tanpa Rehat)',
      challengeDesc: 'Jika melewati satu hari penuh (4 babak) tanpa mengambil istirahat sama sekali, Fabian akan terkena pusing kelelahan sebesar -2 Energi di pagi hari.',
      studentAdvice: 'Selalu sisihkan minimal 1 babak per hari untuk istirahat santai agar stamina harian tetap prima untuk mengeksekusi rencana ambisiusmu.',
    },
  },
  'CHR-05': {
    characterId: 'CHR-05',
    extendedLore:
      'Divan adalah calon pendidik bahasa Inggris yang hangat, ramah, dan sangat menghargai proses belajar mendalam. ' +
      'Bagi Divan, memahami esensi ilmu jauh lebih berharga daripada sekadar menghafal demi ujian. ' +
      'Bahkan saat rehat santai membaca novel atau menonton dokumenter, pikirannya terus menyerap konsep baru. Namun ia sangat lamban jika dipaksa mengebut tugas hafalan mekanis.',
    laymanSkill: {
      skillName: 'Pembelajar Reflektif (Reflective Learner)',
      summary: 'Menyerap pemahaman materi bahkan saat sedang bersantai, namun lamban bila dipaksa mengebut hafalan mentah.',
      advantageTitle: 'Rehat Bermakna (+2 Energi & +150% Pemahaman)',
      advantageDesc: 'Setiap mengambil istirahat mendapat bonus +2 Energi, dan aktivitas rehat edukatif memberikan lonjakan pemahaman materi sebesar +150%.',
      challengeTitle: 'Alergi Hafalan Cepat (-15% Progres Tanpa Teori)',
      challengeDesc: 'Kemajuan tugas berkurang -15% jika memainkan kartu teknik praktis murni yang tidak menyertakan poin pemahaman materi kuliah.',
      studentAdvice: 'Tingkatkan pemahaman materi mata kuliah terlebih dahulu, lalu selesaikan tugas menggunakan kartu teknik yang seimbang antara teori dan praktik.',
    },
  },
  'CHR-06': {
    characterId: 'CHR-06',
    extendedLore:
      'Sheva adalah mahasiswa Informatika bertipe pemikir mandiri yang suka membedah arsitektur kode rumit di balik layar laptopnya. ' +
      'Ketika suasana tenang dan ia berhasil tenggelam dalam konsentrasi penuh (The Zone), pekerjaannya tuntas secepat kilat dengan efisiensi luar biasa. ' +
      'Sebaliknya, keramaian sosial kampus adalah musuh terbesarnya karena obrolan basa-basi langsung menguras energi mentalnya.',
    laymanSkill: {
      skillName: 'Arsitek Konsentrasi (Deep Architect)',
      summary: 'Kecepatan kerja berlipat ganda saat berada dalam fokus puncak (The Zone), namun baterai sosialnya sangat cepat terkuras.',
      advantageTitle: 'Kondisi Fokus Puncak (+30% Kecepatan & Hemat Energi)',
      advantageDesc: 'Saat kondisi The Zone aktif, efisiensi tugas naik +30%, biaya kartu teknik hemat -2 Energi, dan tugas kecil dapat bonus +10% kemajuan.',
      challengeTitle: 'Baterai Sosial Tipis (-1 Energi di Keramaian)',
      challengeDesc: 'Istirahat di tempat ramai seperti kantin kampus justru menguras -1 Energi. Sheva lebih cocok beristirahat menyendiri di kamar.',
      studentAdvice: 'Jaga Joy dan Energi agar mudah memicu kondisi The Zone, lalu babat tugas-tugas sulit sekaligus dalam beberapa babak terfokus.',
    },
  },
  'CHR-07': {
    characterId: 'CHR-07',
    extendedLore:
      'Bhumi adalah mahasiswa Psikologi yang memiliki kecerdasan emosional tinggi dan pemahaman tajam mengenai psikodinamika manusia. ' +
      'Mampu mengubah tekanan stres menjadi energi cadangan melalui adaptasi mental yang lentur. ' +
      'Namun jika tabungan stres meluap tanpa katup pengaman, Bhumi dapat mengalami keletihan psikis mendadak yang mengosongkan seluruh cadangannya.',
    laymanSkill: {
      skillName: 'Adaptasi Mental (Adaptive Mind)',
      summary: 'Mengubah tekanan kuliah menjadi tabungan energi cadangan, namun rentan kolaps emosional jika kelebihan beban.',
      advantageTitle: 'Tabungan Energi Fleksibel',
      advantageDesc: 'Mampu melampaui batas maksimal 10 energi dan menyimpannya ke dalam tabungan cadangan saat menghadapi situasi menekan.',
      challengeTitle: 'Batas Retak Psikis',
      challengeDesc: 'Tekanan ekstrem yang tidak terkelola dapat menguras habis seluruh tabungan energi cadangan secara mendadak.',
      studentAdvice: 'Pantau indikator stres dengan cermat, manfaatkan energi cadangan untuk tugas krusial, dan jangan biarkan stres mencapai batas kritis.',
    },
  },
  'CHR-08': {
    characterId: 'CHR-08',
    extendedLore:
      'Mahika adalah mahasiswi Kedokteran yang cerdas dan terbiasa dengan disiplin stase bangsal rumah sakit yang amat padat. ' +
      'Daya tahan belajarnya sangat mengagumkan dan sanggup menyelesaikan tugas klinis beruntun dengan kecepatan tinggi. ' +
      'Meskipun demikian, kurikulum kedokteran menerapkan sistem prasyarat ketat: Ujian OSCE Nasional hanya bisa diambil setelah serangkaian laporan stase bedah selesai.',
    laymanSkill: {
      skillName: 'Triase Klinis & Rantai Kasus (Clinical Triage)',
      summary: 'Semakin banyak kasus klinis dituntaskan, semakin cepat pengerjaan berikutnya. Menuntut penyelesaian tugas secara berurutan.',
      advantageTitle: 'Akselerasi Beruntun',
      advantageDesc: 'Penyelesaian satu tugas stase klinis meningkatkan kecepatan dan ketajaman pengerjaan tugas berikutnya.',
      challengeTitle: 'Rantai Prasyarat Ketat (OSCE Wajib Stase)',
      challengeDesc: 'Ujian Akhir OSCE tidak dapat dikerjakan sebelum laporan stase bedah dan keterampilan klinis prasyarat berhasil lulus 100%.',
      studentAdvice: 'Fokus tuntaskan tugas-tugas prasyarat awal sejak dini agar gerbang menuju Ujian OSCE tidak terlambat terbuka di akhir semester.',
    },
  },
  'CHR-09': {
    characterId: 'CHR-09',
    extendedLore:
      'Rendra adalah mahasiswa Ilmu Hukum yang karismatik, pandai bernegosiasi, dan lihai memanfaatkan celah taktis perundang-undangan. ' +
      'Kerap membaca tumpukan berkas perkara di waktu malam untuk menemukan argumen pembalik keadaan. ' +
      'Namun kecenderungannya bertaruh risiko tinggi dapat menjebaknya ke dalam posisi terjepit jika perhitungannya meleset.',
    laymanSkill: {
      skillName: 'Celah Hukum & Taruhan Malam (The Devil\'s Court)',
      summary: 'Memanfaatkan celah taktis dan taruhan risiko tinggi di malam hari untuk membalikkan posisi akademis dalam sekejap.',
      advantageTitle: 'Naluri Kemenangan Advokasi',
      advantageDesc: 'Kecerdasan membaca dokumen hukum di babak malam melipatgandakan perolehan nilai dan pemahaman pasal hukum.',
      challengeTitle: 'Jebakan Risiko Tinggi',
      challengeDesc: 'Taruhan taktis yang gagal berisiko memberikan penalti beban reputasi yang berat bagi stabilitas belajarnya.',
      studentAdvice: 'Gunakan kelihaian hukum untuk tugas-tugas berbobot besar, tetapi selalu siapkan rencana cadangan jika taruhan tidak berjalan mulus.',
    },
  },
  'CHR-10': {
    characterId: 'CHR-10',
    extendedLore:
      'Rasheed adalah mahasiswa Robotika dan Kecerdasan Buatan yang berhasil mengembangkan bot asisten AI untuk mendampingi risetnya. ' +
      'Sistem cerdasnya mampu memproses cicilan dua tugas laboratorium secara paralel di atas meja belajar. ' +
      'Namun komputasi ganda ini menuntut pendinginan sirkuit yang stabil; jika overheat, sirkuit robotikanya konslet dan mengunci tugas untuk sementara waktu.',
    laymanSkill: {
      skillName: 'Asisten AI Dua Tugas (Dual-Task Autonomous AI)',
      summary: 'Mendelegasikan cicilan tugas laboratorium ke bot AI otonom, namun rentan konslet jika daya komputasi terforsir berlebihan.',
      advantageTitle: 'Pengerjaan Paralel Berkecepatan Tinggi',
      advantageDesc: 'Bot asisten AI dapat mencicil tugas pendukung di meja secara otomatis saat Rasheed mengerjakan tugas utama.',
      challengeTitle: 'Risiko Konslet & File Korup',
      challengeDesc: 'Beban komputasi berlebihan memicu overheating yang dapat mengunci kartu teknik berdaya berat untuk sementara babak.',
      studentAdvice: 'Bagi beban antara tugas perangkat keras (No-AI) dan algoritma cerdas (AI) secara berimbang agar sistem pendingin tidak jebol.',
    },
  },
  'CHR-11': {
    characterId: 'CHR-11',
    extendedLore:
      'Nindya adalah mahasiswi Arsitektur yang memiliki ketahanan mental sekuat struktur beton bertulang. ' +
      'Semakin padat tumpukan gambar denah dan maket studio di mejanya, semakin teratur dan fokus daya kerjanya. ' +
      'Meski tangguh, setiap lembar karya arsitekturnya wajib melalui asistensi ketat dosen pembimbing sebelum diizinkan melangkah ke sidang maket akhir.',
    laymanSkill: {
      skillName: 'Ketahanan Beton Studio (Prestressed Resilience)',
      summary: 'Kinerja semakin efisien saat tumpukan tugas padat, namun seluruh karya wajib lolos lembar asistensi dosen secara bertahap.',
      advantageTitle: 'Fokus di Bawah Kompresi Beban',
      advantageDesc: 'Semakin banyak tugas aktif di meja, semakin hemat konsumsi energi per kartu teknik saat menggarap maket studio.',
      challengeTitle: 'Gerbang Asistensi Dosen Bertahap',
      challengeDesc: 'Tugas akhir studio tidak dapat diajukan tanpa bukti asistensi bertahap yang disetujui dosen pembimbing.',
      studentAdvice: 'Manfaatkan efisiensi tumpukan tugas di pertengahan semester, lalu prioritaskan asistensi dosen seawal mungkin.',
    },
  },
  'CHR-12': {
    characterId: 'CHR-12',
    extendedLore:
      'Pia adalah mahasiswi Kimia Murni yang energik dan sangat gemar bereksperimen dengan berbagai kombinasi larutan reagen di laboratorium. ' +
      'Sanggup memicu reaksi berantai ilmiah yang mempercepat sintesis senyawa dan pemahaman materi secara spektakuler. ' +
      'Namun di laboratorium kimia, satu tetes reagen yang salah takaran dapat memicu letupan kecil yang membuang waktu dan merusak sampel penelitian.',
    laymanSkill: {
      skillName: 'Trifecta Reagen Kimia (Chemical Trifecta)',
      summary: 'Mengkombinasikan tiga elemen studi untuk memicu reaksi pemahaman berantai, namun sensitif terhadap kestabilan larutan.',
      advantageTitle: 'Reaksi Berantai Spektakuler',
      advantageDesc: 'Mengkombinasikan urutan aksi belajar yang tepat memicu bonus pemahaman berlipat ganda dalam waktu singkat.',
      challengeTitle: 'Ketidakstabilan Reaksi',
      challengeDesc: 'Urutan reaksi yang tidak seimbang dapat menguapkan progres larutan kimia dan membutuhkan kalibrasi ulang.',
      studentAdvice: 'Rencanakan racikan kartu teknik di tangan dengan cermat sebelum memainkannya agar reaksi berantai terpicu secara optimal.',
    },
  },
}
