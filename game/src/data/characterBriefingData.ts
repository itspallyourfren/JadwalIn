import type { CharacterId } from './types'

export interface SpecialReferenceItem {
  formula?: string
  name: string
  buff: string
  debuff: string
  multiplier?: string
}

export interface SpecialReferenceData {
  title: string
  subtitle: string
  items: SpecialReferenceItem[]
}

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
  specialReference?: SpecialReferenceData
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
      'Baterai energinya terisi penuh lewat interaksi sosial nyata—obrolan santai di kantin kampus, diskusi kelompok di kafe, dan canda tawa rekan seangkatan. ' +
      'Namun di balik sifatnya yang supel dan ceria, Raden memiliki kelemahan mendasar: ia sangat sulit belajar sendirian di kamar kos saat larut malam. Keheningan malam justru membuat pikirannya jenuh, konsentrasinya buyar, dan staminanya terkuras jauh lebih cepat.',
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
      'Bhumi adalah mahasiswa Psikologi berjiwa peka yang sering bergulat dengan overthinking eksistensial. Ia tidak menunda tugas karena malas, melainkan akibat kelelahan psikologis memproses dinamika emosinya sendiri. ' +
      'Dengan keilmuan psikologinya, Bhumi memiliki keahlian meregulasi energi psikisnya secara dinamis melalui kartu eksklusif Adapt—mengonversi kepenatan stres menjadi dorongan stamina murni. ' +
      'Namun proses adaptasi kognitif ini menumpuk beban bawah sadar: jika terlalu sering dipaksa berkompromi, jiwanya dapat mengalami Overwhelmed di mana seluruh mekanisme pertahanannya runtuh seketika.',
    laymanSkill: {
      skillName: 'Pikiran Adaptif, Tabungan Cadangan & Beban Kritis (Adaptive Mind & Overwhelmed)',
      summary: 'Selalu menarik kartu ekstra ke-4 Adapt (0 Energi, 1x/cycle) untuk mengundi konversi mandiri per 1 poin Stres, menabung energi ekstra tanpa batas, namun menumpuk Burden yang berisiko memicu Overwhelmed.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT KARTU ADAPT & GACHA MANDIRI PER 1 STRES',
      coreMechanicDesc: 'Di setiap babak, Bhumi selalu menarik kartu eksklusif Adapt (TEK_36, 0 Energi) sebagai kartu ekstra ke-4 di tangannya (3 teknik biasa + 1 Adapt = 4 kartu). Kartu ini hanya bisa dipakai 1x per hari (cycle) dan TIDAK MELEWATI BABAK. Saat dimainkan, SETIAP 1 POIN STRES diundi mandiri: 30% tetap Stres, 25% jadi Energi 1:1, 20% jadi Joy 1:1, 10% jadi Energi 1:2, 5% jadi Joy 2:1, 5% memburuk Stres 1:3, dan 5% JACKPOT jadi Energi 1:6! Jika pasca-Adapt Stres bernilai 1 atau 2, aktif buff Conscious (+15% Pemahaman); jika Stres = 0, aktif buff Subconscious (+20% semua efek stat & progres). Kartu terkunci jika Stres = 0 atau sedang Overwhelmed.',
      advantageTitle: 'KEUNGGULAN: TABUNGAN CADANGAN ENERGI TANPA BATAS (ENERGY RESERVE)',
      advantageDesc: 'Energi hasil konversi Adapt tidak pernah terbuang sia-sia meski melebihi angka 10; kelebihannya otomatis disimpan ke Cadangan Energi (energyReserve) tanpa batas atas dan tidak pernah kedaluwarsa. Cadangan ini otomatis dikonsumsi lebih dulu saat memainkan kartu berbiaya Energi.',
      challengeTitle: 'TANTANGAN KRITIS: TIMBUNAN BURDEN & KELUMPUHAN OVERWHELMED 2 HARI',
      challengeDesc: 'Setiap 1x memainkan Adapt, Bhumi menumpuk 1 s.d. 5 stack Burden secara acak (+0,75% peluang per stack memicu Overwhelmed di awal babak). Jika terkena Overwhelmed (durasi 2 cycle penuh + sisa babak aktif): kartu Adapt TERKUNCI total, seluruh Cadangan Energi HANGUS RESET KE 0, Stres minimum dikunci di 6, Energi maksimum dikunci di 4, Joy maksimum dikunci di 1, serta perolehan Pemahaman dan Progres DIPOTONG -50%!',
      studentAdvice: 'Gunakan Adapt secara bijak saat Stres mulai menumpuk untuk memicu jackpot energi atau buff Conscious. Perhatikan jumlah stack Burden; jangan memaksakan Adapt jika kamu tidak siap menghadapi kelumpuhan Overwhelmed selama 2 hari penuh.',
    },
  },
  'CHR-08': {
    characterId: 'CHR-08',
    extendedLore:
      'Mahika adalah mahasiswi Pendidikan Dokter dengan etos kerja klinis luar biasa dan kapasitas belajar maraton yang disegani di bangsal rumah sakit. ' +
      'Ia mampu memprioritaskan pasien dan kasus medis secara metodis melalui sistem Triage, serta memperoleh rasa percaya diri permanen (Veni, Vidi, Vici) setiap kali menuntaskan suatu laporan stase klinis. ' +
      'Namun tubuh manusia memiliki batasan biologis mutlak: Mahika tidak tahan dipaksa bekerja di bawah stres puncak (10 Stres). Jika tanda-tanda kritis diabaikan, tubuhnya mogok total dan masuk ke status darurat Code Blue.',
    laymanSkill: {
      skillName: 'Triase Klinis, Rantai Prasyarat & Kode Biru (Clinical Triage & Code Blue)',
      summary: 'Progres melonjak saat deadline mendekat (+15%/+30%/+45%), bonus stat permanen per tugas tuntas, haram kumpul nekat (tanpa Aturan 85%), dan 5 stack Kritis memicu fase darurat Code Blue.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT PASIF TRIASE & VENI VIDI VICI',
      coreMechanicDesc: 'Durasi deadline tugas dibagi 3 bagian rata: 1/3 awal (+15% progres), 1/3 tengah (+30% progres), dan 1/3 akhir/sangat mepet (+45% progres!). Setiap 1 tugas tuntas memberi bonus permanen +3% Pemahaman dan +4% Progres pengerjaan tanpa batas maksimal. Jika memiliki 0 stack Critical, pemulihan Energi saat istirahat mendapat bonus +50%. Mahika DILARANG KERAS menggunakan Aturan 85% Kumpul Nekat; seluruh 24 tugas wajib diselesaikan 100% penuh untuk membuka Tugas Akhir tunggal: Ujian Praktik OSCE Nasional (120 Paham & 260 Progres).',
      advantageTitle: 'KEUNGGULAN: AKSELERASI DEADLINE & PERTUMBUHAN STAT PERMANEN',
      advantageDesc: 'Semakin mendekati batas akhir pengumpulan dan semakin banyak tugas klinis yang telah kamu selesaikan, daya kerja Mahika melonjak berlipat ganda. Tugas-tugas dengan target progres raksasa dapat dituntaskan secara kilat saat pasif Triase dan Veni Vidi Vici telah terkumpul banyak.',
      challengeTitle: 'TANTANGAN KRITIS: STACK CRITICAL, KODE BIRU (CODE BLUE) & KARTU REVIVAL',
      challengeDesc: 'Setiap babak di mana Stres mencapai angka 10, Mahika mendapat +1 stack Critical (-20% efektivitas pemulihan istirahat per stack). Saat mencapai 5 stack, di babak berikutnya Mahika masuk ke fase darurat Code Blue: Energi dan Joy DIKUNCI DI 1, tangan kosong (tanpa kartu biasa) dan dilarang reroll, istirahat 100% memunculkan Spaced Out (0 efek pemulihan!), serta tiap babak menambah +1 Stres. Satu-satunya jalan keluar adalah peluang 50% menarik kartu eksklusif Revival (TEK_37, 1 Energi: -6 Stres, -1 Joy, reset Critical ke 0, namun langsung melompati sisa babak ke Pagi hari berikutnya dengan 0 Energi!).',
      studentAdvice: 'Jangan pernah biarkan Stres menyentuh angka 10! Manfaatkan bonus istirahat +50% saat 0 Critical untuk menjaga pikiran tetap dingin. Selesaikan tugas-tugas stase prasyarat sedini mungkin agar gerbang Ujian OSCE Nasional terbuka sebelum semester berakhir.',
    },
  },
  'CHR-09': {
    characterId: 'CHR-09',
    extendedLore:
      'Rendra adalah mahasiswa Ilmu Hukum yang karismatik, cerdik, dan haus akan sensasi risiko tinggi. Ia menganggap perkuliahan seperti papan catur peradilan di mana aturan formal dapat ditekuk untuk meraih kemenangan mutlak. ' +
      'Rendra memiliki kapasitas intelektual yang sangat luas—batas pemahaman mata kuliahnya dapat ditembus hingga 200 poin. ' +
      'Namun kecanduannya bertaruh malam lewat kartu misterius The Devil Himself mengikatnya pada sidang malam The Court: sebuah pengadilan kartu tarot yang dapat menganugerahkannya berkah kebebasan tanpa batas (Carpe Diem) atau hukuman peradilan mutlak (Judgement).',
    laymanSkill: {
      skillName: 'The Joker, 28 Efek Iblis & Sidang Malam (The Court & Tarot)',
      summary: 'Batas pemahaman matkul ekspansi 200 poin, peluang 30% kartu disamarkan jadi The Devil Himself gratis (0 Energi, 50:50), menumpuk stack Devil untuk memicu sidang malam The Court (7 Tarot, Carpe Diem vs Judgement).',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT THE JOKER (PENYAMARAN 0 ENERGI)',
      coreMechanicDesc: 'Deck awal Rendra berisi 5 teknik biasa + 1 kartu eksklusif The Devil Himself (TEK_38). Batas Pemahaman per matkul mencapai 200 poin (selaras dengan Tugas Akhir 140/140/190 poin). Di babak reguler, ada 30% peluang kartu di tangan tampil sebagai The Devil Himself berbiaya 0 Energi (Gratis!). Kartu ini memiliki peluang 50:50: separuh waktu adalah kartu teknik biasa yang disamarkan menjadi 0 Energi, dan separuh waktu adalah kartu Devil asli dengan 1 dari 28 efek rahasia (Positif, Netral, atau Negatif).',
      advantageTitle: 'KEUNGGULAN: BERKAH CARPE DIEM (ENERGI 10 TANPA BATAS & JOY 2X)',
      advantageDesc: 'Jika memenangkan sidang malam The Court, Rendra memperoleh buff Carpe Diem selama 1 hari penuh berikutnya: Energi dikunci di angka 10 dan tidak pernah berkurang (infinite energy), peningkatan Joy dikali 2x lipat, cipratan Progres +30% ke 2 tugas lain, cipratan Pemahaman +50% ke 4 matkul lain, dan Beban Mental diabaikan menjadi 0!',
      challengeTitle: 'TANTANGAN KRITIS: AKUMULASI STACK DEVIL & HUKUMAN JUDGEMENT',
      challengeDesc: 'Setiap memainkan kartu teknik biasa, Rendra mendapat +1 stack Devil (+1,5% peluang per stack memicu The Court di babak Malam). Di The Court, Rendra wajib memilih 1 dari 5 kartu tertutup berbiaya 0 Energi dari 7 Varian Tarot (The Fool, High Priestess, Wheel of Fortune, Justice, Hanged Man, Hermit, Death). Jika salah memilih kartu Devil Negatif/Kosong, Rendra dijatuhi debuff Judgement selama 1 hari penuh: keesokan paginya Energi langsung 0, regenerasi energi & Joy dipotong -50%, peningkatan stres naik 2x lipat (+100%), serta perolehan Pemahaman dan Progres dipotong drastis -70%!',
      studentAdvice: 'Manfaatkan kartu penyamaran 0 Energi untuk menghemat stamina di siang hari. Hitung persentase stack Devil dengan cermat sebelum memasuki babak Malam. Jika The Court terpicu, pelajari pola probabilitas varian Tarot yang sedang berlangsung agar tidak terjerumus ke dalam hukuman Judgement.',
    },
    specialReference: {
      title: '7 VARIAN TAROT SIDANG MALAM (THE COURT)',
      subtitle: 'Peluang Seimbang 1/7 Saat Sidang Malam Terpicu',
      items: [
        {
          formula: 'Tarot 1/7',
          name: 'The Fool (Pengali 3x Lipat)',
          buff: 'Pilih 1 kartu Teknik asli di antara 4 kartu Devil: Aktifkan Carpe Diem (1 hari: Energi 10 tak terbatas, Joy x2, splash +30% prog & +50% paham, beban mental 0).',
          debuff: 'Pilih 4 kartu Devil Negatif: Seluruh penalti buruk dikali 3x lipat dan aktifkan debuff Judgement (Energi pagi 0, regen -50%, stres x2, paham & prog -70%).',
        },
        {
          formula: 'Tarot 2/7',
          name: 'The High Priestess (Pengali 2x / 3x)',
          buff: 'Pilih kartu Teknik asli (2x) atau 1 kartu Devil Positif (3x lipat efek): Mengaktifkan buff Carpe Diem.',
          debuff: 'Pilih 3 kartu Devil Negatif: Efek penalti dikali 2x lipat dan mengaktifkan debuff Judgement.',
        },
        {
          formula: 'Tarot 3/7',
          name: 'Wheel of Fortune (Pengali 4x Lipat)',
          buff: 'Pilih 1 kartu Teknik asli yang benar: Efek teknik dilipatgandakan 4x lipat dan mengaktifkan Carpe Diem!',
          debuff: 'Pilih 4 kartu Devil Kosong: Tidak ada efek instan apa pun, namun langsung dijatuhi debuff Judgement.',
        },
        {
          formula: 'Tarot 4/7',
          name: 'Justice (Pengali Acak 1x s.d. 4x)',
          buff: '3 dari 5 kartu adalah Teknik asli: Efek kartu dilipatgandakan secara acak antara 1x sampai 4x lipat.',
          debuff: '2 dari 5 kartu adalah Devil Netral. Varian ini murni adil: BEBAS dari risiko debuff Judgement!',
        },
        {
          formula: 'Tarot 5/7',
          name: 'The Hanged Man (Pengali 2x Lipat)',
          buff: '1 kartu Teknik asli berlipat ganda 2x lipat dan mengaktifkan Carpe Diem.',
          debuff: '4 kartu adalah Devil Netral (efek netral dikali 2x lipat). Varian ini BEBAS dari debuff Judgement!',
        },
        {
          formula: 'Tarot 6/7',
          name: 'The Hermit (Pengali 2x Lipat)',
          buff: '3 kartu Devil Positif dan 1 kartu Teknik asli (efek dikali 2x lipat; Teknik memicu Carpe Diem).',
          debuff: 'Hanya 1 kartu Devil Negatif (jika terpilih, penalti dikali 2x lipat dan memicu Judgement).',
        },
        {
          formula: 'Tarot 7/7',
          name: 'Death (Pengali 2x — Vonis Mutlak)',
          buff: 'Tidak ada berkah kartu teknik; seluruh 5 kartu adalah The Devil Himself berefek Negatif!',
          debuff: 'Semua efek penalti buruk dikali 2x lipat dan memilih yang mana pun PASTI memberikan debuff Judgement!',
        },
      ],
    },
  },
  'CHR-10': {
    characterId: 'CHR-10',
    extendedLore:
      'Rasheed adalah mahasiswa Rekayasa Robotika dan AI bertipe inovator independen yang merancang bot asisten AI otonom (Co-Pilot) di server lokal kosnya. ' +
      'Bot AI ini bekerja mendampinginya di meja belajar, secara mandiri memproses kalkulasi dan kode tugas komputasi di latar belakang tanpa menguras energi fisik Rasheed. ' +
      'Namun algoritma pembelajaran mesin rentan mengalami penurunan akurasi (drift) dan anomali server. Jika Rasheed menunda pemeliharaan sistem, galat-galat teknis akan menumpuk di baki status dan memaksanya melakukan sesi debugging Sudoku 6x6.',
    laymanSkill: {
      skillName: 'Asisten AI Sub-Agen Otonom & Sudoku Debugging (Co-Pilot AI)',
      summary: 'Meja belajar 2 slot (Slot 1 Manual & Slot 2 Bot AI Otonom), AI otomatis menambah +8–15 Progres & +8–20 Pemahaman per babak tanpa energi, tugas AI bebas Beban Mental, splash progress +10%–15%, dengan risiko isu acak dan perbaikan Sudoku 6x6 (1 babak).',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT DUAL-TASK MEJA & SPLASH PROGRESS LINIER',
      coreMechanicDesc: 'Meja belajar Rasheed memiliki 2 slot khusus: Slot 1 dikerjakan manual oleh Rasheed, dan Slot 2 dikerjakan otomatis oleh bot AI. Tugas berlabel [AI] (koding, simulasi numerik, dataset) dapat dipasang di Slot AI, sedangkan tugas [No-AI] (solder fisik, etika komputasi) wajib manual di Slot 1. Setiap pergantian babak (Pagi ➔ Siang ➔ Sore ➔ Malam), tugas di Slot AI otomatis memperoleh +8 s.d. +15 Progres dan +8 s.d. +20 Pemahaman tanpa memotong Energi! Tugas di Slot AI juga dikecualikan dari kalkulasi Beban Mental. Setiap sub-tugas kecil yang tuntas memberikan cipratan Splash Progress +10%–15% ke tugas besar/TA induknya. Rasheed kebal terhadap Event Prompt AI (EVT_01) dan War Perpus (EVT_04).',
      advantageTitle: 'KEUNGGULAN: PENGERJAAN PARALEL OTOMATIS & EFISIENSI ENERGI TERTINGGI',
      advantageDesc: 'Satu-satunya karakter yang dapat memajukan dua tugas sekaligus dalam satu babak secara simultan. Karena bot AI mencicil tugas komputasi tanpa biaya energi, Rasheed dapat mengalokasikan seluruh energimya untuk menghadiri perkuliahan atau istirahat santai.',
      challengeTitle: 'TANTANGAN KRITIS: 4 ISU DIAGNOSTIK AI & PERBAIKAN SUDOKU 6X6',
      challengeDesc: 'Setiap babak AI bekerja, risiko Drift bertambah acak +1%–5% sebagai peluang gangguan. Jika terpicu, muncul 4 variasi isu acak: (1) 🧠 Halusinasi AI (risiko progres mundur -2 s.d. -4), (2) 🌐 API Error (AI mogok 0 progres), (3) ⚡ Low Performance (kecepatan AI dipotong -50%), atau (4) 🔌 Disconnect (pemahaman AI menjadi 0). Isu yang ditunda ("Benerin Nanti") akan menumpuk di Baki Debuff dan menambah jumlah sel kosong (blanks) Sudoku. Jika Drift mencapai 100% (Kernel Crash), AI mati total dan wajib didebug. Menyelesaikan Sudoku 6x6 (didukung 3x Hint Debugger) hanya memakan waktu 1 BABAK (bukan 1 hari lagi!), menghapus seluruh isu aktif, me-reset Drift ke 0%, dan memberi hadiah -2 Stres, +1 Joy, serta +15 Pemahaman AI!',
      studentAdvice: 'Selalu pasang tugas [AI] di Slot 2 agar bot bekerja optimal setiap babak. Jika muncul 1 atau 2 isu ringan, kamu bisa menundanya sejenak jika deadline tugas manual sedang mendesak. Begitu ada waktu luang di babak Siang atau Sore, luangkan 1 babak untuk menyelesaikan Sudoku agar bot kembali ke performa puncak dan stresmu berkurang.',
    },
  },
  'CHR-11': {
    characterId: 'CHR-11',
    extendedLore:
      'Nindya adalah mahasiswi Arsitektur berdaya tahan luar biasa yang ditempa oleh kerasnya malam-malam studio gambar dan asistensi dosen yang tanpa kompromi. ' +
      'Karakteristik mentalnya seperti beton pratekan (prestressed concrete): semakin berat beban tugas yang menumpuk di mejanya, struktur kinerjanya justru semakin padat, fokus, dan hemat energi. ' +
      'Namun dunia arsitektur memiliki hukum baku: tidak ada gambar kerja yang boleh dieksekusi sebelum tahap dasar disetujui, dan setiap desain wajib lolos meja asistensi dosen sebelum boleh dituntaskan 100%.',
    laymanSkill: {
      skillName: 'Ketahanan Beton Studio, Asistensi Dosen 70% & Karantina (Prestressed Resilience)',
      summary: 'Kinerja makin hemat dan kencang saat beban tugas menumpuk (diskon -1 Energi & +50% progres), wajib tuntaskan 4 tugas kecil di awal (Scale Lock), asistensi dosen wajib di progres 70% (peluang ACC berbasis pemahaman vs coret merah -20% & +2 Stres), serta karantina studio tiap akhir chapter.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT PRESTRESSED RESILIENCE & SCALE LOCK',
      coreMechanicDesc: 'Di awal semester, Nindya dibekali 4 tugas kecil studio dasar (Cycle 1–4). Selama masih ada tugas kecil yang belum selesai, SELURUH TUGAS SEDANG, BESAR, DAN TA DI LACI TUGAS TERKUNCI (Scale Lock). Nindya wajib menyelesaikan ke-4 tugas kecil ini terlebih dahulu! Namun saat tugas mulai menumpuk di meja: jika Beban Mental >= 4, progres kartu naik +25%; jika Beban Mental >= 6, biaya seluruh kartu teknik mendapat diskon -1 Energi dan bonus progres melonjak menjadi +50%! (Peringatan: jika Stres >= 8 saat Beban >= 6, tangan Nindya kram Drafting Fatigue dan kartu dibatasi hanya 2 per babak selama 2 babak).',
      advantageTitle: 'KEUNGGULAN: EFISIENSI EKSTREM DI BAWAH TEKANAN BEBAN (DISKON -1 ENERGI)',
      advantageDesc: 'Ketika karakter lain kewalahan oleh tumpukan tugas, Nindya justru berada dalam kondisi paling prima. Dengan menjaga minimal 3 tugas aktif di meja (Beban Mental >= 6), seluruh kartu teknik menjadi sangat murah (-1 Energi) dan progres melonjak 1.5x lipat (+50%).',
      challengeTitle: 'TANTANGAN KRITIS: ASISTENSI DOSEN 70% (ACC DINAMIS VS CORET MERAH)',
      challengeDesc: 'Tugas arsitektur TIDAK BISA LANGSUNG 100% DIKUMPULKAN. Saat progres mencapai >= 70%, pengerjaan terkunci dan tombol di meja berubah menjadi "Ajukan Asistensi Dosen". Peluang ACC dihitung dinamis: min(95%, 40% + 0.5 x Pemahaman Matkul). Contoh: Pemahaman 0 = 40% ACC; Pemahaman 40 = 60% ACC; Pemahaman 100 = 90% ACC. Jika ACC Dosen: tugas disetujui untuk dilanjutkan hingga 100% penuh. Jika Coret Merah (Ditolak): progres dipotong mundur -20% dan Nindya mendapat penalti +2 Stres! Selain itu, pada Cycle 4, 8, 12, 16 Nindya otomatis masuk mode Karantina Studio seharian (kartu 0 Energi & +40% progres, tapi dilarang istirahat), disusul Studio Hangover keesokan paginya (Energi dikunci 2, Joy -2).',
      studentAdvice: 'Tuntaskan 4 tugas kecil studio di awal semester secepat mungkin untuk membuka gerbang tugas besar. Tingkatkan Poin Pemahaman mata kuliah setinggi mungkin (di atas 80–100 poin) sebelum mengajukan asistensi pada progres 70% agar terhindar dari mimpi buruk coret merah dosen pembimbing!',
    },
  },
  'CHR-12': {
    characterId: 'CHR-12',
    extendedLore:
      'Pia adalah mahasiswi Kimia Murni yang cerdas, antusias, dan memiliki rasa ingin tahu tak terbatas terhadap stoikiometri reaksi molekuler. Baginya, ritme kehidupan perkuliahan mirip dengan interaksi reagen di dalam tabung reaksi kimia. ' +
      'Di setiap awal babak Chapter baru (Cycle 1, 5, 9, 13), Pia meracik formulasi dari 3 botol reagen laboratorium: Proton Asam Kuat [H⁺] (Kecepatan Progres), Basa Hidroksida [OH⁻] (Stabilitas Energi & Stres), dan Katalis Organologam [Cat] (Pemahaman Teori & Joy). ' +
      'Kombinasi 3 reagen ini memicu salah satu dari 10 Reaksi Kimia Nyata yang aktif memberikan efek laboratoris selama 4 hari penuh!',
    laymanSkill: {
      skillName: 'Trifecta Reagen Kimia Laboratorium (10 Real Chemical Reactions — Invoker System)',
      summary: 'Setiap awal Chapter (Cycle 1, 5, 9, 13) wajib meracik formulasi dari 3 botol reagen [H⁺], [OH⁻], [Cat] yang menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris dengan kombinasi buff laboratorium dan risiko reaksi terukur selama 4 cycle.',
      coreMechanicTitle: 'CARA KERJA EKSPLISIT SISTEM INVOKER REAGEN KIMIA',
      coreMechanicDesc: 'Di awal setiap Chapter, muncul pop-up lembar praktikum untuk memilih 3 reagen dari botol [H⁺], [OH⁻], dan [Cat]. Formula yang diracik menghasilkan 1 dari 10 reaksi kimia nyata dalam bahasa Inggris yang langsung aktif selama 4 hari (1 Chapter). Pemain bebas memilih kembali kombinasi yang sama di chapter berikutnya. Setiap reaksi kimia memberikan dorongan laboratorium dahsyat (buff) sekaligus efek samping reaksi (debuff) yang harus diantisipasi.',
      advantageTitle: 'KEUNGGULAN: FLEKSIBILITAS TAKTIS 10 VARIASI REAKSI LABORATORIUM',
      advantageDesc: 'Kamu dapat menyesuaikan racikan kimia dengan kebutuhan semester saat itu: racik reaksi asam kencang saat tumpukan deadline mepet, racik garam penyangga saat butuh pemulihan stamina dan ketenangan pikiran, atau racik polimerisasi katalis saat perlu mendongkrak pemahaman materi kuliah secara masif.',
      challengeTitle: 'TANTANGAN KRITIS: EFEK SAMPING REAKSI KIMIA (KOROSIF, VISKOSITAS & DROP MALAM)',
      challengeDesc: 'Tidak ada reaksi kimia tanpa konsekuensi termodinamika! Larutan asam super cepat seperti Piranha Solution akan mengikis mental (+2 Stres tiap kartu), larutan penyangga garam dapat membatasi ambang batas pemahaman matkul di angka 70, dan larutan flokulasi dapat membatasi tanganmu hanya 2 kartu saja. Pemain wajib membaca efek samping reaksi sebelum meracik botol reagen di awal Chapter.',
      studentAdvice: 'Pelajari tabel 10 reaksi kimia di bawah ini secara saksama. Di Chapter 1, gunakan reaksi seimbang atau penambah pemahaman; di Chapter 2 dan 3, sesuaikan dengan kepadatan tugas; dan di Chapter 4 menjelang akhir semester, pilih reaksi yang mempercepat pengerjaan Tugas Akhir atau menjaga energimu tetap stabil.',
    },
    specialReference: {
      title: 'MATRIKS 10 REAKSI KIMIA LABORATORIUM (INVOKER SYSTEM)',
      subtitle: 'Dirumuskan di Awal Chapter 1, 2, 3, & 4 (Durasi 4 Hari)',
      items: [
        {
          formula: '[H⁺][H⁺][H⁺]',
          name: 'Piranha Solution',
          buff: '+60% Progres Pengerjaan pada seluruh kartu teknik belajar.',
          debuff: 'Korosif: +2 Stres setiap kali memainkan kartu teknik belajar.',
        },
        {
          formula: '[OH⁻][OH⁻][OH⁻]',
          name: 'Phosphate-Buffered Saline',
          buff: 'Stres tidak bisa melebihi angka 5; pemulihan aksi istirahat +50%.',
          debuff: 'Hiporeaktif: Tekanan deadline hilang, progres dipotong -30%.',
        },
        {
          formula: '[Cat][Cat][Cat]',
          name: 'Ziegler-Natta Polymerization',
          buff: '+50% Poin Pemahaman di seluruh matkul; +2 Joy.',
          debuff: 'Overload Kognitif: Biaya seluruh kartu teknik bertambah +1 Energi.',
        },
        {
          formula: '[H⁺][H⁺][OH⁻]',
          name: 'Acidic Titration Curve',
          buff: '+35% Progres dan diskon -1 Biaya Energi pada babak Pagi & Siang.',
          debuff: 'Penurunan Stamina Malam: Drop kelelahan fisik -2 Joy setiap babak Malam.',
        },
        {
          formula: '[H⁺][H⁺][Cat]',
          name: 'Fischer Esterification',
          buff: 'Jika 1 tugas tuntas, surplus progres menciprat (splash) +30% ke seluruh tugas di meja.',
          debuff: 'Kalor Eksotermik: +1 Stres setiap kali cipratan (splash) terpicu.',
        },
        {
          formula: '[OH⁻][OH⁻][H⁺]',
          name: 'Alkaline Buffer Salt',
          buff: 'Biaya Energi kartu teknik tidak pernah melebihi 1 Energi (cap maksimal 1 E).',
          debuff: 'Saturasi Pemahaman: Poin pemahaman maksimal tertahan dan dikunci di angka 70 per matkul.',
        },
        {
          formula: '[OH⁻][OH⁻][Cat]',
          name: 'Hydroxide Flocculation',
          buff: 'Aksi istirahat memulihkan stat 2x lipat (+100%) dan mereduksi -3 Stres.',
          debuff: 'Viskositas Kental: Opsi kartu di tangan dibatasi hanya 2 kartu saja.',
        },
        {
          formula: '[Cat][Cat][H⁺]',
          name: 'Grignard Reagent Synthesis',
          buff: 'Setiap tugas tuntas memberi +1 kuota Reroll permanen & +15 Pemahaman acak.',
          debuff: 'Reaktif Udara: Jika ada tugas dengan deadline ≤ 4 babak, Joy dikunci di angka 1.',
        },
        {
          formula: '[Cat][Cat][OH⁻]',
          name: 'Fractional Crystallization',
          buff: 'Setiap Pemahaman naik, otomatis menambah +10 Progres gratis ke tugas terkait.',
          debuff: 'Lab Tutup Malam: Dilarang memainkan kartu teknik pada babak Malam.',
        },
        {
          formula: '[H⁺][OH⁻][Cat]',
          name: "Le Chatelier's Dynamic Equilibrium",
          buff: '+15% Progres, +15% Pemahaman, dan +1 Cadangan Energi tiap Pagi.',
          debuff: 'Sensitif Tekanan: Jika Stres menyentuh angka 8, seluruh buff padam untuk sisa Chapter.',
        },
      ],
    },
  },
}
