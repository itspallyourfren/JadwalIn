import type { CharacterId } from './types'

export interface LaymanSkillExplanation {
  skillName: string
  summary: string
  coreMechanicTitle: string
  coreMechanicDesc: string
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
      'Raden adalah mahasiswa Program Studi Hubungan Masyarakat yang aktif berorganisasi dan memiliki jejaring pertemanan sangat luas. ' +
      'Baterai energinya terisi penuh lewat interaksi sosial nyata—obrolan santai di kantin kampus, kerja kelompok di kafe, dan canda tawa rekan seangkatan. ' +
      'Namun di balik sifatnya yang supel dan ceria, Raden memiliki kelemahan mendasar: ia sangat sulit belajar sendirian di kamar kos saat larut malam. Suasana sepi dan dingin justru membuat pikirannya jenuh, konsentrasinya buyar, dan staminanya terkuras jauh lebih cepat.',
    laymanSkill: {
      skillName: 'Jiwa Sosial & Resonansi Komunitas (Social Butterfly)',
      summary: 'Mengisi kegembiraan mental saat berinteraksi sosial, namun staminanya cepat anjlok jika memaksakan diri belajar larut malam.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Setiap mengambil aksi istirahat bertema sosial (nongkrong di kantin, mabar game bareng teman), Raden mendapat bonus pasif +2 Joy ekstra di atas nilai istirahat normal. Namun pada babak Malam, seluruh kartu teknik belajar yang dimainkan otomatis memakan biaya +1 Energi lebih banyak.',
      advantageTitle: 'KEUNGGULAN: STABILITAS MOOD PRIMA (BONUS JOY)',
      advantageDesc: 'Dengan bonus +2 Joy setiap rehat sosial, kamu sangat mudah menjaga level Joy di atas 7 (memicu kondisi Percaya Diri / Confidence Boost yang mendongkrak probabilitas perolehan nilai A pada mata kuliah).',
      challengeTitle: 'TANTANGAN: BOROS ENERGI DI MALAM HARI (+1 ENERGI)',
      challengeDesc: 'Belajar di babak Malam sangat tidak efisien. Jangan menumpuk tugas untuk dikerjakan saat larut malam karena energimu akan terkuras dua kali lebih cepat.',
      studentAdvice: 'Gunakan babak Pagi, Siang, dan Sore untuk fokus kuliah dan mengerjakan tugas. Ketika babak Malam tiba, gunakan untuk istirahat santai atau tidur lelap guna menyegarkan energi 10 penuh untuk keesokan harinya.',
    },
  },
  'CHR-02': {
    characterId: 'CHR-02',
    extendedLore:
      'Nirmala adalah mahasiswi Sastra Indonesia yang tenang, reflektif, dan memiliki imajinasi sastra yang kaya. ' +
      'Di pagi dan siang hari, Nirmala sering tampak lesu, mengantuk, atau tenggelam dalam lamunan panjang di sudut perpustakaan. ' +
      'Namun begitu matahari terbenam dan suasana kos mulai hening di malam hari, ketajaman berpikir dan inspirasi kreatifnya menyala dengan kekuatan penuh—menjadikannya penulis dan penelaah materi kuliah yang sangat produktif.',
    laymanSkill: {
      skillName: 'Daya Cipta Jam Larut (Nocturnal Muse)',
      summary: 'Produktivitas melonjak drastis sebesar +75% pada malam hari, namun mengawali pagi hari dengan langkah gontai dan pilihan aksi terbatas.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Pada babak Malam, seluruh perolehan Progres Tugas dan Poin Pemahaman Materi dari kartu teknik belajar berlipat ganda 1.75x lipat (+75%). Sebaliknya pada babak Pagi, pilihan kartu di tangan berkurang 1 kartu (hanya 2 pilihan kartu), dan pemulihan stamina dari istirahat pagi terpotong 50%.',
      advantageTitle: 'KEUNGGULAN: AKSELERASI MALAM DAHSYAT (1.75X LIPAT)',
      advantageDesc: 'Malam adalah waktu emasmu. Tugas-tugas skala Besar dan Tugas Akhir yang membutuhkan progres masif dapat dicicil dan dituntaskan dengan kecepatan luar biasa hanya dalam beberapa babak malam.',
      challengeTitle: 'TANTANGAN: LESU DI PAGI HARI (-1 KARTU & REHAT TERPANGKAS)',
      challengeDesc: 'Pagi hari adalah titik terlemah Nirmala. Pilihan kartu yang hanya 2 membatasi opsi taktis, dan mengambil istirahat pagi hanya menghasilkan separuh energi.',
      studentAdvice: 'Jangan memaksakan diri mengejar banyak hal di babak Pagi. Hadiri kuliah wajib pagi hari dengan tenang, simpan cadangan energimu di siang/sore, lalu tumpahkan seluruh kartu teknik terbaikmu saat babak Malam tiba.',
    },
  },
  'CHR-03': {
    characterId: 'CHR-03',
    extendedLore:
      'Celyn adalah mahasiswi Desain Komunikasi Visual dengan dedikasi artistik luar biasa dan standar kesempurnaan yang sangat tinggi. ' +
      'Bagi Celyn, sebuah karya visual belum boleh dikumpulkan jika detail warna, proporsi, dan tipografinya belum memenuhi standarnya. ' +
      'Sifat perfeksionis ini membuat karya Celyn dipuji oleh para dosen, namun juga menjadi beban mental tersendiri: ia pantang mengumpulkan tugas setengah jadi dan sangat mudah stres jika dihadapkan pada target tugas yang rumit.',
    laymanSkill: {
      skillName: 'Sentuhan Perfeksionis (Perfectionist Touch)',
      summary: 'Mampu memoles tugas hingga melampaui 100% untuk mendongkrak nilai akhir, namun anti jalan pintas dan rentan tertekan target besar.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Celyn dapat terus mengerjakan tugas melampaui 100% hingga mencapai batas maksimal 120% (Over-Cap). Kelebihan progres ini menaikkan indeks kelulusan dan memberi bonus kuota Cari Ide Lain (Reroll). Namun, Celyn DILARANG menggunakan Aturan 85% Kumpul Nekat (tugas wajib tuntas 100%), dan kartu dengan target progres > 10 memicu +1 Stres.',
      advantageTitle: 'KEUNGGULAN: KAPASITAS KARYA PARIPURNA (HINGGA 120%)',
      advantageDesc: 'Tugas yang dipoles hingga 120% memberikan jaminan nilai huruf tertinggi (Grade A/A+) dan memberi tambahan kuota Cari Ide Lain (Reroll) untuk mencari kartu teknik yang kamu inginkan.',
      challengeTitle: 'TANTANGAN: HARAM SETENGAH JADI & RENTAN STRES (>10 PROGRES)',
      challengeDesc: 'Tidak ada jalan keluar darurat saat deadline mepet; tugas wajib diselesaikan 100% penuh. Memainkan kartu teknik agresif dengan progres besar juga akan langsung menaikkan indikator stres.',
      studentAdvice: 'Gunakan strategi mencicil bertahap menggunakan kartu teknik skala kecil hingga sedang. Hindari menunda pekerjaan hingga babak akhir agar kamu tidak terjebak deadline tanpa bisa memakai Aturan 85%.',
    },
  },
  'CHR-04': {
    characterId: 'CHR-04',
    extendedLore:
      'Fabian adalah mahasiswa Manajemen Keuangan yang serba taktis, berorientasi hasil, dan terbiasa membagi waktu antara kuliah dengan proyek bisnis. ' +
      'Ia memiliki visi jangka panjang yang rapi dan mental baja yang tidak mudah goyah oleh tenggat waktu tugas yang mendekat. ' +
      'Namun karena terlalu memforsir diri dan merasa sanggup menyelesaikan semuanya sekaligus, tubuhnya bisa drop kelelahan jika tidak diberikan jeda rehat teratur.',
    laymanSkill: {
      skillName: 'Perencana Taktis & Eksekusi Bisnis (Pragmatic Hustler)',
      summary: 'Pilihan kartu lebih banyak di pagi hari dan sangat tahan stres deadline, namun wajib istirahat minimal sekali sehari agar tidak tumbang.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Pada babak Pagi, Fabian memulai hari dengan 4 kartu di tangan (1 kartu lebih banyak dari mahasiswa biasa), dibekali kartu eksklusif Side Hustle, dan stres akibat deadline terpotong 50%. Namun, jika melewati satu hari penuh (4 babak) tanpa mengambil istirahat sama sekali, keesokan paginya ia terkena penalti kelelahan sebesar -2 Energi.',
      advantageTitle: 'KEUNGGULAN: OPSI TAKTIS MELIMPAH (4 PILIHAN KARTU PAGI)',
      advantageDesc: 'Dengan 4 pilihan kartu setiap pagi, kamu memiliki kebebasan tertinggi merancang strategi harian. Ketahanan mentalnya juga membuatmu tenang mencicil tugas meski waktu tersisa semakin tipis.',
      challengeTitle: 'TANTANGAN: KELELAHAN HARIAN (-2 ENERGI JIKA TANPA REHAT)',
      challengeDesc: 'Jangan memforsir belajar atau kuliah 4 babak berturut-turut tanpa jeda. Melewatkan satu hari tanpa aksi istirahat akan memotong kapasitas energimu di pagi hari berikutnya.',
      studentAdvice: 'Selalu sisihkan minimal 1 babak setiap hari (paling ideal di babak Siang atau Sore) untuk mengambil istirahat santai, agar staminamu kembali penuh dan bonus kartu pagi dapat dimanfaatkan optimal.',
    },
  },
  'CHR-05': {
    characterId: 'CHR-05',
    extendedLore:
      'Divan adalah calon pendidik bahasa Inggris yang ramah, hangat, dan sangat menghargai pemaknaan mendalam dari setiap ilmu yang dipelajarinya. ' +
      'Bagi Divan, memahami konsep dan filosofi di balik materi kuliah jauh lebih memuaskan daripada sekadar mengejar angka ujian. ' +
      'Bahkan saat sedang bersantai membaca novel atau menonton video dokumenter, pikirannya aktif menyerap wawasan baru. Namun ia merasa canggung dan lamban bila dipaksa mengebut tugas hafalan tanpa memahami maknanya.',
    laymanSkill: {
      skillName: 'Pembelajar Reflektif & Makna Esensial (Reflective Learner)',
      summary: 'Menyerap pemahaman materi bahkan saat sedang bersantai, namun lamban jika dipaksa mengerjakan tugas tanpa pemahaman teori.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Setiap mengambil aksi istirahat jenis apapun, Divan mendapat bonus pasif +2 Energi ekstra. Pada aksi rehat yang bermuatan edukatif (membaca buku, podcast wawasan), perolehan Poin Pemahaman materi melonjak drastis sebesar +150%. Namun, efisiensi tugas berkurang -15% jika memainkan kartu teknik praktis murni yang tidak menyertakan poin pemahaman materi kuliah.',
      advantageTitle: 'KEUNGGULAN: REHAT BERBOBOT TINGGI (+2 ENERGI & +150% PAHAM)',
      advantageDesc: 'Manajemen energimu sangat hemat dan santai. Kamu bisa memulihkan stamina secara cepat sembari mengisi poin pemahaman mata kuliah tanpa perlu stres belajar keras.',
      challengeTitle: 'TANTANGAN: ALERGI HAFALAN PRAKTIS (-15% PROGRES TANPA TEORI)',
      challengeDesc: 'Memainkan kartu teknik praktis yang tidak memiliki output pemahaman materi akan mengalami pemotongan efisiensi pengerjaan tugas sebesar -15%.',
      studentAdvice: 'Prioritaskan pengisian Poin Pemahaman mata kuliah terlebih dahulu lewat kuliah dan rehat edukatif. Setelah pemahaman materi cukup tinggi, selesaikan tugas menggunakan kartu teknik kombinasi teori-praktik.',
    },
  },
  'CHR-06': {
    characterId: 'CHR-06',
    extendedLore:
      'Sheva adalah mahasiswa Informatika bertipe analis mandiri yang senang memecahkan sistem rumit di balik layar laptopnya. ' +
      'Ketika suasana tenang dan ia berhasil mencapai konsentrasi penuh (The Zone), kecepatannya menuntaskan kode program melesat tanpa tanding dengan energi yang sangat hemat. ' +
      'Sebaliknya, keramaian sosial kampus adalah penguras stamina terbesarnya: obrolan basa-basi di tempat bising langsung membuat baterai sosialnya habis.',
    laymanSkill: {
      skillName: 'Arsitektur Fokus Puncak (Deep Architect & The Zone)',
      summary: 'Kecepatan kerja melonjak +30% dan hemat energi saat fokus penuh (The Zone), namun baterai sosialnya sangat cepat terkuras di keramaian.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Saat berada dalam status fokus puncak (The Zone), efisiensi tugas melonjak +30%, seluruh kartu teknik mendapat diskon hemat -2 Energi, dan tugas kecil mendapat bonus +10% progres. Namun, mengambil istirahat di tempat ramai (nongkrong di kantin) justru mengurangi -1 Energi (meski tidur lelap saat begadang memberinya kepuasan batin +3 Joy).',
      advantageTitle: 'KEUNGGULAN: FOKUS PENUH MEMATIKAN (+30% PROGRES & -2 ENERGI)',
      advantageDesc: 'Dalam kondisi The Zone, Sheva adalah mesin penyelesai tugas paling hemat dan mematikan di game. Tugas-tugas berat dapat dituntaskan secara efisien dengan konsumsi energi yang sangat minim.',
      challengeTitle: 'TANTANGAN: BATERAI SOSIAL TIPIS (-1 ENERGI DI TEMPAT RAMAI)',
      challengeDesc: 'Berada di tempat ramai seperti kantin kampus justru menguras energimu. Pilihlah lokasi istirahat yang tenang dan menyendiri agar energimu tidak terbuang percuma.',
      studentAdvice: 'Pertahankan Joy dan Energi tetap seimbang agar status The Zone mudah terpicu. Hindari rehat sosial di tempat bising, dan prioritaskan rehat mandiri di kamar kos (Power Nap, Meditasi, Tidur Lelap).',
    },
  },
  'CHR-07': {
    characterId: 'CHR-07',
    extendedLore:
      'Bhumi adalah mahasiswa Psikologi yang memiliki kecerdasan emosional tinggi dan pemahaman mendalam tentang regulasi diri. ' +
      'Mampu mengubah tekanan stres perkuliahan menjadi daya dorong stamina melalui mekanisme adaptasi kognitif yang lentur. ' +
      'Namun kapasitas psikologisnya tetap memiliki batas: jika stres menembus ambang bahaya tanpa jeda katarsis, tabungan energinya dapat terkuras habis seketika.',
    laymanSkill: {
      skillName: 'Adaptasi Mental & Tabungan Cadangan (Adaptive Mind)',
      summary: 'Mengubah tekanan perkuliahan menjadi tabungan energi cadangan hingga melampaui batas 10, namun rentan kolaps jika stres ekstrem.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Energi Bhumi dapat menembus batas maksimal 10 poin dan secara otomatis disimpan ke dalam Tabungan Energi Cadangan (Energy Reserve). Energi cadangan ini akan otomatis dipakai terlebih dahulu saat memainkan kartu berbiaya besar. Namun jika Stres mencapai batas kritis (>= 8), tabungan energi cadangan berisiko terkuras habis akibat kelelahan psikis mendadak.',
      advantageTitle: 'KEUNGGULAN: TABUNGAN ENERGI TANPA BATAS (HURDLE OVERFLOW)',
      advantageDesc: 'Kamu tidak perlu khawatir membuang energi saat rehat; kelebihan energi tersimpan rapi sebagai bekal untuk mengeksekusi tugas-tugas berbobot besar di kemudian hari.',
      challengeTitle: 'TANTANGAN: ANCAMAN RETAK PSIKIS (KOLAPS CADANGAN SAAT STRES)',
      challengeDesc: 'Membiarkan stres menumpuk di atas angka 8 akan memicu kepanikan mental yang menghanguskan seluruh tabungan energi cadangan yang sudah kamu kumpulkan.',
      studentAdvice: 'Gunakan tabungan energi cadangan secara berkala untuk menyelesaikan tugas-tugas sulit, dan selalu jaga indikator stres di bawah angka 7 melalui rehat refleksi psikologis.',
    },
  },
  'CHR-08': {
    characterId: 'CHR-08',
    extendedLore:
      'Mahika adalah mahasiswi Kedokteran yang cerdas, tangkas, dan terbiasa dengan jadwal rotasi klinis rumah sakit yang sangat ketat. ' +
      'Daya tahan belajarnya sangat mengagumkan dan sanggup menyelesaikan tugas stase klinis beruntun dengan akselerasi tinggi. ' +
      'Namun kurikulum kedokteran menerapkan sistem prasyarat ketat: Ujian Praktik OSCE Nasional terkunci rapat dan baru bisa diambil setelah seluruh laporan stase bangsal prasyarat diselesaikan 100%.',
    laymanSkill: {
      skillName: 'Triase Klinis & Rantai Kasus (Clinical Triage & Code Blue)',
      summary: 'Kecepatan kerja meningkat beruntun seiring banyaknya kasus klinis yang tuntas, namun Ujian OSCE Akhir menuntut kelulusan tugas prasyarat.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Setiap kali menyelesaikan satu tugas stase klinis, Mahika memperoleh dorongan akselerasi yang mempercepat pengerjaan tugas berikutnya. Namun, Tugas Akhir Ujian Keterampilan Klinis (OSCE Nasional) memiliki rantai prasyarat mutlak: wajib menuntaskan tugas stase bangsal prasyarat terlebih dahulu sebelum gerbang OSCE dapat dibuka.',
      advantageTitle: 'KEUNGGULAN: AKSELERASI TRIASE BERUNTUN',
      advantageDesc: 'Semakin banyak tugas medis yang berhasil kamu selesaikan, semakin cepat dan tajam kemampuan Mahika menyelesaikan tumpukan tugas berikutnya di atas meja.',
      challengeTitle: 'TANTANGAN: RANTAI TUGAS BERTAHAP (OSCE TERKUNCI PRASYARAT)',
      challengeDesc: 'Kamu tidak bisa langsung mengerjakan Tugas Akhir di akhir semester jika tugas-tugas stase prasyarat di awal semester diabaikan atau terlambat diselesaikan.',
      studentAdvice: 'Periksa bagan prasyarat di Tab 3 Peta Tugas; segera prioritaskan tugas-tugas stase prasyarat sejak minggu pertama agar gerbang menuju Ujian OSCE terbuka tepat waktu di akhir semester.',
    },
  },
  'CHR-09': {
    characterId: 'CHR-09',
    extendedLore:
      'Rendra adalah mahasiswa Ilmu Hukum yang karismatik, pandai bernegosiasi, dan lihai membaca celah aturan di balik lembar berkas perkara. ' +
      'Memiliki kebiasaan membedah dokumen hukum di keheningan malam untuk menemukan argumen pembalik keadaan yang mengejutkan dosen penguji. ' +
      'Namun kecenderungannya mengambil langkah spekulatif risiko tinggi dapat menjebaknya ke dalam posisi tersudut jika perhitungannya meleset.',
    laymanSkill: {
      skillName: 'Celah Hukum & Taruhan Malam (The Devil\'s Court)',
      summary: 'Memanfaatkan celah hukum dan taruhan taktis di malam hari untuk membalikkan posisi akademis, namun membawa risiko etika.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Membaca dokumen hukum di babak Malam melipatgandakan perolehan poin pemahaman pasal hukum dan memberi lonjakan kemajuan tugas secara drastis. Namun memainkan kartu taktik berisiko tinggi dapat memicu penalti etika akademik jika gagal mengimbangi beban pembuktian.',
      advantageTitle: 'KEUNGGULAN: MEMBALIKKAN KEADAAN DI SAAT KRITIS',
      advantageDesc: 'Kemampuan analisis dokumen malam harinya sangat tajam, memungkinkan Rendra mengejar ketertinggalan nilai mata kuliah dalam waktu yang sangat singkat.',
      challengeTitle: 'TANTANGAN: KONSEKUENSI TARUHAN RISIKO TINGGI',
      challengeDesc: 'Mengabaikan kehati-hatian demi mengejar jalan pintas dapat memicu beban reputasi akademik yang mempersulit kelulusan mata kuliah.',
      studentAdvice: 'Manfaatkan kelihaian argumen hukum pada mata kuliah berbobot besar (3-4 SKS), namun pastikan kamu selalu memiliki cadangan energi jika strategi taruhanmu menemui jalan buntu.',
    },
  },
  'CHR-10': {
    characterId: 'CHR-10',
    extendedLore:
      'Rasheed adalah mahasiswa Robotika dan Kecerdasan Buatan yang berhasil memprogram bot asisten AI otonom untuk mendampingi riset laboratoriumnya. ' +
      'Bot AI ciptaannya mampu memproses cicilan dua tugas secara bersamaan di meja belajar, melipatgandakan efisiensi belajarnya. ' +
      'Namun sistem komputasi paralel ini menghasilkan panas tinggi: jika beban daya terlalu diforsir tanpa pendinginan, sirkuit robotikanya konslet dan mengunci tugas untuk sementara waktu.',
    laymanSkill: {
      skillName: 'Asisten AI Dua Tugas Otonom (Dual-Task Autonomous AI)',
      summary: 'Mendelegasikan tugas pendukung ke bot AI secara paralel, namun rentan konslet jika sistem pendingin mengalami panas berlebih (overheat).',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Bot asisten AI secara otomatis mencicil tugas laboratorium yang kompatibel dengan AI saat Rasheed fokus mengerjakan tugas utama. Menyelesaikan teka-teki logika algoritma melipatgandakan kecepatan riset. Namun memacu komputasi tanpa jeda dapat memicu korsleting yang merusak file tugas dan mengunci kartu teknik berbiaya besar selama 2 babak.',
      advantageTitle: 'KEUNGGULAN: PENGERJAAN PARALEL OTOMATIS (DUAL-TASK)',
      advantageDesc: 'Satu-satunya karakter yang dapat memajukan dua tugas sekaligus dalam satu babak permainan berkat bantuan bot AI otonom miliknya.',
      challengeTitle: 'TANTANGAN: RISIKO OVERHEATING & KORSLETIK SISTEM',
      challengeDesc: 'Beban kerja komputasi ekstrem akan menaikkan suhu sistem robotik; jika korslet terjadi, kamu akan kehilangan akses ke kartu-kartu teknik terbaikmu untuk sementara waktu.',
      studentAdvice: 'Seimbangkan antara pengerjaan tugas perangkat keras fisik (No-AI) dan modul algoritma cerdas (AI) agar sirkuit robotikamu tetap dingin dan beroperasi maksimal sepanjang semester.',
    },
  },
  'CHR-11': {
    characterId: 'CHR-11',
    extendedLore:
      'Nindya adalah mahasiswi Arsitektur yang memiliki ketahanan mental sekuat struktur beton bertulang dan sangat disiplin di studio maket. ' +
      'Semakin padat tumpukan gambar denah dan maket di mejanya, semakin teratur dan fokus daya kerjanya berkat ketahanan kompresi bebannya. ' +
      'Meski sangat tangguh, setiap lembar karya arsitekturnya wajib melalui tahap asistensi dosen yang ketat sebelum diizinkan melangkah ke sidang maket akhir.',
    laymanSkill: {
      skillName: 'Ketahanan Beton Studio (Prestressed Resilience)',
      summary: 'Kinerja belajar semakin hemat energi saat tumpukan tugas padat, namun karya studio wajib lolos lembar asistensi dosen bertahap.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Semakin banyak tugas aktif di meja (beban mental tinggi), konsumsi energi per kartu teknik justru semakin hemat (-1 s.d. -2 Energi). Namun Tugas Akhir studio maket terkunci rapat dan baru bisa diajukan setelah seluruh tugas asistensi desain awal disetujui dosen pembimbing.',
      advantageTitle: 'KEUNGGULAN: EFISIENSI TINGGI DI BAWAH TEKANAN BEBAN',
      advantageDesc: 'Ketika mahasiswa lain panik oleh tumpukan tugas, Nindya justru berada dalam kondisi paling efisien untuk menuntaskan pekerjaan studio dengan biaya energi yang sangat murah.',
      challengeTitle: 'TANTANGAN: GERBANG ASISTENSI DOSEN BERTAHAP',
      challengeDesc: 'Kamu tidak bisa mengebut maket akhir dalam semalam jika tahapan lembar asistensi dosen belum diselesaikan satu per satu secara berurutan.',
      studentAdvice: 'Gunakan efisiensi tinggi di pertengahan semester untuk menyelesaikan gambar denah awal, dan segera ajukan lembar asistensi dosen seawal mungkin agar jalan menuju sidang maket akhir terbuka lebar.',
    },
  },
  'CHR-12': {
    characterId: 'CHR-12',
    extendedLore:
      'Pia adalah mahasiswi Kimia Murni yang energik, penuh rasa ingin tahu, dan sangat gemar bereksperimen dengan larutan reagen di laboratorium kimia. ' +
      'Sanggup memicu reaksi berantai ilmiah yang melipatgandakan sintesis senyawa dan pemahaman materi kuliah secara spektakuler. ' +
      'Namun di laboratorium kimia, presisi adalah segalanya: satu takaran reagen yang salah urutan dapat memicu ketidakstabilan reaksi yang menguapkan progres penelitian.',
    laymanSkill: {
      skillName: 'Trifecta Reagen Kimia (Chemical Trifecta)',
      summary: 'Mengkombinasikan tiga elemen studi untuk memicu reaksi pemahaman berantai spektakuler, namun sensitif terhadap kestabilan urutan reaksi.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DALAM PERMAINAN',
      coreMechanicDesc: 'Memainkan kombinasi kartu teknik yang memenuhi formula 3 elemen kimia (Katalis, Reaktan, Pelarut) memicu reaksi berantai yang melipatgandakan perolehan progres tugas hingga 2x lipat. Namun jika urutan formula tidak seimbang, larutan menjadi tidak stabil dan progres babak tersebut dapat menguap.',
      advantageTitle: 'KEUNGGULAN: REAKSI BERANTAI SPEKTAKULER (2X LIPAT PROGRES)',
      advantageDesc: 'Ketika racikan kartu teknikmu tepat sasaran, kamu dapat menyelesaikan tugas laboratorium yang sulit hanya dalam sekejap mata dengan hasil yang sempurna.',
      challengeTitle: 'TANTANGAN: KETIDAKSTABILAN REAKSI LARUTAN',
      challengeDesc: 'Bermain sembarangan tanpa memperhatikan kombinasi elemen kartu teknik dapat menggagalkan eksperimen dan membuang waktu babak percuma.',
      studentAdvice: 'Rencanakan racikan kartu di tanganmu sebelum menekan tombol eksekusi; pastikan kamu mengumpulkan formula reagen yang tepat untuk memicu reaksi kimia berantai yang optimal.',
    },
  },
}
