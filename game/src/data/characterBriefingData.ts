import type { CharacterId } from './types'

export interface SpecialReferenceItem {
  formula?: string
  name: string
  positiveEffect: string
  negativeEffect: string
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
  'CHR-13': { primary: '#52525B', badgeBg: 'bg-[#F4F4F5]', badgeText: 'text-[#27272A]', photoBg: 'bg-[#FAFAFA]' },
  'CHR-14': { primary: '#EA580C', badgeBg: 'bg-[#FFEDD5]', badgeText: 'text-[#C2410C]', photoBg: 'bg-[#FFF7ED]' },
  'CHR-15': { primary: '#15803D', badgeBg: 'bg-[#DCFCE7]', badgeText: 'text-[#166534]', photoBg: 'bg-[#F0FDF4]' },
  // Varian Baru (Preview)
  'CHR-16': { primary: '#0284C7', badgeBg: 'bg-[#E0F2FE]', badgeText: 'text-[#0369A1]', photoBg: 'bg-[#F0F9FF]' },
  'CHR-17': { primary: '#DB2777', badgeBg: 'bg-[#FCE7F3]', badgeText: 'text-[#9D174D]', photoBg: 'bg-[#FDF2F8]' },
  'CHR-18': { primary: '#7C3AED', badgeBg: 'bg-[#EDE9FE]', badgeText: 'text-[#5B21B6]', photoBg: 'bg-[#F5F3FF]' },
  'CHR-19': { primary: '#D97706', badgeBg: 'bg-[#FEF3C7]', badgeText: 'text-[#92400E]', photoBg: 'bg-[#FFFBEB]' },
  'CHR-20': { primary: '#16A34A', badgeBg: 'bg-[#DCFCE7]', badgeText: 'text-[#15803D]', photoBg: 'bg-[#F0FDF4]' },
  'CHR-21': { primary: '#4F46E5', badgeBg: 'bg-[#EEF2FF]', badgeText: 'text-[#3730A3]', photoBg: 'bg-[#F8FAFC]' },
  'CHR-22': { primary: '#C26724', badgeBg: 'bg-[#FFEDD5]', badgeText: 'text-[#9A3412]', photoBg: 'bg-[#FFF7ED]' },
  'CHR-23': { primary: '#06B6D4', badgeBg: 'bg-[#CFFAFE]', badgeText: 'text-[#0E7490]', photoBg: 'bg-[#ECFEFF]' },
  'CHR-24': { primary: '#2563EB', badgeBg: 'bg-[#DBEAFE]', badgeText: 'text-[#1E40AF]', photoBg: 'bg-[#EFF6FF]' },
}

export const CHARACTER_BRIEFINGS: Partial<Record<CharacterId, CharacterBriefingInfo>> = {
  'CHR-01': {
    characterId: 'CHR-01',
    extendedLore:
      'Raden adalah anak sulung dari keluarga besar yang menjadi tumpuan harapan orang tuanya. Adik-adiknya sangat menyayanginya, terutama adik pertamanya, Rangga, yang memandang Raden sebagai sosok panutan hidup yang luar biasa. ' +
      'Di kampus, Raden adalah mahasiswa Humas yang supel dan aktif berorganisasi. Namun di balik sifatnya yang ramah, ia memikul beban psikologis anak sulung: ia overthinker, perfeksionis, dan cemas berlebih jika rencananya meleset karena takut mengecewakan adik-adiknya. ' +
      'Dalam pergaulan kampus, Raden memiliki hubungan yang sangat dekat dengan Divan—tempat ia belajar meredakan kecemasan lewat obrolan reflektif—serta sering berbagi keluh kesah dan saling menguatkan beban pikiran bersama Bhumi.',
    laymanSkill: {
      skillName: 'Jiwa Sosial & Resonansi Komunitas (Social Butterfly)',
      summary: 'Mengisi kegembiraan mental saat berinteraksi sosial, namun staminanya cepat anjlok jika memaksakan diri belajar larut malam.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Setiap mengambil aksi istirahat bertema sosial (seperti nongkrong di kantin atau main bareng teman), Raden mendapat bonus pasif +2 Joy ekstra di atas nilai istirahat normal. Namun pada babak Malam, seluruh kartu teknik belajar yang dimainkan otomatis memakan biaya +1 Energi lebih banyak.',
      advantageTitle: 'KEUNGGULAN: STABILITAS SUASANA HATI PRIMA (BONUS JOY)',
      advantageDesc: 'Dengan bonus +2 Joy setiap rehat sosial, kamu sangat mudah menjaga tingkat Joy di atas 7 yang memicu kondisi Percaya Diri untuk mendongkrak peluang perolehan nilai A pada mata kuliah.',
      challengeTitle: 'TANTANGAN UTAMA: BOROS ENERGI DI MALAM HARI (+1 ENERGI)',
      challengeDesc: 'Belajar di babak Malam sangat tidak efisien. Hindari menumpuk tugas untuk dikerjakan saat larut malam karena energimu akan terkuras dua kali lebih cepat.',
      studentAdvice: 'Gunakan babak Pagi, Siang, dan Sore untuk fokus kuliah dan mengerjakan tugas. Ketika babak Malam tiba, gunakan untuk istirahat santai atau tidur lelap guna menyegarkan energi penuh untuk keesokan harinya.',
    },
  },
  'CHR-02': {
    characterId: 'CHR-02',
    extendedLore:
      'Nirmala adalah mahasiswi Sastra Indonesia yang kontemplatif dan sebenarnya sangat suka menyendiri. ' +
      'Ia memiliki seorang kakak kandung yang sangat ia kagumi, namun keduanya sudah jarang bertemu sejak sang kakak memutuskan tinggal mandiri. Kerinduan dan kekaguman itu kerap Nirmala tuangkan ke dalam bait-bait puisi dan esai reflektif yang ia tulis dalam hening. ' +
      'Dalam bertutur kata, Nirmala sangat sopan, halus, dan menghargai orang lain. Di lingkungan kampus, Nirmala menemukan kenyamanan berteman bersama Celyn yang selalu ceria menghidupkan suasana serta Mahika yang hangat dan penuh perhatian.',
    laymanSkill: {
      skillName: 'Daya Cipta Jam Larut (Nocturnal Muse)',
      summary: 'Produktivitas melonjak drastis sebesar +75% pada malam hari, namun mengawali pagi hari dengan langkah gontai dan pilihan aksi terbatas.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Pada babak Malam, seluruh perolehan Progres Tugas dan Poin Pemahaman Materi dari kartu teknik belajar berlipat ganda 1.75 kali lipat (+75%). Sebaliknya pada babak Pagi, pilihan kartu di tangan berkurang 1 kartu (hanya 2 pilihan kartu), dan pemulihan stamina dari istirahat pagi terpotong separuh.',
      advantageTitle: 'KEUNGGULAN: AKSELERASI MALAM DAHSYAT (1.75 KALI LIPAT)',
      advantageDesc: 'Malam adalah waktu emasmu. Tugas-tugas skala Besar dan Tugas Akhir yang membutuhkan progres masif dapat dicicil dan dituntaskan dengan kecepatan luar biasa hanya dalam beberapa babak malam.',
      challengeTitle: 'TANTANGAN UTAMA: LESU DI PAGI HARI (-1 PILIHAN KARTU & REHAT TERPANGKAS)',
      challengeDesc: 'Pagi hari adalah titik terlemah Nirmala. Pilihan kartu yang hanya 2 membatasi opsi taktis, dan mengambil istirahat pagi hanya menghasilkan separuh energi.',
      studentAdvice: 'Jangan memaksakan diri mengejar banyak hal di babak Pagi. Hadiri kuliah wajib pagi hari dengan tenang, simpan cadangan energimu di siang atau sore hari, lalu kerahkan seluruh kartu teknik terbaikmu saat babak Malam tiba.',
    },
  },
  'CHR-03': {
    characterId: 'CHR-03',
    extendedLore:
      'Celyn adalah mahasiswi Desain Komunikasi Visual yang asik, seru, gaul, dan penuh energi positif. ' +
      'Sejak kecil ia sudah jatuh cinta pada dunia menggambar. Ia sempat menghadapi stigma sinis dari sekitarnya bahwa menekuni seni tidak akan pernah menghasilkan masa depan menjanjikan. Celyn memahami realitas itu, namun ia memilih bersikap tegas: "So what? Ini hidup gue dan seni adalah passion gue!" ' +
      'Gaya bicaranya khas anak muda gaul yang mencampurkan bahasa Indonesia dan istilah santai Inggris. Di kampus, Celyn menjadi sahabat karib yang sangat dekat dengan Mahika, Nirmala, dan Nindya, selalu siap memberi semangat di studio maupun saat nongkrong.',
    laymanSkill: {
      skillName: 'Sentuhan Perfeksionis (Perfectionist Touch)',
      summary: 'Mampu memoles tugas hingga melampaui 100% untuk mendongkrak nilai akhir, namun anti jalan pintas dan rentan tertekan target besar.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Celyn dapat terus mengerjakan tugas melampaui 100% hingga mencapai batas maksimal 120%. Kelebihan progres ini menaikkan indeks kelulusan dan memberi bonus kuota Cari Ide Lain. Namun, Celyn dilarang menggunakan Aturan 85% Kumpul Nekat (seluruh tugas wajib tuntas 100%), dan memainkan kartu dengan target progres di atas 10 poin memicu +1 Stres.',
      advantageTitle: 'KEUNGGULAN: KAPASITAS KARYA PARIPURNA (HINGGA 120%)',
      advantageDesc: 'Tugas yang dipoles hingga 120% memberikan jaminan nilai huruf tertinggi (Grade A) dan memberi tambahan kuota Cari Ide Lain untuk mencari kartu teknik yang kamu inginkan.',
      challengeTitle: 'TANTANGAN UTAMA: PANTANG SETENGAH JADI & RENTAN STRES (>10 PROGRES)',
      challengeDesc: 'Tidak ada jalan keluar darurat saat batas waktu mepet; seluruh tugas wajib diselesaikan 100% penuh. Memainkan kartu teknik agresif dengan progres besar juga akan langsung menaikkan beban stres.',
      studentAdvice: 'Gunakan strategi mencicil bertahap menggunakan kartu teknik skala kecil hingga sedang. Hindari menunda pekerjaan hingga babak akhir agar kamu tidak terjebak deadline tanpa bisa memakai Aturan 85% Kumpul Nekat.',
    },
  },
  'CHR-04': {
    characterId: 'CHR-04',
    extendedLore:
      'Fabian berasal dari keluarga berada yang terpandang namun kental dengan nilai-nilai kultural Sunda. Pemuda ini sangat menyukai uang, bisnis, dan peluang perputaran modal. ' +
      'Kepribadiannya memiliki keunikan kontras: dalam keseharian ia senang berbicara santai mencampurkan bahasa Indonesia dan celetukan Sunda yang blak-blakan, namun begitu situasi beralih ke ranah profesional, presentasi, atau negosiasi bisnis, gaya bicaranya berubah total menjadi sangat terstruktur, lugas, dan berkelas. ' +
      'Di kampus, Fabian merupakan rival berat dari Rendra dalam memperebutkan prestasi dan pengaruh; kendati sering bersitegang argumen, jauh di lubuk hatinya Fabian menganggap Rendra sebagai sahabat sejati yang paling ia hormati.',
    laymanSkill: {
      skillName: 'Perencana Taktis & Eksekusi Bisnis (Pragmatic Hustler)',
      summary: 'Pilihan kartu lebih banyak di pagi hari dan sangat tahan stres deadline, namun wajib istirahat minimal sekali sehari agar tidak tumbang.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Pada babak Pagi, Fabian memulai hari dengan 4 kartu di tangan (1 kartu lebih banyak dari mahasiswa biasa), dibekali kartu eksklusif Side Hustle, dan stres akibat deadline berkurang 50%. Namun, jika melewati satu hari penuh (4 babak) tanpa mengambil istirahat sama sekali, keesokan paginya ia terkena penalti kelelahan sebesar -2 Energi.',
      advantageTitle: 'KEUNGGULAN: OPSI TAKTIS MELIMPAH (4 PILIHAN KARTU PAGI)',
      advantageDesc: 'Dengan 4 pilihan kartu setiap pagi, kamu memiliki keleluasaan tertinggi merancang strategi harian. Ketahanan mentalnya juga membuatmu tenang mencicil tugas meski waktu tersisa semakin tipis.',
      challengeTitle: 'TANTANGAN UTAMA: KELELAHAN HARIAN (-2 ENERGI JIKA TANPA REHAT)',
      challengeDesc: 'Jangan memforsir belajar atau kuliah 4 babak berturut-turut tanpa jeda. Melewatkan satu hari tanpa aksi istirahat akan memotong kapasitas energimu di pagi hari berikutnya.',
      studentAdvice: 'Selalu sisihkan minimal 1 babak setiap hari (paling ideal di babak Siang atau Sore) untuk mengambil istirahat santai, agar staminamu kembali penuh dan bonus kartu pagi dapat dimanfaatkan secara optimal.',
    },
  },
  'CHR-05': {
    characterId: 'CHR-05',
    extendedLore:
      'Divan adalah calon pendidik bahasa Inggris yang santun, berbicara pelan, penuh perhitungan, dan sebenarnya sangat pemalu di balik ketenangannya. ' +
      'Ia memiliki ketertarikan mendalam pada robotika dan mecha sejak kecil, di mana ia gemar merakit mainan robot yang melatih ketelitiannya. Bagi Rasheed, Divan adalah figur kakak yang dapat diandalkan—meskipun sebenarnya mereka sebaya, Rasheed selalu menaruh rasa hormat tinggi dan menjadikannya tempat berteduh. ' +
      'Divan gemar menikmati teh atau kopi hangat sambil membaca buku sastra dan filsafat. Ia kerap menggambarkan perasaannya melalui kutipan filsafat Latin klasik. Di lingkungan kampus, ia juga merupakan sahabat dekat bagi Raden.',
    laymanSkill: {
      skillName: 'Pembelajar Reflektif & Makna Esensial (Reflective Learner)',
      summary: 'Menyerap pemahaman materi bahkan saat sedang bersantai, namun lamban jika dipaksa mengerjakan tugas tanpa pemahaman teori.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Setiap mengambil aksi istirahat jenis apa pun, Divan mendapat bonus pasif +2 Energi ekstra. Pada aksi rehat yang bermuatan edukatif (seperti membaca buku atau mendengarkan rekaman materi), perolehan Poin Pemahaman materi melonjak drastis sebesar +150%. Namun, efisiensi tugas berkurang -15% jika memainkan kartu teknik praktis murni yang tidak menyertakan poin pemahaman materi kuliah.',
      advantageTitle: 'KEUNGGULAN: REHAT BERBOBOT TINGGI (+2 ENERGI & +150% PEMAHAMAN)',
      advantageDesc: 'Manajemen energimu sangat hemat dan santai. Kamu bisa memulihkan stamina secara cepat sembari mengisi poin pemahaman mata kuliah tanpa perlu merasa tertekan.',
      challengeTitle: 'TANTANGAN UTAMA: KURANG EFEKTIF PADA HAFALAN PRAKTIS (-15% PROGRES)',
      challengeDesc: 'Memainkan kartu teknik praktis yang tidak memiliki luaran pemahaman materi akan mengalami pemotongan efisiensi pengerjaan tugas sebesar -15%.',
      studentAdvice: 'Prioritaskan pengisian Poin Pemahaman mata kuliah terlebih dahulu lewat kuliah dan rehat edukatif. Setelah pemahaman materi cukup tinggi, selesaikan tugas menggunakan kartu teknik kombinasi teori dan praktik.',
    },
  },
  'CHR-06': {
    characterId: 'CHR-06',
    extendedLore:
      'Sheva adalah mahasiswa Informatika bertipe analis mandiri yang irit bicara dan terbiasa berbicara dalam kalimat-kalimat pendek to-the-point. ' +
      'Sheva sadar bahwa Pia menaruh rasa suka dan kerap mendekatinya; awalnya ia merasa aneh dan tidak memedulikan hal tersebut, namun perlahan kepedulian tulus Pia menumbuhkan getaran rasa tersendiri di hatinya. ' +
      'Sheva membenci basa-basi sosial yang menguras energinya. Di kampus, ia terkadang menghabiskan waktu tenang bersama Bhumi, dan menjalin hubungan pertemanan santai tanpa canggung dengan Nindya yang merupakan teman masa SMA-nya.',
    laymanSkill: {
      skillName: 'Arsitektur Fokus Puncak (Deep Architect & The Zone)',
      summary: 'Kecepatan kerja melonjak +30% dan hemat energi saat fokus penuh (The Zone), namun baterai sosialnya sangat cepat terkuras di keramaian.',
      coreMechanicTitle: 'CARA KERJA KEMAMPUAN MAHASISWA',
      coreMechanicDesc: 'Saat berada dalam status fokus puncak (The Zone), efisiensi tugas melonjak +30%, seluruh kartu teknik mendapat potongan hemat -2 Energi, dan tugas kecil mendapat bonus +10% progres. Namun, mengambil istirahat di tempat ramai (seperti kantin kampus) justru mengurangi -1 Energi (meskipun tidur lelap saat begadang memberinya kepuasan batin +3 Joy).',
      advantageTitle: 'KEUNGGULAN: FOKUS PUNCAK HEMAT ENERGI (+30% PROGRES & -2 ENERGI)',
      advantageDesc: 'Dalam kondisi The Zone, Sheva memiliki efisiensi penyelesaian tugas tertinggi. Tugas-tugas berat dapat dituntaskan secara cepat dengan konsumsi energi yang sangat minim.',
      challengeTitle: 'TANTANGAN UTAMA: BATERAI SOSIAL TERBATAS (-1 ENERGI DI TEMPAT RAMAI)',
      challengeDesc: 'Berada di tempat ramai seperti kantin kampus justru menguras energimu. Pilihlah lokasi istirahat yang tenang dan menyendiri agar energimu tidak terbuang percuma.',
      studentAdvice: 'Pertahankan Joy dan Energi tetap seimbang agar status The Zone mudah terpicu. Hindari rehat di tempat bising, dan prioritaskan rehat mandiri di kamar kos seperti tidur siang sejenak atau tidur lelap.',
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
      summary: 'Selalu menarik kartu ekstra ke-4 Adapt (0 Energi, 1 kali setiap hari) untuk mengundi konversi mandiri per 1 poin Stres, menabung energi ekstra tanpa batas, namun menumpuk beban yang berisiko memicu kondisi kelumpuhan pikiran (Overwhelmed).',
      coreMechanicTitle: 'CARA KERJA KARTU ADAPT & GACHA MANDIRI PER 1 STRES',
      coreMechanicDesc: 'Di setiap babak, Bhumi selalu menarik kartu eksklusif Adapt (0 Energi) sebagai kartu ekstra ke-4 di tangannya (3 teknik biasa ditambah 1 Adapt). Kartu ini hanya bisa dipakai 1 kali setiap hari dan tidak menghabiskan waktu babak. Saat dimainkan, setiap 1 poin Stres diundi mandiri: 30% tetap Stres, 25% jadi Energi 1:1, 20% jadi Joy 1:1, 10% jadi Energi 1:2, 5% jadi Joy 2:1, 5% memburuk jadi Stres 1:3, dan 5% kejutan jackpot jadi Energi 1:6! Jika pasca-Adapt nilai Stres bernilai 1 atau 2, aktif kondisi positif Conscious (+15% Pemahaman); jika Stres bernilai 0, aktif kondisi positif Subconscious (+20% semua perolehan stat dan progres). Kartu terkunci jika Stres bernilai 0 atau sedang mengalami Overwhelmed.',
      advantageTitle: 'KEUNGGULAN: TABUNGAN CADANGAN ENERGI TANPA BATAS (ENERGY RESERVE)',
      advantageDesc: 'Energi hasil konversi Adapt tidak pernah terbuang sia-sia meski melebihi angka 10; kelebihannya otomatis tersimpan ke Cadangan Energi tanpa batas atas dan tidak pernah kedaluwarsa. Cadangan ini otomatis dikonsumsi lebih dulu saat memainkan kartu berbiaya Energi.',
      challengeTitle: 'TANTANGAN UTAMA: PENUMPUKAN BEBAN PIKIRAN & KELUMPUHAN OVERWHELMED 2 HARI',
      challengeDesc: 'Setiap kali memainkan Adapt, Bhumi menumpuk 1 sampai 5 beban pikiran secara acak (+0,75% peluang per tumpukan memicu Overwhelmed di awal babak). Jika terkena Overwhelmed (berlangsung 2 hari penuh ditambah sisa babak hari itu): kartu Adapt terkunci total, seluruh Cadangan Energi hangus kembali ke 0, Stres minimal dikunci di 6, Energi maksimal dikunci di 4, Joy maksimal dikunci di 1, serta perolehan Pemahaman dan Progres dipotong 50%!',
      studentAdvice: 'Gunakan Adapt secara bijak saat Stres mulai menumpuk untuk mengejar jackpot energi atau kondisi positif Conscious. Selalu perhatikan tumpukan beban pikiran; jangan memaksakan Adapt jika kamu tidak siap menghadapi kelumpuhan Overwhelmed selama 2 hari penuh.',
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
      summary: 'Progres melonjak saat batas waktu mendekat (+15%, +30%, +45%), bonus stat permanen setiap kali tugas tuntas, pantang kumpul nekat tanpa Aturan 85%, dan 5 tumpukan Kritis memicu fase darurat Code Blue.',
      coreMechanicTitle: 'CARA KERJA TRIASE KLINIS & REKOR PRESTASI',
      coreMechanicDesc: 'Durasi batas waktu tugas dibagi 3 tahap rata: tahap awal (+15% progres), tahap tengah (+30% progres), dan tahap akhir yang sangat mendekati batas pengumpulan (+45% progres!). Setiap 1 tugas tuntas memberi bonus permanen +3% Pemahaman dan +4% Progres pengerjaan tanpa batas maksimal. Jika tidak memiliki tumpukan Kritis, pemulihan Energi saat istirahat mendapat bonus +50%. Mahika dilarang keras menggunakan Aturan 85% Kumpul Nekat; seluruh 24 tugas wajib diselesaikan 100% penuh untuk membuka Tugas Akhir tunggal: Ujian Praktik OSCE Nasional (120 Pemahaman dan 260 Progres).',
      advantageTitle: 'KEUNGGULAN: AKSELERASI DEADLINE & PERTUMBUHAN STAT PERMANEN',
      advantageDesc: 'Semakin mendekati batas akhir pengumpulan dan semakin banyak tugas klinis yang telah diselesaikan, daya kerja Mahika melonjak berlipat ganda. Tugas-tugas dengan target progres masif dapat dituntaskan secara kilat saat pasif Triase dan Rekor Prestasi telah terkumpul banyak.',
      challengeTitle: 'TANTANGAN UTAMA: TUMPUKAN KRITIS, FASE DARURAT KODE BIRU & KARTU REVIVAL',
      challengeDesc: 'Setiap babak di mana Stres mencapai angka 10, Mahika mendapat 1 tumpukan Kritis (-20% efektivitas pemulihan istirahat per tumpukan). Saat mencapai 5 tumpukan, di babak berikutnya Mahika masuk ke fase darurat Code Blue: Energi dan Joy dikunci tepat di angka 1, tangan kosong tanpa kartu biasa dan dilarang mencari ide lain, istirahat 100% memunculkan Spaced Out tanpa efek pemulihan apa pun, serta tiap babak menambah +1 Stres. Satu-satunya jalan keluar adalah peluang 50% menarik kartu eksklusif Revival (1 Energi: -6 Stres, -1 Joy, membersihkan seluruh tumpukan Kritis, namun langsung melompati sisa babak menuju Pagi hari berikutnya dengan Energi 0).',
      studentAdvice: 'Jangan pernah biarkan Stres menyentuh angka 10! Manfaatkan bonus istirahat +50% saat bebas dari status Kritis untuk menjaga pikiran tetap jernih. Selesaikan tugas-tugas stase prasyarat sedini mungkin agar gerbang Ujian OSCE Nasional terbuka sebelum semester berakhir.',
    },
  },
  'CHR-09': {
    characterId: 'CHR-09',
    extendedLore:
      'Rendra adalah mahasiswa Ilmu Hukum yang karismatik, cerdik, dan haus akan sensasi risiko tinggi. Ia menganggap perkuliahan seperti papan catur peradilan di mana aturan formal dapat ditekuk untuk meraih kemenangan mutlak. ' +
      'Rendra memiliki kapasitas intelektual yang sangat luas—batas pemahaman mata kuliahnya dapat ditembus hingga 200 poin. ' +
      'Namun kegemarannya bertaruh malam lewat kartu misterius The Devil Himself mengikatnya pada sidang malam The Court: sebuah pengadilan kartu tarot yang dapat menganugerahkannya berkah kebebasan tanpa batas (Carpe Diem) atau hukuman peradilan mutlak (Judgement).',
    laymanSkill: {
      skillName: 'Kartu Penyamaran The Devil & Sidang Malam (The Court & Tarot)',
      summary: 'Batas pemahaman matkul ekspansi hingga 200 poin, peluang 30% kartu disamarkan menjadi kartu The Devil Himself gratis (0 Energi, 50:50), menumpuk kartu Devil untuk memicu sidang malam The Court dengan 7 varian Tarot (Carpe Diem vs Judgement).',
      coreMechanicTitle: 'CARA KERJA KARTU PENYAMARAN THE DEVIL',
      coreMechanicDesc: 'Deck awal Rendra berisi 5 teknik biasa ditambah 1 kartu eksklusif The Devil Himself. Batas Pemahaman per matkul mencapai 200 poin (selaras dengan Tugas Akhir 140, 140, dan 190 poin). Di babak reguler, ada peluang 30% kartu di tangan tampil sebagai The Devil Himself berbiaya 0 Energi (Gratis!). Kartu ini memiliki peluang 50:50: separuh waktu adalah kartu teknik biasa yang disamarkan menjadi 0 Energi, dan separuh waktu adalah kartu The Devil asli dengan 1 dari 28 efek rahasia (Efek Positif, Efek Netral, atau Efek Negatif).',
      advantageTitle: 'KEUNGGULAN: BERKAH CARPE DIEM (ENERGI 10 TANPA BATAS & JOY 2 KALI LIPAT)',
      advantageDesc: 'Jika memenangkan sidang malam The Court, Rendra memperoleh kondisi positif Carpe Diem selama 1 hari penuh berikutnya: Energi dikunci di angka 10 dan tidak pernah berkurang, peningkatan Joy dikali 2 kali lipat, cipratan Progres +30% ke 2 tugas lain, cipratan Pemahaman +50% ke 4 matkul lain, dan Beban Mental diabaikan menjadi 0!',
      challengeTitle: 'TANTANGAN UTAMA: AKUMULASI KARTU DEVIL & HUKUMAN JUDGEMENT',
      challengeDesc: 'Setiap memainkan kartu teknik biasa, Rendra mendapat 1 tumpukan Devil (+1,5% peluang per tumpukan memicu The Court di babak Malam). Di The Court, Rendra wajib memilih 1 dari 5 kartu tertutup berbiaya 0 Energi dari 7 Varian Tarot (The Fool, High Priestess, Wheel of Fortune, Justice, Hanged Man, Hermit, Death). Jika salah memilih kartu Devil Negatif atau Kosong, Rendra dijatuhi efek negatif Judgement selama 1 hari penuh: keesokan paginya Energi langsung 0, regenerasi energi dan Joy dipotong separuh, peningkatan stres naik dua kali lipat (+100%), serta perolehan Pemahaman dan Progres dipotong drastis 70%!',
      studentAdvice: 'Manfaatkan kartu penyamaran 0 Energi untuk menghemat stamina di siang hari. Perhitungkan persentase tumpukan Devil sebelum memasuki babak Malam. Jika The Court terpicu, pelajari pola probabilitas varian Tarot yang sedang berlangsung agar terhindar dari vonis hukuman Judgement.',
    },
    specialReference: {
      title: '7 VARIAN TAROT SIDANG MALAM (THE COURT)',
      subtitle: 'Peluang Seimbang 1 dari 7 Varian Saat Sidang Malam Terpicu',
      items: [
        {
          formula: 'Tarot 1 dari 7',
          name: 'The Fool (Pengali 3 Kali Lipat)',
          positiveEffect: 'Pilih 1 kartu Teknik asli di antara 4 kartu Devil: Aktifkan kondisi positif Carpe Diem (1 hari: Energi 10 tanpa batas, Joy 2 kali lipat, cipratan progres +30% dan pemahaman +50%, bebas beban mental).',
          negativeEffect: 'Pilih 4 kartu Devil Negatif: Seluruh penalti dikali 3 kali lipat dan aktifkan efek negatif Judgement (Energi pagi 0, regenerasi dipotong separuh, stres 2 kali lipat, pemahaman dan progres dipotong 70%).',
        },
        {
          formula: 'Tarot 2 dari 7',
          name: 'The High Priestess (Pengali 2 atau 3 Kali Lipat)',
          positiveEffect: 'Pilih kartu Teknik asli (pengali 2 kali) atau 1 kartu Devil Positif (pengali 3 kali): Mengaktifkan kondisi positif Carpe Diem.',
          negativeEffect: 'Pilih 3 kartu Devil Negatif: Penalti dikali 2 kali lipat dan mengaktifkan efek negatif Judgement.',
        },
        {
          formula: 'Tarot 3 dari 7',
          name: 'Wheel of Fortune (Pengali 4 Kali Lipat)',
          positiveEffect: 'Pilih 1 kartu Teknik asli yang benar: Efek teknik dilipatgandakan 4 kali lipat dan mengaktifkan Carpe Diem!',
          negativeEffect: 'Pilih 4 kartu Devil Kosong: Tidak ada efek instan apa pun, namun langsung dijatuhi efek negatif Judgement.',
        },
        {
          formula: 'Tarot 4 dari 7',
          name: 'Justice (Pengali Acak 1 sampai 4 Kali Lipat)',
          positiveEffect: '3 dari 5 kartu adalah Teknik asli: Efek kartu dilipatgandakan secara acak antara 1 sampai 4 kali lipat.',
          negativeEffect: '2 dari 5 kartu adalah Devil Netral. Varian ini murni seimbang: Bebas dari risiko vonis Judgement!',
        },
        {
          formula: 'Tarot 5 dari 7',
          name: 'The Hanged Man (Pengali 2 Kali Lipat)',
          positiveEffect: '1 kartu Teknik asli berlipat ganda 2 kali lipat dan mengaktifkan Carpe Diem.',
          negativeEffect: '4 kartu adalah Devil Netral (efek netral dikali 2 kali lipat). Varian ini bebas dari efek negatif Judgement!',
        },
        {
          formula: 'Tarot 6 dari 7',
          name: 'The Hermit (Pengali 2 Kali Lipat)',
          positiveEffect: '3 kartu Devil Positif dan 1 kartu Teknik asli (efek dikali 2 kali lipat; Teknik memicu Carpe Diem).',
          negativeEffect: 'Hanya ada 1 kartu Devil Negatif (jika terpilih, penalti dikali 2 kali lipat dan memicu Judgement).',
        },
        {
          formula: 'Tarot 7 dari 7',
          name: 'Death (Pengali 2 Kali Lipat — Vonis Mutlak)',
          positiveEffect: 'Tidak ada kartu teknik biasa; seluruh 5 kartu adalah The Devil Himself berefek Negatif!',
          negativeEffect: 'Semua efek penalti dikali 2 kali lipat dan memilih kartu mana pun pasti menjatuhkan efek negatif Judgement!',
        },
      ],
    },
  },
  'CHR-10': {
    characterId: 'CHR-10',
    extendedLore:
      'Rasheed adalah mahasiswa Rekayasa Robotika dan AI bertipe inovator independen yang merancang bot asisten AI otonom (Co-Pilot) di server lokal kosnya. ' +
      'Bot AI ini bekerja mendampinginya di meja belajar, secara mandiri memproses kalkulasi dan kode tugas komputasi di latar belakang tanpa menguras energi fisik Rasheed. ' +
      'Namun algoritma pembelajaran mesin rentan mengalami penurunan akurasi (drift). Semakin tinggi drift, semakin berat beban pikiran Rasheed dan semakin besar peluang model mengalami malfungsi. Jika AI rusak, Rasheed wajib langsung memperbaikinya di terminal laboratorium lewat Sudoku 4×4.',
    laymanSkill: {
      skillName: 'Asisten AI Sub-Agen Otonom & Sudoku Debugging (Co-Pilot AI)',
      summary: 'Meja belajar 2 slot (Slot 1 Manual dan Slot 2 Bot AI Otonom), AI otomatis menambah +8 sampai 15 Progres serta +8 sampai 20 Pemahaman per babak tanpa energi, tugas AI bebas Beban Mental, cipratan progres +10% sampai 15%. Setiap 25% drift memberi +1 Beban Mental, dan jika AI rusak wajib langsung diperbaiki lewat Sudoku 4×4 (melewati 2 babak & risiko bolos kuliah).',
      coreMechanicTitle: 'CARA KERJA DUA MEJA & CIPRATAN PROGRES',
      coreMechanicDesc: 'Meja belajar Rasheed memiliki 2 slot khusus: Slot 1 dikerjakan manual oleh Rasheed, dan Slot 2 dikerjakan otomatis oleh bot AI. Tugas berlabel [AI] (seperti koding, simulasi numerik, dan dataset) dapat dipasang di Slot AI, sedangkan tugas [No-AI] (seperti solder fisik dan etika komputasi) wajib dikerjakan manual di Slot 1. Setiap pergantian babak (Pagi ke Siang ke Sore ke Malam), tugas di Slot AI otomatis memperoleh +8 sampai 15 Progres dan +8 sampai 20 Pemahaman tanpa memotong Energi! Tugas di Slot AI juga dikecualikan dari perhitungan Beban Mental. Setiap sub-tugas kecil yang tuntas memberikan cipratan Progres +10% sampai 15% ke tugas besar atau Tugas Akhir induknya. Rasheed kebal terhadap Kejutan Prompt AI dan War Kursi Perpustakaan.',
      advantageTitle: 'KEUNGGULAN: PENGERJAAN PARALEL OTOMATIS & EFISIENSI ENERGI TERTINGGI',
      advantageDesc: 'Satu-satunya karakter yang dapat memajukan dua tugas sekaligus dalam satu babak secara serempak. Karena bot AI mencicil tugas komputasi tanpa biaya energi, Rasheed dapat mengalokasikan seluruh energinya untuk menghadiri perkuliahan atau beristirahat santai.',
      challengeTitle: 'TANTANGAN UTAMA: MALFUNGSI MODEL AI, BEBAN DRIFT & REPARASI SUDOKU 4×4',
      challengeDesc: 'Setiap babak AI bekerja, risiko Drift bertambah acak 1% sampai 5%. Persentase Drift (0–100%) merepresentasikan peluang langsung AI mengalami kerusakan model di setiap pergantian babak. Selain itu, setiap 25% drift yang menumpuk memberi +1 Beban Mental tambahan ke Rasheed saat AI normal. Begitu terjadi malfungsi, AI langsung mogok dan layar reparasi Sudoku 4×4 terkunci—tidak bisa ditutup atau ditunda! Menyelesaikan Sudoku 4×4 (dibantu 3 kali Bantuan Debugger) otomatis melompati 2 BABAK waktu belajar (misal dari Pagi ke Sore). Jika ada jadwal perkuliahan pada 2 babak tersebut, Rasheed langsung dicatat Bolos kuliah! Setelah selesai, drift berkurang 50% sampai 100%, dan Rasheed memperoleh pemulihan -2 Stres, +1 Joy, serta +15 Pemahaman AI.',
      studentAdvice: 'Selalu pasang tugas bertanda [AI] di Slot 2 agar bot bekerja optimal setiap babak. Perhatikan persentase Drift dan jadwal kuliah harianmu! Jika Drift sudah tinggi (di atas 50%) dan sebentar lagi ada jadwal kuliah wajib, bersiaplah karena jika AI mendadak rusak di babak tersebut, proses perbaikan 2 babak akan membuatmu otomatis bolos kuliah (ingat: 2 kali bolos kuliah berujung Drop Out). Selesaikan Sudoku 4×4 dengan tenang memanfaatkan 3 Bantuan Debugger.',
    },
  },
  'CHR-11': {
    characterId: 'CHR-11',
    extendedLore:
      'Nindya adalah mahasiswi Arsitektur berdaya tahan luar biasa yang ditempa oleh kerasnya malam-malam studio gambar dan asistensi dosen yang tanpa kompromi. ' +
      'Karakteristik mentalnya seperti beton pratekan (prestressed concrete): semakin berat beban tugas yang menumpuk di mejanya, struktur kinerjanya justru semakin padat, fokus, dan hemat energi. ' +
      'Namun dunia arsitektur memiliki hukum baku: tidak ada gambar kerja yang boleh dieksekusi sebelum tahap dasar disetujui, dan setiap desain wajib lolos meja asistensi dosen sebelum boleh dituntaskan 100%.',
    laymanSkill: {
      skillName: 'Ketahanan Buku Studio, Asistensi Dosen 70% & Karantina (Prestressed Resilience)',
      summary: 'Kinerja makin hemat dan kencang saat beban tugas menumpuk (diskon -1 Energi dan +50% progres), wajib menuntaskan 3 tugas kecil studio di awal (Scale Lock), asistensi dosen wajib pada progres 70% (peluang ACC berbasis pemahaman vs coret merah -20% dan +2 Stres), Karantina Studio Abadi pada akhir chapter (kartu 0 Energi, Joy terkunci 1, Stres terkunci 9, 5 kartu unik dari pagi tanpa tarik ulang, istirahat sebagai pass-turn), serta Kelelahan Studio (Hangover) 1 hari penuh (Energi & Joy maks 5, Stres min 5).',
      coreMechanicTitle: 'CARA KERJA KETAHANAN BUKU STUDIO & GERBANG TUGAS',
      coreMechanicDesc: 'Di awal semester, Nindya dibekali 3 tugas kecil studio dasar. Selama masih ada tugas kecil yang belum selesai, seluruh tugas sedang, besar, dan Tugas Akhir di Laci Tugas terkunci rapat. Nindya wajib menyelesaikan ke-3 tugas kecil ini terlebih dahulu! Namun saat tugas mulai menumpuk di meja: jika Beban Mental mencapai 4 atau lebih, progres kartu naik +25%; jika Beban Mental mencapai 6 atau lebih, biaya seluruh kartu teknik mendapat diskon -1 Energi dan bonus progres melonjak menjadi +50%! (Peringatan: jika Stres mencapai 8 atau lebih saat Beban 6 ke atas, tangan Nindya kram kelelahan menggambar dan pilihan kartu dibatasi hanya 2 kartu per babak selama 2 babak).',
      advantageTitle: 'KEUNGGULAN: EFISIENSI EKSTREM DI BAWAH TEKANAN BEBAN (DISKON -1 ENERGI)',
      advantageDesc: 'Ketika karakter lain kewalahan oleh tumpukan tugas, Nindya justru berada dalam kondisi paling prima. Dengan menjaga minimal 3 tugas aktif di meja (Beban Mental 6 atau lebih), seluruh kartu teknik menjadi sangat murah (-1 Energi) dan progres melonjak 1.5 kali lipat (+50%).',
      challengeTitle: 'TANTANGAN UTAMA: ASISTENSI DOSEN 70% (PERSETUJUAN ACC VS CORET MERAH)',
      challengeDesc: 'Tugas arsitektur tidak bisa langsung 100% dikumpulkan. Saat progres mencapai 70% ke atas, pengerjaan terkunci dan tombol di meja berubah menjadi "Ajukan Asistensi Dosen". Peluang persetujuan ACC dihitung dinamis: min(95%, 40% + 0.5 x Pemahaman Matkul). Jika disetujui dosen, tugas boleh dituntaskan ke 100%. Jika Coret Merah (revisi mayor), progres dipotong mundur -20% dan terkena penalti +2 Stres! Selain itu, pada Cycle 4, 8, 12, dan 16 Nindya otomatis masuk mode Karantina Studio Seharian: Nindya berstatus "Abadi" (Energi tidak pernah habis / biaya kartu 0⚡), Joy terkunci di 1, dan Stres terkunci di 9. Selama studio, Nindya HANYA menarik 5 kartu unik di babak Pagi dan tidak mendraw kartu lagi di Siang, Sore, maupun Malam (reroll dinonaktifkan). Nindya dapat menggunakan aksi Istirahat Sejenak untuk melewati babak tanpa membuang kartu tangan. Keesokan harinya (Cycle 5, 9, 13), Nindya mengalami Kelelahan Studio (Hangover) selama 1 HARI PENUH: batas maksimal Energi dan Joy dikunci di angka 5, serta Stres tidak bisa turun di bawah 5.',
      studentAdvice: 'Tuntaskan 3 tugas kecil studio di awal semester secepat mungkin untuk membuka gerbang tugas besar. Tingkatkan Poin Pemahaman mata kuliah setinggi mungkin (di atas 80 sampai 100 poin) sebelum mengajukan asistensi pada progres 70% agar terhindar dari coret merah dosen pembimbing! Saat memasuki Karantina Studio (Cycle 4, 8, 12, 16), rencanakan penggunaan 5 kartu yang kamu dapat di pagi hari secara cermat—kamu memiliki 4 babak dan 5 kartu, gunakan aksi Istirahat Sejenak jika ingin menyimpan kartu untuk babak berikutnya. Bersiaplah menghadapi Kelelahan Studio keesokan harinya di mana energimu dibatasi maksimal 5 sepanjang hari.',
    },
  },
  'CHR-12': {
    characterId: 'CHR-12',
    extendedLore:
      'Pia adalah mahasiswi Kimia Murni yang cerdas, antusias, dan memiliki rasa ingin tahu tak terbatas terhadap stoikiometri reaksi molekuler. Baginya, ritme kehidupan perkuliahan mirip dengan interaksi reagen di dalam tabung reaksi kimia. ' +
      'Di setiap awal babak Chapter baru (Cycle 1, 5, 9, 13), Pia meracik formulasi dari 3 botol reagen laboratorium: Proton Asam Kuat [H⁺] (Kecepatan Progres), Basa Hidroksida [OH⁻] (Stabilitas Energi dan Stres), dan Katalis Organologam [Cat] (Pemahaman Teori dan Joy). ' +
      'Kombinasi 3 reagen ini memicu salah satu dari 10 Reaksi Kimia Nyata yang aktif memberikan efek laboratoris selama 4 hari penuh!',
    laymanSkill: {
      skillName: 'Trifecta Reagen Kimia Laboratorium (10 Reaksi Kimia Asli)',
      summary: 'Setiap awal Chapter (Cycle 1, 5, 9, 13) wajib meracik formulasi dari 3 botol reagen [H⁺], [OH⁻], dan [Cat] yang menghasilkan 1 dari 10 reaksi kimia asli bahasa Inggris dengan kombinasi efek positif laboratorium dan risiko reaksi terukur selama 4 cycle.',
      coreMechanicTitle: 'CARA KERJA RACIKAN REAGEN KIMIA',
      coreMechanicDesc: 'Di awal setiap Chapter, muncul pop-up lembar praktikum untuk memilih 3 reagen dari botol [H⁺], [OH⁻], dan [Cat]. Formula yang diracik menghasilkan 1 dari 10 reaksi kimia nyata dalam bahasa Inggris yang langsung aktif selama 4 hari (1 Chapter). Pemain bebas memilih kembali kombinasi yang sama di chapter berikutnya. Setiap reaksi kimia memberikan dorongan laboratorium istimewa (Efek Positif) sekaligus efek samping reaksi (Efek Negatif) yang harus diantisipasi.',
      advantageTitle: 'KEUNGGULAN: FLEKSIBILITAS TAKTIS 10 VARIASI REAKSI LABORATORIUM',
      advantageDesc: 'Kamu dapat menyesuaikan racikan kimia dengan kebutuhan semester saat itu: racik reaksi asam kencang saat tumpukan batas waktu mepet, racik garam penyangga saat butuh pemulihan stamina dan ketenangan pikiran, atau racik polimerisasi katalis saat perlu mendongkrak pemahaman materi kuliah secara masif.',
      challengeTitle: 'TANTANGAN UTAMA: EFEK SAMPING REAKSI KIMIA (KOROSIF, VISKOSITAS & DROP MALAM)',
      challengeDesc: 'Setiap reaksi kimia membawa konsekuensi termodinamika terukur! Larutan asam super cepat seperti Piranha Solution akan menguras ketahanan mental (+2 Stres tiap kartu), larutan penyangga alkali membatasi pemahaman matkul di angka 70 poin, dan larutan flokulasi membatasi tanganmu hanya 2 kartu saja. Pemain wajib membaca efek samping reaksi sebelum meracik botol reagen di awal Chapter.',
      studentAdvice: 'Pelajari tabel 10 reaksi kimia di bawah ini secara saksama. Di Chapter 1, gunakan reaksi seimbang atau penambah pemahaman; di Chapter 2 dan 3, sesuaikan dengan kepadatan tugas; dan di Chapter 4 menjelang akhir semester, pilih reaksi yang mempercepat pengerjaan Tugas Akhir atau menjaga energimu tetap stabil.',
    },
    specialReference: {
      title: 'MATRIKS 10 REAKSI KIMIA LABORATORIUM',
      subtitle: 'Dirumuskan di Awal Chapter 1, 2, 3, dan 4 (Durasi 4 Hari)',
      items: [
        {
          formula: '[H⁺][H⁺][H⁺]',
          name: 'Piranha Solution',
          positiveEffect: '+60% Progres Pengerjaan pada seluruh kartu teknik belajar.',
          negativeEffect: 'Korosif: +2 Stres setiap kali memainkan kartu teknik belajar.',
        },
        {
          formula: '[OH⁻][OH⁻][OH⁻]',
          name: 'Phosphate-Buffered Saline',
          positiveEffect: 'Stres tidak bisa melebihi angka 5; pemulihan aksi istirahat bertambah +50%.',
          negativeEffect: 'Hiporeaktif: Tekanan batas waktu hilang, progres pengerjaan dipotong 30%.',
        },
        {
          formula: '[Cat][Cat][Cat]',
          name: 'Ziegler-Natta Polymerization',
          positiveEffect: '+50% Poin Pemahaman di seluruh mata kuliah dan +2 Joy.',
          negativeEffect: 'Beban Kognitif: Biaya seluruh kartu teknik bertambah +1 Energi.',
        },
        {
          formula: '[H⁺][H⁺][OH⁻]',
          name: 'Acidic Titration Curve',
          positiveEffect: '+35% Progres dan diskon -1 Biaya Energi pada babak Pagi dan Siang.',
          negativeEffect: 'Penurunan Stamina Malam: Terkena penurunan suasana hati -2 Joy setiap babak Malam.',
        },
        {
          formula: '[H⁺][H⁺][Cat]',
          name: 'Fischer Esterification',
          positiveEffect: 'Jika 1 tugas tuntas, kelebihan progres menciprat +30% ke seluruh tugas di meja.',
          negativeEffect: 'Kalor Eksotermik: +1 Stres setiap kali cipratan progres terpicu.',
        },
        {
          formula: '[OH⁻][OH⁻][H⁺]',
          name: 'Alkaline Buffer Salt',
          positiveEffect: 'Biaya Energi kartu teknik tidak pernah melebihi 1 Energi (maksimal 1 Energi).',
          negativeEffect: 'Saturasi Pemahaman: Poin pemahaman maksimal tertahan dan dikunci di angka 70 per mata kuliah.',
        },
        {
          formula: '[OH⁻][OH⁻][Cat]',
          name: 'Hydroxide Flocculation',
          positiveEffect: 'Aksi istirahat memulihkan stat 2 kali lipat (+100%) dan mengurangi -3 Stres.',
          negativeEffect: 'Viskositas Kental: Pilihan kartu di tangan dibatasi hanya 2 kartu saja.',
        },
        {
          formula: '[Cat][Cat][H⁺]',
          name: 'Grignard Reagent Synthesis',
          positiveEffect: 'Setiap tugas tuntas memberi +1 kuota Cari Ide Lain permanen dan +15 Pemahaman acak.',
          negativeEffect: 'Reaktif Udara: Jika ada tugas dengan batas waktu 4 babak atau kurang, Joy dikunci di angka 1.',
        },
        {
          formula: '[Cat][Cat][OH⁻]',
          name: 'Fractional Crystallization',
          positiveEffect: 'Setiap Pemahaman naik, otomatis menambah +10 Progres gratis ke tugas terkait.',
          negativeEffect: 'Laboratorium Tutup: Dilarang memainkan kartu teknik pada babak Malam.',
        },
        {
          formula: '[H⁺][OH⁻][Cat]',
          name: "Le Chatelier's Dynamic Equilibrium",
          positiveEffect: '+15% Progres, +15% Pemahaman, dan +1 Cadangan Energi setiap Pagi.',
          negativeEffect: 'Sensitif Tekanan: Jika Stres menyentuh angka 8, seluruh efek positif padam untuk sisa Chapter.',
        },
      ],
    },
  },
};

export function getSpecialReference(
  characterId: CharacterId,
  locale: string = 'id'
): SpecialReferenceData | undefined {
  if (locale === 'id') {
    return CHARACTER_BRIEFINGS[characterId]?.specialReference;
  }

  const isZh = locale === 'zh';
  const isJa = locale === 'ja';
  const isEs = locale === 'es-MX';

  if (characterId === 'CHR-09') {
    return {
      title: isZh ? '夜间法庭7大塔罗变体 (THE COURT)' :
             isJa ? '夜間法廷7種のタロット変体 (THE COURT)' :
             isEs ? '7 VARIANTES DE TAROT DEL JUICIO NOCTURNO (THE COURT)' :
             '7 TAROT VARIANTS OF THE COURT',
      subtitle: isZh ? '夜间法庭触发时 1/7 均等概率变体' :
                isJa ? '夜間法廷発動時 1/7 の均等確率変体' :
                isEs ? 'Probabilidad Equitativa de 1 en 7 al Activar el Juicio Nocturno' :
                'Equal 1 in 7 Odds When The Court Triggers at Night',
      items: [
        {
          formula: isZh ? '塔罗 1/7' : isJa ? 'タロット 1/7' : isEs ? 'Tarot 1 de 7' : 'Tarot 1 of 7',
          name: isZh ? '愚者 (3倍乘数)' : isJa ? '愚者 (3倍乗数)' : isEs ? 'The Fool (Multiplicador x3)' : 'The Fool (3x Multiplier)',
          positiveEffect: isZh
            ? '在4张恶魔卡中选中1张真正技巧卡：激活正面状态 Carpe Diem（1天内：无限10精力，心情翻倍，30%进度与50%理解度飞溅至其他任务，无精神负担）。'
            : isJa
            ? '4枚の悪魔カードから本物のテクニックカードを選択：Carpe Diem発動（1日：体力10無限固定、やる気2倍、進捗+30%＆理解度+50%拡散、精神負担ゼロ）。'
            : isEs
            ? 'Elige 1 carta de Técnica real entre 4 cartas Devil: Activa Carpe Diem (1 día: 10 Energía ilimitada, Joy x2, salpicadura +30% progreso y +50% comprensión, sin carga mental).'
            : 'Pick 1 real Technique card among 4 Devil cards: Activates Carpe Diem (1 day: Unlimited 10 Stamina, 2x Joy, +30% splash Progress and +50% splash Comprehension, 0 Mental Burden).',
          negativeEffect: isZh
            ? '选中4张负面恶魔卡：所有惩罚翻3倍并强制触发审判判决（次日早晨精力为0，回复减半，压力翻倍，进度与理解度被砍70%）。'
            : isJa
            ? '4枚のマイナス悪魔カードを選択：全ペナルティが3倍になりJudgement発動（翌朝体力0、回復半減、ストレス2倍、進捗＆理解度70%カット）。'
            : isEs
            ? 'Elige 4 cartas Devil Negativas: Todas las penalizaciones se triplican y activa Judgement (Mañana con 0 Energía, regeneración a la mitad, estrés x2, comprensión y progreso cortados al 70%).'
            : 'Pick 4 Negative Devil cards: All penalties multiplied 3x and triggers Judgement (Morning Stamina 0, half regeneration, 2x Stress, Progress and Comprehension cut by 70%).',
        },
        {
          formula: isZh ? '塔罗 2/7' : isJa ? 'タロット 2/7' : isEs ? 'Tarot 2 de 7' : 'Tarot 2 of 7',
          name: isZh ? '女祭司 (2倍或3倍乘数)' : isJa ? '女教皇 (2倍または3倍乗数)' : isEs ? 'The High Priestess (Multiplicador x2 o x3)' : 'The High Priestess (2x or 3x Multiplier)',
          positiveEffect: isZh
            ? '选中真正技巧卡 (2倍乘数) 或 1张正面恶魔卡 (3倍乘数)：激活 Carpe Diem 状态。'
            : isJa
            ? '本物のテクニックカード (2倍) またはプラスの悪魔カード (3倍) を選択：Carpe Diem発動。'
            : isEs
            ? 'Elige la carta Técnica real (multiplicador x2) o 1 carta Devil Positiva (x3): Activa Carpe Diem.'
            : 'Pick the real Technique card (2x multiplier) or 1 Positive Devil card (3x multiplier): Activates Carpe Diem.',
          negativeEffect: isZh
            ? '选中3张负面恶魔卡：惩罚翻2倍并触发审判负面效果。'
            : isJa
            ? '3枚のマイナス悪魔カードを選択：ペナルティ2倍＆Judgement発動。'
            : isEs
            ? 'Elige 3 cartas Devil Negativas: Penalización duplicada y activa Judgement.'
            : 'Pick 3 Negative Devil cards: Penalty doubled and triggers Judgement.',
        },
        {
          formula: isZh ? '塔罗 3/7' : isJa ? 'タロット 3/7' : isEs ? 'Tarot 3 de 7' : 'Tarot 3 of 7',
          name: isZh ? '命运之轮 (4倍乘数)' : isJa ? '運命の輪 (4倍乗数)' : isEs ? 'Wheel of Fortune (Multiplicador x4)' : 'Wheel of Fortune (4x Multiplier)',
          positiveEffect: isZh
            ? '选中唯一的真正技巧卡：卡牌效果直接暴增4倍并激活 Carpe Diem！'
            : isJa
            ? '唯一の本物テクニックカードを選択：効果が4倍に跳ね上がりCarpe Diem発動！'
            : isEs
            ? 'Elige la única carta Técnica real: ¡Los efectos de la carta se cuadruplican (4x) y activa Carpe Diem!'
            : 'Pick the 1 correct real Technique card: Card effects quadrupled (4x) and triggers Carpe Diem!',
          negativeEffect: isZh
            ? '选中4张空白恶魔卡：无即时效果，直接遭受审判状态惩罚。'
            : isJa
            ? '4枚のブランク悪魔カードを選択：即時効果なし、直ちにJudgement罰則発動。'
            : isEs
            ? 'Elige 4 cartas Devil Vacías: Sin efecto instantáneo, pero cae de inmediato el castigo Judgement.'
            : 'Pick 4 Blank Devil cards: No instant effect, but immediately drops the negative Judgement punishment.',
        },
        {
          formula: isZh ? '塔罗 4/7' : isJa ? 'タロット 4/7' : isEs ? 'Tarot 4 de 7' : 'Tarot 4 of 7',
          name: isZh ? '正义 (随机1至4倍乘数)' : isJa ? '正義 (ランダム1〜4倍乗数)' : isEs ? 'Justice (Multiplicador Aleatorio 1x a 4x)' : 'Justice (Random 1x to 4x Multiplier)',
          positiveEffect: isZh
            ? '5张牌中有3张为真正技巧卡：卡牌效果在1至4倍间随机乘算。'
            : isJa
            ? '5枚中3枚が本物のテクニックカード：効果が1〜4倍の間でランダムに乗算。'
            : isEs
            ? '3 de 5 cartas son Técnicas reales: Efectos multiplicados al azar entre 1x y 4x.'
            : '3 out of 5 cards are real Techniques: Card effects randomly multiplied between 1x and 4x.',
          negativeEffect: isZh
            ? '5张牌中有2张为中性恶魔牌。本变体纯粹平衡：免除任何审判惩罚风险！'
            : isJa
            ? '5枚中2枚がニュートラル悪魔カード。完全バランス型：Judgementのペナルティなし！'
            : isEs
            ? '2 de 5 cartas son Devil Neutrales. Variante pura y balanceada: ¡Cero riesgo de castigo Judgement!'
            : '2 out of 5 cards are Neutral Devils. Completely balanced: Zero risk of Judgement penalties!',
        },
        {
          formula: isZh ? '塔罗 5/7' : isJa ? 'タロット 5/7' : isEs ? 'Tarot 5 de 7' : 'Tarot 5 of 7',
          name: isZh ? '倒吊人 (2倍乘数)' : isJa ? '吊るされた男 (2倍乗数)' : isEs ? 'The Hanged Man (Multiplicador x2)' : 'The Hanged Man (2x Multiplier)',
          positiveEffect: isZh
            ? '1张真正技巧卡翻倍 (2倍) 并激活 Carpe Diem。'
            : isJa
            ? '本物テクニックカードが2倍になりCarpe Diem発動。'
            : isEs
            ? '1 carta Técnica real se duplica (2x) y activa Carpe Diem.'
            : '1 real Technique card is doubled (2x) and activates Carpe Diem.',
          negativeEffect: isZh
            ? '4张为中性恶魔牌（中性效果乘2）。本变体无审判负面效果！'
            : isJa
            ? '4枚はニュートラル悪魔カード（中立効果2倍）。Judgementのリスクなし！'
            : isEs
            ? '4 cartas son Devil Neutrales (efecto neutral x2). ¡Libre del castigo Judgement!'
            : '4 cards are Neutral Devils (neutral effect doubled). Completely free of Judgement punishment!',
        },
        {
          formula: isZh ? '塔罗 6/7' : isJa ? 'タロット 6/7' : isEs ? 'Tarot 6 de 7' : 'Tarot 6 of 7',
          name: isZh ? '隐士 (2倍乘数)' : isJa ? '隠者 (2倍乗数)' : isEs ? 'The Hermit (Multiplicador x2)' : 'The Hermit (2x Multiplier)',
          positiveEffect: isZh
            ? '3张正面恶魔卡与1张真正技巧卡（效果翻2倍；技巧卡触发 Carpe Diem）。'
            : isJa
            ? '3枚のプラス悪魔カードと1枚の本物テクニック（効果2倍；テクニックはCarpe Diem発動）。'
            : isEs
            ? '3 cartas Devil Positivas y 1 Técnica real (efectos x2; Técnica activa Carpe Diem).'
            : '3 Positive Devil cards and 1 real Technique card (2x effects; Technique triggers Carpe Diem).',
          negativeEffect: isZh
            ? '仅有1张负面恶魔卡（若选中，惩罚翻2倍并触发审判）。'
            : isJa
            ? 'マイナス悪魔カードは1枚のみ（選択時、ペナルティ2倍＆Judgement発動）。'
            : isEs
            ? 'Solo 1 carta Devil Negativa (si se elige, penalización x2 y activa Judgement).'
            : 'Only 1 Negative Devil card (if picked, penalty doubled and triggers Judgement).',
        },
        {
          formula: isZh ? '塔罗 7/7' : isJa ? 'タロット 7/7' : isEs ? 'Tarot 7 de 7' : 'Tarot 7 of 7',
          name: isZh ? '死神 (2倍乘数 — 终极审判)' : isJa ? '死神 (2倍乗数 — 絶対判決)' : isEs ? 'Death (Multiplicador x2 — Veredicto Absoluto)' : 'Death (2x Multiplier — Absolute Verdict)',
          positiveEffect: isZh
            ? '绝无普通技巧卡；全部5张均为具负面效果的恶魔本体！'
            : isJa
            ? '通常のテクニックカードは皆無。5枚すべてが悪魔本体（マイナス効果）！'
            : isEs
            ? 'Sin cartas de técnica normales; ¡las 5 cartas son El Diablo Mismo con efectos negativos!'
            : 'No normal technique cards; all 5 cards are The Devil Himself with negative effects!',
          negativeEffect: isZh
            ? '所有惩罚效果翻2倍，选中任意卡牌必将判定遭受审判惩罚！'
            : isJa
            ? '全ペナルティ効果2倍。どのカードを選んでも確実にJudgement判決が下されます！'
            : isEs
            ? 'Todos los castigos se duplican y elegir cualquier carta inevitablemente impone Judgement.'
            : 'All penalties doubled and picking any card will inevitably drop the negative Judgement punishment!',
        },
      ],
    };
  }

  if (characterId === 'CHR-12') {
    return {
      title: isZh ? '实验室10大化学反应矩阵' :
             isJa ? '研究室の10大化学反応マトリクス' :
             isEs ? 'MATRIZ DE 10 REACCIONES QUÍMICAS DE LABORATORIO' :
             '10 LABORATORY CHEMICAL REACTIONS MATRIX',
      subtitle: isZh ? '于第1、2、3、4章起始配制 (持续4天)' :
                isJa ? 'チャプター1・2・3・4の開始時に調合 (4日間持続)' :
                isEs ? 'Formulado al Inicio de Capítulos 1, 2, 3 y 4 (Duración de 4 Días)' :
                'Formulated at the Start of Chapters 1, 2, 3, and 4 (4-Day Duration)',
      items: [
        {
          formula: '[H⁺][H⁺][H⁺]',
          name: 'Piranha Solution',
          positiveEffect: isZh ? '所有学习技巧卡任务完成进度 +60%。' : isJa ? '全学習テクニックカードの課題進捗率 +60%。' : isEs ? '+60% de Progreso de Tarea en todas las cartas de técnica.' : '+60% Task Progress on all study technique cards.',
          negativeEffect: isZh ? '强腐蚀性：每次打出学习技巧卡增加 +2 压力。' : isJa ? '腐食性：学習カードをプレイするごとにストレス +2。' : isEs ? 'Corrosivo: +2 de Estrés cada vez que juegues una carta de técnica.' : 'Corrosive: +2 Stress every time a study technique card is played.',
        },
        {
          formula: '[OH⁻][OH⁻][OH⁻]',
          name: 'Phosphate-Buffered Saline',
          positiveEffect: isZh ? '压力上限锁死在5点；休息行动回复效果提升 +50%。' : isJa ? 'ストレスが最大5以下に制限；休憩の回復効果 +50%。' : isEs ? 'El estrés no puede superar 5; recuperación por descanso +50%.' : 'Stress capped at 5; rest action recovery increased by +50%.',
          negativeEffect: isZh ? '低反应活性：截止日紧迫感消失，任务进度削减 30%。' : isJa ? '低反応性：締め切りプレッシャーが消失し進捗が30%カット。' : isEs ? 'Hipoactivo: Se pierde la prisa del deadline, progreso cortado en 30%.' : 'Hyporeactive: Deadline pressure removed, task progress cut by 30%.',
        },
        {
          formula: '[Cat][Cat][Cat]',
          name: 'Ziegler-Natta Polymerization',
          positiveEffect: isZh ? '所有课程理解度提升 +50%，且心情 +2。' : isJa ? '全講義の理解度ポイント +50%＆やる気 +2。' : isEs ? '+50% de Comprensión en todas las materias y +2 Joy.' : '+50% Course Comprehension across all courses and +2 Joy.',
          negativeEffect: isZh ? '认知超载：所有技巧卡额外消耗 +1 精力。' : isJa ? '認知負荷：全テクニックカードの消費エネルギー +1。' : isEs ? 'Carga Cognitiva: Todas las cartas de técnica cuestan +1 Energía.' : 'Cognitive Load: All technique cards cost +1 extra Stamina.',
        },
        {
          formula: '[H⁺][H⁺][OH⁻]',
          name: 'Acidic Titration Curve',
          positiveEffect: isZh ? '早晨与中午时段进度提升 +35%，且技巧卡精力消耗 -1。' : isJa ? '朝と昼のフェーズで進捗 +35%＆消費エネルギー -1。' : isEs ? '+35% de Progreso y descuento de -1 Energía en Mañana y Mediodía.' : '+35% Progress and -1 Stamina discount during Morning and Noon phases.',
          negativeEffect: isZh ? '夜间体能骤降：每个夜晚时段心情下降 -2。' : isJa ? '夜間スタミナ低下：夜フェーズごとにやる気 -2 低下。' : isEs ? 'Bajón Nocturno: -2 de Joy cada turno de Noche.' : 'Night Stamina Drop: -2 Joy mood drop every Night phase.',
        },
        {
          formula: '[H⁺][H⁺][Cat]',
          name: 'Fischer Esterification',
          positiveEffect: isZh ? '每完成1项任务，溢出进度有 30% 飞溅至桌面上所有其他任务。' : isJa ? '課題が1つ完了すると、余剰進捗の30%が机の全課題へ拡散。' : isEs ? 'Si 1 tarea se completa, el exceso de progreso salpica +30% a todas las tareas.' : 'When 1 task finishes, surplus progress splashes +30% across all desk tasks.',
          negativeEffect: isZh ? '放热反应：每次触发进度飞溅增加 +1 压力。' : isJa ? '発熱反応：進捗拡散が発動するたびにストレス +1。' : isEs ? 'Calor Exotérmico: +1 de Estrés cada vez que salpique progreso.' : 'Exothermic Heat: +1 Stress every time splash progress triggers.',
        },
        {
          formula: '[OH⁻][OH⁻][H⁺]',
          name: 'Alkaline Buffer Salt',
          positiveEffect: isZh ? '技巧卡精力消耗永不超标（最高仅需1点精力）。' : isJa ? 'テクニックカードの消費エネルギーが1を超えない（最大1）。' : isEs ? 'El costo de las cartas de técnica nunca supera 1 de Energía.' : 'Technique card Stamina cost never exceeds 1 Stamina (max 1 Stamina).',
          negativeEffect: isZh ? '理解度饱和：每门课程的理解度上限被锁在70点。' : isJa ? '理解度飽和：各講義の理解度上限が70ポイントで頭打ち。' : isEs ? 'Saturación: La comprensión máxima se queda estancada en 70 puntos.' : 'Comprehension Saturation: Max course comprehension capped at 70 points per course.',
        },
        {
          formula: '[OH⁻][OH⁻][Cat]',
          name: 'Hydroxide Flocculation',
          positiveEffect: isZh ? '休息行动回复效果翻倍 (+100%) 并减少 -3 压力。' : isJa ? '休憩アクションの回復量が2倍 (+100%)＆ストレス -3。' : isEs ? 'El descanso recupera el doble (+100%) y reduce -3 Estrés.' : 'Rest actions recover 2x stats (+100%) and reduce -3 Stress.',
          negativeEffect: isZh ? '高粘度阻滞：手牌可选卡牌被严格限制为仅2张。' : isJa ? '高粘度：手札の選択肢がわずか2枚に制限。' : isEs ? 'Viscosidad Densa: Tu mano se reduce a solo 2 cartas.' : 'High Viscosity: Hand choices restricted to only 2 cards.',
        },
        {
          formula: '[Cat][Cat][H⁺]',
          name: 'Grignard Reagent Synthesis',
          positiveEffect: isZh ? '每完成1项任务获得 +1 永久重抽额度与 +15 随机课程理解度。' : isJa ? '課題完了ごとに永久リロール回数 +1＆ランダム理解度 +15。' : isEs ? 'Cada tarea lista da +1 cambio de cartas permanente y +15 de Comprensión.' : 'Each finished task grants +1 permanent Reroll charge and +15 random Comprehension.',
          negativeEffect: isZh ? '空气过敏：若有任务剩余时间 <= 4回合，心情锁死在1点。' : isJa ? '空気反応性：残り4フェーズ以下の課題があるとやる気が1に固定。' : isEs ? 'Reactivo al Aire: Si una tarea vence en 4 turnos o menos, Joy fijado en 1.' : 'Air Reactive: If any task has <= 4 phases until deadline, Joy locked at 1.',
        },
        {
          formula: '[Cat][Cat][OH⁻]',
          name: 'Fractional Crystallization',
          positiveEffect: isZh ? '每次课程理解度提升，自动为关联任务赠送 +10 免费进度。' : isJa ? '講義理解度が上がるたび、関連課題に進捗 +10 を自動付与。' : isEs ? 'Cada vez que sube la Comprensión, añade +10 de Progreso gratis.' : 'Every Comprehension gain automatically grants +10 free Progress to related task.',
          negativeEffect: isZh ? '实验室夜间闭馆：禁止在夜晚时段打出学习技巧卡。' : isJa ? '研究室夜間閉鎖：夜フェーズ中のテクニックカード使用禁止。' : isEs ? 'Laboratorio Cerrado: Prohibido jugar cartas de técnica en la Noche.' : 'Lab Closed: Forbidden from playing technique cards during Night phases.',
        },
        {
          formula: '[H⁺][OH⁻][Cat]',
          name: "Le Chatelier's Dynamic Equilibrium",
          positiveEffect: isZh ? '每天早晨获得 +15% 进度加成、+15% 理解度加成与 +1 备用精力。' : isJa ? '毎朝、進捗 +15%、理解度 +15%、予備エネルギー +1 を獲得。' : isEs ? '+15% Progreso, +15% Comprensión y +1 Reserva de Energía cada Mañana.' : '+15% Progress, +15% Comprehension, and +1 Stamina Reserve every Morning.',
          negativeEffect: isZh ? '压力敏感体质：若压力触碰8点，所有正面效果在当章余下时间内立即熄灭。' : isJa ? '圧力過敏：ストレスが8に達すると、章の残り期間中全効果が消滅。' : isEs ? 'Sensible a la Presión: Si el estrés llega a 8, se apagan los efectos.' : 'Pressure Sensitive: If Stress hits 8, all positive effects extinguish for the rest of the Chapter.',
        },
      ],
    };
  }

  return CHARACTER_BRIEFINGS[characterId]?.specialReference;
}
