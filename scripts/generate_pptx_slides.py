# scripts/generate_pptx_slides.py
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

PPTX_OUT_LOCAL = "d:/JadwalIn/docs/PANDUAN_PRESENTASI_JADWALIN.pptx"
PPTX_OUT_DEST = "D:/Documents/JadwalIn Additional/PANDUAN_PRESENTASI_JADWALIN.pptx"

# Palette
C_DARK_BG = RGBColor(0x2C, 0x1E, 0x14)
C_LIGHT_BG = RGBColor(0xFA, 0xF6, 0xEE)
C_CARD_BG = RGBColor(0xFF, 0xFF, 0xFF)
C_CARD_WARM = RGBColor(0xF4, 0xEC, 0xE1)
C_SS_BG = RGBColor(0xEF, 0xE7, 0xDA)
C_SS_BORDER = RGBColor(0xA6, 0x8A, 0x70)
C_TEXT_DARK = RGBColor(0x2C, 0x1E, 0x14)
C_TEXT_MUTED = RGBColor(0x6D, 0x50, 0x39)
C_TEXT_LIGHT = RGBColor(0xFA, 0xF6, 0xEE)
C_GOLD = RGBColor(0xD9, 0x82, 0x2B)
C_LINE = RGBColor(0xD4, 0xC3, 0xA3)

def create_presentation():
    prs = Presentation()
    # 16:9 Widescreen: 13.333 x 7.5 inches
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Import slides definitions from node script or define data
    # We will build all 25 slides systematically!

    slides_data = [
        # Slide 1: Cover
        {
            "theme": "dark",
            "kicker": "BUKU PETUNJUK UTAMA MAHASISWA — END TO END (A TO Z)",
            "title": "JADWAL-IN!",
            "subtitle": "Panduan Lengkap Permainan RPG Simulasi Mahasiswa & Roguelike Deckbuilding Akademik",
            "body": "Pedoman Komprehensif Seluruh Aspek Permainan:\nDari Membuka Game, Memilih Karakter, Mengelola Kartu Teknik & Beban Mental,\nMenghadapi Kejadian Kampus, hingga Lulus Kuliah & Evaluasi MAPS-15.",
            "author": "Tim Pengembang Jadwal-In! · FIP UPI Psikologi 2026",
            "notes": "Slide 1: Pembuka presentasi. Jelaskan bahwa dokumen dan slide ini adalah panduan komprehensif dari membuka game hingga wisuda/evaluasi akhir."
        },
        # Slide 2: Konsep Dasar
        {
            "theme": "light_2col",
            "title": "Konsep Dasar & Premis Permainan",
            "subtitle": "Simulasi Dinamika Kehidupan Mahasiswa dalam Menghadapi Deadline dan Kesehatan Mental",
            "col1_title": "Apa Itu Jadwal-In!?",
            "col1_body": "• Genre: Roguelike Deckbuilding + RPG Simulasi Akademik.\n• Premis: Pemain menjalani 1 semester penuh (16 Hari / 64 Babak Keputusan).\n• Inti Permainan: Memainkan kartu teknik belajar, kuliah, mengelola energi, meredam stres, dan menuntaskan skripsi (Tugas Akhir).\n• Gaya Visual: School Utility & Student Notebook (kertas memo padat, binder, tinta akademik, tanpa efek neon/glassmorphism).",
            "col2_title": "Tujuan & Kondisi Kemenangan",
            "col2_body": "• Syarat Kemenangan (Victory):\n  1. Menyelesaikan Tugas Akhir (Skripsi) minimal 85% atau 100%.\n  2. Mempertahankan IPK akhir minimal 2.00.\n• Kondisi Kegagalan Fatal (Defeat):\n  1. Burnout Total: Stres 10 selama 3 babak berturut-turut.\n  2. Apathy Drop-Out: Joy 0 selama 4-5 babak berturut-turut.\n  3. Terjegal Presensi: Bolos kuliah tatap muka >= 2 kali.\n  4. Skripsi Menggantung: Semester usai namun progres TA < 85%.",
            "notes": "Slide 2: Konsep dasar dan tujuan game. Tekankan pentingnya keseimbangan antara IPK tinggi dan kesehatan mental."
        },
        # Slide 3: Struktur Waktu
        {
            "theme": "light_2col",
            "title": "Struktur Waktu: 16 Cycle & 4 Chapter",
            "subtitle": "Kalender Semester Terbagi Secara Berimbang ke Dalam 64 Babak Keputusan",
            "col1_title": "Pembagian 4 Chapter Akademik",
            "col1_body": "• Chapter 1: Orientasi (Cycle 1 s.d. 4)\n  Pondasi pemahaman matkul & tugas skala kecil/sedang.\n• Chapter 2: Midterm / UTS (Cycle 5 s.d. 8)\n  Ujian tengah semester, beban tugas meningkat, drafting kartu perdana.\n• Chapter 3: Peak / Masa Kritis (Cycle 9 s.d. 12)\n  Tugas Akhir (skripsi) mulai muncul di meja belajar.\n• Chapter 4: Finale / UAS & Deadline (Cycle 13 s.d. 16)\n  Klimaks pengerjaan skripsi, kalkulasi submit darurat, dan evaluasi KHS.",
            "col2_title": "4 Babak Waktu per Hari (Cycle)",
            "col2_body": "1. Pagi (07.00 - 11.00):\n   Stamina segar, ideal untuk kartu inisiasi cepat & kuliah pagi.\n2. Siang (11.00 - 15.00):\n   Jam kuliah utama kampus, energi mulai terkuras.\n3. Sore (15.00 - 18.00):\n   Waktu transisi, tugas kelompok, atau Power Nap.\n4. Malam (18.00 - 22.00 / Larut):\n   Pilihan: lembur tugas, Night Surge, atau Tidur Nyenyak.",
            "notes": "Slide 3: Struktur waktu. Jelaskan bagaimana setiap hari memiliki 4 babak dan 1 semester diselesaikan dalam 16 hari."
        },
        # Slide 4: Transisi Malam
        {
            "theme": "light_2col",
            "title": "Transisi Pergantian Hari & Beban Mental",
            "subtitle": "Pengaruh Pengelolaan Tugas Aktif Terhadap Pemulihan Fisik dan Tekanan Stres Malam",
            "col1_title": "Mekanisme Transisi Malam ke Pagi",
            "col1_body": "• Pemulihan Energi: +3 Energi masuk di pagi hari berikutnya secara alami.\n• Bonus Tidur Malam: Jika di babak Malam mengambil aksi tidur (Tidur Nyenyak/Nap), Energi pulih PENUH ke 10/10!\n• Pengurangan Joy Pasif: Nilai Joy secara alami berkurang -1 poin akibat kejenuhan rutinitas harian.\n• Reset Kuota Reroll: Kuota kocok ulang kartu tangan kembali menjadi 2x per hari.",
            "col2_title": "3 Zona Dinamika Stres Malam Hari",
            "col2_body": "• Zona 1: Terkendali (Beban Mental <= 5)\n  Tugas dikelola rapi -> Stres Berkurang -1 poin saat tidur malam.\n• Zona 2: Waspada (Beban Mental 6 s.d. 7)\n  Batas ambang toleransi -> Stres Netral (Perubahan Stres = 0).\n• Zona 3: Overload / Kelebihan Beban (Beban Mental >= 8)\n  Terlalu banyak tugas menumpuk -> Stres Pasif Bertambah +1 poin!\n*Tips Emas: Segera selesaikan dan kumpulkan tugas kecil untuk menurunkan beban mental!",
            "notes": "Slide 4: Transisi harian. Jelaskan aturan 3 Zona Beban Mental yang menjadi inti strategi bertahan hidup mahasiswa."
        },
        # Slide 5: Vitals
        {
            "theme": "light_3col",
            "title": "Sistem Vitals: Energi, Joy, & Stres",
            "subtitle": "Tiga Indikator Utama yang Mengatur Batasan Aksi dan Ambang Kritis Mahasiswa (Skala 0-10)",
            "col1_title": "⚡ Energi (0 - 10)",
            "col1_body": "• Bahan bakar untuk beraksi.\n• Kartu teknik butuh 2-5⚡.\n• Jika energi habis, kartu tidak dapat dimainkan.\n• Pulihkan lewat aksi istirahat atau tidur malam.",
            "col2_title": "😊 Joy (0 - 10)",
            "col2_body": "• Kebahagiaan & motivasi intrinsik.\n• Confidence Boost (Joy >= 8): Mengocok ulang hasil undian nilai terendah!\n• Ambang Bahaya: Joy = 0 selama 4-5 babak memicu kekalahan Apathy Drop-Out.",
            "col3_title": "🔥 Stres (0 - 10)",
            "col3_body": "• Tekanan mental & kecemasan.\n• High Stress (Stres >= 8): Efisiensi pengerjaan tugas turun menjadi 0.75x.\n• Ambang Bahaya: Stres = 10 selama 3 babak memicu kekalahan Total Burnout.",
            "notes": "Slide 5: Vitals utama. Tekankan bahwa mengabaikan Joy atau membiarkan Stres 10 akan langsung berakibat fatal."
        },
        # Slide 6: Karakter Part 1
        {
            "theme": "light_3col",
            "title": "Karakter Mahasiswa (1): Raden, Nirmala, Celyn",
            "subtitle": "Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik",
            "col1_title": "Raden (CHR-01)",
            "col1_body": "• Humas (FIKOM) · ENFJ · 20 SKS\n• Awal: 9⚡ · 6 Joy · 0 Stres\n• Trait: Social Butterfly\n• (+) Nongkrong memberi bonus +2 Joy & +7 Pemahaman acak.\n• (-) Konsumsi energi +1⚡ lebih boros saat belajar di babak Malam.",
            "col2_title": "Nirmala (CHR-02)",
            "col2_body": "• Sastra (FIB) · INFP · 21 SKS\n• Awal: 7⚡ · 5 Joy · 1 Stres\n• Trait: Nocturnal Muse\n• (+) Babak Malam melipatgandakan progres & pemahaman 1.75x!\n• (-) Babak Pagi kartu sisa 2 dan pemulihan istirahat dipotong 50%.",
            "col3_title": "Celyn (CHR-03)",
            "col3_body": "• DKV (FSRD) · ISFP · 22 SKS\n• Awal: 9⚡ · 5 Joy · 3 Stres\n• Trait: Perfectionist Touch\n• (+) Progres tugas bisa tembus 120% (Jaminan Nilai A Mutlak).\n• (-) Stres +1 tiap main kartu progres besar; efisiensi Tugas Akhir -5%.",
            "notes": "Slide 6: Karakter bagian 1. Jelaskan Raden (sosial), Nirmala (malam), dan Celyn (perfeksionis)."
        },
        # Slide 7: Karakter Part 2
        {
            "theme": "light_3col",
            "title": "Karakter Mahasiswa (2): Fabian, Divan, Sheva",
            "subtitle": "Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik",
            "col1_title": "Fabian (CHR-04)",
            "col1_body": "• Manajemen (FEB) · ENTJ · 24 SKS\n• Awal: 10⚡ · 4 Joy · 1 Stres\n• Trait: Pragmatic Hustler\n• (+) Starter deck 8 kartu (Side Hustle: kans joki tugas A- & bonus stat).\n• (-) Jika 1 hari penuh tidak istirahat sama sekali, pagi -2 Energi.",
            "col2_title": "Divan (CHR-05)",
            "col2_body": "• Pend. B. Inggris · ESFJ · 21 SKS\n• Awal: 8⚡ · 7 Joy · 0 Stres\n• Trait: Reflective Learner\n• (+) Pemahaman dari istirahat naik 2.5x dan semua istirahat +2⚡.\n• (-) Kartu progres murni tanpa pemahaman dipotong -15% efisiensi.",
            "col3_title": "Sheva (CHR-06)",
            "col3_body": "• Informatika · INTJ · 23 SKS\n• Awal: 8⚡ · 5 Joy · 2 Stres\n• Trait: Deep Architect\n• (+) Saat The Zone aktif: efisiensi +30% & diskon konsumsi -2⚡.\n• (-) Nongkrong mengurangi -1⚡; tugas kecil +10% progres pengerjaan.",
            "notes": "Slide 7: Karakter bagian 2. Jelaskan Fabian (hustler), Divan (reflektif), dan Sheva (arsitek analitis)."
        },
        # Slide 8: Main Menu PG-01
        {
            "theme": "light_with_ss",
            "title": "Layar Menu Utama (PG-01: Main Menu)",
            "subtitle": "Titik Masuk Utama Pemain ke Dalam Pengalaman Belajar Jadwal-In!",
            "explanation": "• Mulai Semester Baru: Memulai run dari pemilihan 6 karakter.\n• Lanjut Semester: Melanjutkan run aktif yang tersimpan otomatis di browser.\n• Cara Bermain: Pilihan panduan teks cepat atau masuk Mode Tutorial Driver.js.\n• Galeri Ending & Arsip: Memeriksa 10 koleksi kartu ending dan catatan semester lalu.\n• Pengaturan Audio: Mengatur volume suara dan memilih 4 varian preset musik ambience.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Layar Menu Utama (PG-01) di Sini]",
            "ss_sub": "Tangkapan layar halaman depan game menampilkan meja belajar kayu, buku catatan, dan 5 tombol menu utama.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 8: Menu utama. Beri tahu audiens bahwa screenshot PG-01 dapat dipasang di kotak kanan."
        },
        # Slide 9: Character Select PG-02
        {
            "theme": "light_with_ss",
            "title": "Layar Pemilihan Karakter (PG-02)",
            "subtitle": "Menentukan Gaya Bermain, Beban SKS, dan Strategi Menghadapi Semester",
            "explanation": "• Katalog 6 Mahasiswa: Klik salah satu kartu karakter untuk melihat lembar berkas akademiknya.\n• Lembar Bio Dossier: Menampilkan MBTI, jurusan, beban total SKS (20-24 SKS), dan stat awal.\n• Analisis Trait: Membaca kekuatan unik dan kelemahan karakter secara mendalam.\n• Jadwal Skripsi: Mengetahui timing munculnya Tugas Akhir (Midterm atau Peak).\n• Konfirmasi: Klik tombol emas 'Pilih Karakter & Masuk Semester' untuk memulai hari pertama.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Layar Pemilihan Karakter (PG-02) di Sini]",
            "ss_sub": "Tangkapan layar layar pemilihan 6 karakter, lembar bio dossier mahasiswa, dan rincian daftar mata kuliah.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 9: Layar pemilihan karakter. Jelaskan perbedaan beban SKS dan pengaruh trait terhadap gaya bermain."
        },
        # Slide 10: Gameplay PG-03
        {
            "theme": "light_with_ss",
            "title": "Panggung Utama Permainan (PG-03: Gameplay)",
            "subtitle": "Tata Letak Panggung Tetap 16:9 Meja Belajar Mahasiswa Tanpa Scroll Halaman",
            "explanation": "• HUD Bilah Atas: Kalender (Cycle & Babak), Bar Vitals (⚡, Joy, Stres), dan Gauge Beban Mental (maks 6).\n• Area Tengah: Tray Kondisi aktif (The Zone/High Stress) dan Daftar Tugas Aktif dengan status progres.\n• Area Bawah: Kipas 3 kartu tangan, Inspektur Kartu, tombol Istirahat Cepat, Reroll, dan tombol 'Kerjakan!'.\n• Dock Samping Kanan: Tab cepat Action Log, Deck Tracker, dan tombol shortcut [Tab] Transkrip KHS.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Panggung Gameplay (PG-03) di Sini]",
            "ss_sub": "Tangkapan layar antarmuka gameplay utuh: HUD atas, tugas di tengah, kartu di bawah, dan dock kanan.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 10: Gameplay utama. Jelaskan anatomi tata letak panggung 16:9 yang menyerupai meja belajar nyata."
        },
        # Slide 11: Kartu Teknik
        {
            "theme": "light_2col",
            "title": "Mekanika Kartu Teknik & Siklus Deck",
            "subtitle": "Bagaimana Kartu Ditarik, Dikelola, dan Dimainkan untuk Menyelesaikan Tugas",
            "col1_title": "Siklus Penarikan Kartu (Deck Cycle)",
            "col1_body": "• Starter Deck: Memulai dengan 7 kartu teknik dasar (8 kartu untuk Fabian).\n• Draw Hand: Menarik 3 kartu secara otomatis di awal setiap babak.\n• Reroll Kuota: 2x kesempatan mengocok ulang 3 kartu tangan per Cycle.\n• Reshuffle Otomatis: Saat Draw Pile kosong, kartu di Discard Pile otomatis dikocok kembali secara deterministik.",
            "col2_title": "Anatomi & Atribut Kartu Teknik",
            "col2_body": "• Biaya Energi (⚡): Mengurangi stamina karakter (-2⚡ hingga -5⚡).\n• Progres Pengerjaan: Poin yang disalurkan ke tugas target.\n• Poin Pemahaman: Wawasan materi yang masuk ke Shared Course Pool.\n• Syarat Waktu: Jam berlakunya kartu (Pagi, Siang, Sore, Malam, atau Bebas).\n• Efek Prioritas: Mengunci stat karakter dan kebal terhadap penalti lain pada babak tersebut (mis. Temptation Bundling).",
            "notes": "Slide 11: Sistem kartu teknik. Tekankan pentingnya memperhatikan syarat waktu dan biaya energi pada kartu."
        },
        # Slide 12: Quick Rest
        {
            "theme": "light_with_ss",
            "title": "Aksi Istirahat Cepat (Quick Rest Modal)",
            "subtitle": "Solusi Pemulihan Stamina Saat Kehabisan Energi atau Mengalami Kejenuhan Mental",
            "explanation": "• Pilihan Istirahat Positif:\n  - Power Nap: +5⚡, +2 Joy, -3 Stres (Sangat kuat di babak Siang).\n  - Tidur Nyenyak: +10⚡ (Penuh), +4 Joy, -6 Stres (Efek 1.5x di babak Malam).\n  - Nongkrong: +5⚡, +6 Joy, -5 Stres (Set Joy = 8 jika Joy < 5).\n  - Podcast: +3⚡, +3 Joy, -3 Stres, +6 Pemahaman matkul acak.\n• Jebakan Istirahat Negatif:\n  - Doomscrolling: -2⚡, +4 Stres, efektivitas belajar turun 20%.\n  - Nongkrong Kemaleman: -5⚡, konsumsi energi babak berikutnya 2x lipat!",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Modal Istirahat Cepat di Sini]",
            "ss_sub": "Tangkapan layar modal istirahat cepat yang menampilkan kartu Power Nap, Nongkrong, dan Tidur Nyenyak.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 12: Istirahat cepat. Ingatkan pemain agar tidak terjebak doomscrolling saat stres."
        },
        # Slide 13: Sistem Tugas
        {
            "theme": "light_2col",
            "title": "Sistem Tugas & Shared Course Pool",
            "subtitle": "Hubungan Antara Pengerjaan Tugas dan Pengumpulan Poin Pemahaman per Mata Kuliah",
            "col1_title": "4 Skala Tugas & Masa Aktif (Lifespan)",
            "col1_body": "• Skala Kecil: Target 30 pt · Beban 1 · Batas 20 Babak (5 Hari).\n• Skala Sedang: Target 50 pt · Beban 2 · Batas 28 Babak (7 Hari).\n• Skala Besar: Target 75 pt · Beban 3 · Batas 40 Babak (10 Hari).\n• Tugas Akhir: Target 100 pt · Beban 4 · Berlaku hingga akhir semester.\n*Peringatan: Tugas yang melewati batas waktu akan GUGUR (EXPIRED) dan bernilai E!",
            "col2_title": "Shared Course Pool & Multiplier",
            "col2_body": "• Wadah Pemahaman Bersama (0 - 120 pt):\n  Poin pemahaman dikumpulkan per mata kuliah, bukan per lembar tugas.\n• Multiplier Kecepatan Pengerjaan:\n  - Pemahaman 0-30 pt: 1.0x kecepatan standar.\n  - Pemahaman 31-70 pt: 1.35x lebih cepat.\n  - Pemahaman 71-100 pt: 1.70x lebih cepat.\n  - Pemahaman 101-120 pt: 2.0x (Puncak Produktivitas)!",
            "notes": "Slide 13: Sistem tugas dan pemahaman. Jelaskan konsep Shared Course Pool di mana rajin kuliah mempercepat nugas."
        },
        # Slide 14: The 85% Rule
        {
            "theme": "light_with_ss",
            "title": "Penyerahan Tugas: Normal vs The 85% Rule",
            "subtitle": "Strategi Mengumpulkan Tugas Tuntas 100% atau Mengambil Opsi Kompromi Cepat",
            "explanation": "• Normal Submit (Progres 100%):\n  - Tugas diserahkan dalam kondisi paripurna.\n  - Nilai huruf diundi murni dari pemahaman mata kuliah di Shared Course Pool.\n  - Membuka peluang predikat nilai A dan A-.\n• The 85% Rule / Clutch Submit (Khusus Tugas Akhir):\n  - Aktif di Chapter 4 (Cycle 13-16) jika progres skripsi minimal 85%.\n  - Opsi penyelamat kelulusan saat waktu semester sudah sangat kritis.\n  - Penalti: Nilai akhir skripsi diturunkan 1 tier (misal A menjadi B+).\n  - Prinsip Mahasiswa: 'Done is better than perfect!'",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Pop-up Penyerahan Tugas di Sini]",
            "ss_sub": "Tangkapan layar pop-up konfirmasi pengumpulan tugas lengkap dengan tombol Submit 100% dan The 85% Rule.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 14: Penyerahan tugas. Tekankan bahwa The 85% Rule adalah penyelamat kelulusan yang sah."
        },
        # Slide 15: Lecture Banner
        {
            "theme": "light_with_ss",
            "title": "Perkuliahan & Presensi (PG-08: Lecture Banner)",
            "subtitle": "Menghadiri Kuliah untuk Poin Pemahaman Tinggi vs Bahaya Drop Out Presensi",
            "explanation": "• Spanduk Perkuliahan (Lecture Banner):\n  - Muncul di babak tertentu memberitahukan kelas tatap muka.\n  - Menghadiri kelas butuh 2⚡ dan memberi +10 s.d. +15 poin pemahaman seketika!\n• Menimbang Keputusan Bolos:\n  - Pemain bisa bolos untuk memakai babak tersebut tidur atau mengejar deadline tugas lain.\n• Toleransi Presensi Sangat Ketat:\n  - Toleransi bolos kampus hanya MAKSIMAL 1 KALI.\n  - Bolos kedua kalinya (>= 2x bolos) langsung memicu Drop Out Presensi (END_09)!",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Spanduk Perkuliahan di Sini]",
            "ss_sub": "Tangkapan layar banner perkuliahan emas di atas layar yang menampilkan info kelas dan tombol hadir/bolos.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 15: Kuliah dan presensi. Ingatkan aturan mutlak: jangan pernah bolos kuliah lebih dari 1 kali."
        },
        # Slide 16: Campus Event
        {
            "theme": "light_with_ss",
            "title": "Event Kampus Dinamis & Perisai Mental (PG-07)",
            "subtitle": "Ujian Regulasi Diri Melalui Pilihan Buta Kualitatif dan Mitigasi Distraksi",
            "explanation": "• Dilema Nyata Mahasiswa: Ajakan nongkrong kawan lama, wifi mati, tawaran panitia BEM, godaan belanja, laptop error.\n• Sistem Pilihan Buta (Covert Blind Choice): Angka pasti stat disembunyikan; hanya memuat indikator kualitatif (⚡, Mood, Akademik) agar pemain memilih sesuai regulasi dirinya.\n• Perisai Regulasi Diri:\n  - WOOP Framework (TEK_13): Menahan lonjakan stres event maksimal menjadi +1.\n  - Premortem Analysis (TEK_14): Mencegah kehilangan stamina akibat insiden tak terduga.\n  - Flow State (TEK_29): Kebal terhadap distraksi sosial.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Modal Kejadian Kampus di Sini]",
            "ss_sub": "Tangkapan layar modal event kampus dengan narasi cerita, badge ikon kualitatif, dan 2-3 tombol pilihan.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 16: Event kampus. Jelaskan bahwa event ini melatih ketegasan mahasiswa dalam mengelola prioritas."
        },
        # Slide 17: Draft & Thinning
        {
            "theme": "light_with_ss",
            "title": "Transisi Chapter: Card Draft & Thinning",
            "subtitle": "Memperkuat dan Merampingkan Deck di Akhir Chapter 1, Chapter 2, dan Chapter 3",
            "explanation": "• Card Drafting (PG-05):\n  - Sistem menyajikan 3 kartu teknik baru secara acak.\n  - Pemain memilih 1 kartu untuk memperkuat strategi belajar ke depan.\n  - Prioritaskan kartu yang menutup kelemahan karakter (misal kartu penurun stres atau inisiasi).\n• Deck Thinning (PG-06):\n  - Pemain dapat memilih 1 kartu yang membebani untuk dihapus permanen dari deck.\n  - Membuang kartu berbiaya tinggi membuat kartu-kartu unggulan lebih sering ditarik ke tangan.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Modal Card Drafting di Sini]",
            "ss_sub": "Tangkapan layar modal draft kartu menampilkan 3 kartu teknik besar beserta tombol pilih kartu.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 17: Transisi chapter. Jelaskan manfaat merampingkan deck (deck thinning) untuk efisiensi penarikan kartu."
        },
        # Slide 18: Sidebar KHS
        {
            "theme": "light_with_ss",
            "title": "Sidebar Akademik & Transkrip KHS (PG-04)",
            "subtitle": "Akses Cepat Meninjau Nilai Sementara, SKS, dan Progres Skripsi Kapan Saja via [Tab]",
            "explanation": "• Navigasi Praktis: Tekan tombol [Tab] pada keyboard kapan saja untuk membuka/menutup laci transkrip.\n• Informasi yang Ditampilkan:\n  - Indeks Prestasi Kumulatif (IPK) sementara.\n  - Rincian seluruh mata kuliah semester ini beserta bobot SKS.\n  - Poin pemahaman materi yang telah terkumpul (0-120 pt) per mata kuliah.\n  - Estimasi nilai huruf sementara (A s.d. E).\n  - Bar pelacak progres penyelesaian Tugas Akhir (skripsi).",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Drawer Sidebar Akademik di Sini]",
            "ss_sub": "Tangkapan layar drawer transkrip nilai akademik dari sisi kanan layar lengkap dengan tabel KHS.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 18: Sidebar KHS. Ajarkan pemain untuk rutin mengecek nilai via shortcut [Tab]."
        },
        # Slide 19: Tutorial 8 Langkah
        {
            "theme": "light_with_ss",
            "title": "Tutorial Interaktif: Tur UI 8 Langkah",
            "subtitle": "Sorotan Terpandu Menggunakan Driver.js Bertema Lembaran Kertas Mahasiswa",
            "explanation": "• 8 Langkah Pengenalan Antarmuka:\n  1. Vitals Bar (#tutorial-vitals): Bar Energi, Joy, Stres, dan Beban Mental.\n  2. Kalender Semester (#tutorial-cycle-phase): Hari 1-16 dan 4 Babak Waktu.\n  3. Tugas Aktif (#tutorial-active-tasks): Memilih tugas sasaran belajar.\n  4. Tangan Kartu (#tutorial-hand-cards): 3 kartu teknik yang ditarik.\n  5. Inspektur Kartu (#tutorial-card-inspector): Rincian biaya & efek kartu.\n  6. Aksi Cepat (#tutorial-quick-actions): Tombol Istirahat Cepat & Reroll.\n  7. Tombol Eksekusi (#tutorial-execute-button): Tombol 'Kerjakan!'.\n  8. Edge Dock (#tutorial-edge-dock): Deck tracker, log aksi, dan KHS [Tab].",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Popover Tur Tutorial Driver.js di Sini]",
            "ss_sub": "Tangkapan layar salah satu langkah popover tutorial Driver.js dengan bingkai sorotan dan tombol Lanjut.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 19: Tur tutorial. Jelaskan 8 langkah orientasi awal bagi pemain baru."
        },
        # Slide 20: Tutorial Guided Demo
        {
            "theme": "light_2col",
            "title": "Tutorial Interaktif: Praktik Siklus 1 Hari",
            "subtitle": "Simulasi Terpandu Memainkan Cycle 1 Penuh (Pagi hingga Malam) Sebelum Game Asli",
            "col1_title": "Misi Praktik 4 Babak Terpandu",
            "col1_body": "• Pagi: Klik kartu Pomodoro, pilih tugas Rangkuman Jurnal, klik 'Kerjakan!'.\n• Siang: Perhatikan energi yang berkurang; ambil Istirahat Cepat (Power Nap) untuk mengisi ulang stamina.\n• Sore: Mainkan kartu belajar sekali lagi hingga tugas mencapai 100%, lalu klik 'Kumpulkan!'.\n• Malam: Akhiri hari dengan istirahat malam (Tidur Nyenyak) untuk menyambut hari ke-2.",
            "col2_title": "Sandbox Aman & Penyelesaian",
            "col2_body": "• Data Asli Aman 100%:\n  Mode tutorial berjalan di memori sandbox terpisah tanpa mengubah save game aktif pemain di localStorage.\n• Tutorial Completion Modal:\n  Menampilkan ucapan selamat dan menyediakan dua opsi navigasi:\n  1. 'Mulai Semester Baru' (langsung ke seleksi karakter).\n  2. 'Kembali ke Menu Utama'.",
            "notes": "Slide 20: Guided demo cycle 1. Tekankan bahwa mode tutorial memberi pengalaman nyata tanpa risiko."
        },
        # Slide 21: 6 Victory Endings
        {
            "theme": "light_3col",
            "title": "Evaluasi Akhir: 6 Ending Kemenangan",
            "subtitle": "Predikat Kelulusan Mahasiswa Berdasarkan Capaian IPK Akhir dan Keseimbangan Batin",
            "col1_title": "END_01: Golden Graduate",
            "col1_body": "• Tier S (Cum Laude)\n• Tugas Akhir Tuntas (100%)\n• IPK >= 3.51 · Joy >= 7 · Stres <= 4\n• Lulus sempurna dengan tubuh bugar dan jiwa bahagia!",
            "col2_title": "END_02: Hollow Achiever",
            "col2_body": "• Tier A (Kemenangan Hampa)\n• Tugas Akhir Tuntas (100%) · IPK >= 3.51\n• Krisis batin: Joy <= 3 ATAU Stres >= 8\n• IPK tinggi dibayar dengan separuh jiwa yang hancur.",
            "col3_title": "END_03: Balanced Journey",
            "col3_body": "• Tier A (Harmoni Kehidupan)\n• Tugas Akhir Tuntas (100%)\n• IPK 3.00 - 3.50 · Joy >= 6 · Stres <= 7\n• Nilai sangat baik dengan persahabatan & hati yang utuh.\n\n*Ending Lainnya:\nEND_04 (Pragmatic Survivor): IPK 2.76-2.99\nEND_05 (85% Clutch): Lulus darurat skripsi\nEND_06 (Barely Made It): IPK 2.00-2.75",
            "notes": "Slide 21: Ending kemenangan bagian atas (END_01, END_02, END_03)."
        },
        # Slide 22: 4 Defeat Endings
        {
            "theme": "light_2col",
            "title": "Evaluasi Akhir: 4 Ending Kekalahan (Defeat)",
            "subtitle": "Empat Skenario Kegagalan Fatal yang Wajib Dihindari Sepanjang Semester",
            "col1_title": "END_07: The Total Burnout (Tier F)",
            "col1_body": "• Pemicu: Nilai Stres mencapai angka 10 selama 3 babak berturut-turut.\n• Dampak: Karakter tumbang di kamar kos akibat kelelahan ekstrem dan dipaksa istirahat total oleh dokter.",
            "col2_title": "END_08: The Apathy Drop-Out (Tier F)",
            "col2_body": "• Pemicu: Nilai Joy berada di angka 0 selama 4 hingga 5 babak berturut-turut.\n• Dampak: Kehilangan motivasi belajar total (mati rasa). Menutup laptop dan membiarkan batas waktu pendaftaran semester terlewat.",
            "notes": "Slide 22: Ending kekalahan (Burnout, Apathy, Attendance Trap, Unfinished Semester)."
        },
        # Slide 23: Layar Ending PG-11
        {
            "theme": "light_with_ss",
            "title": "Layar Ending & Cermin MAPS-15 (PG-11)",
            "subtitle": "Klimaks Evaluasi Akhir: Piagam Kelulusan, Transkrip KHS, dan Refleksi Regulasi Diri",
            "explanation": "• Komponen Evaluasi di Layar Hasil Akhir:\n  1. Piagam Gelar Kelulusan: Menampilkan kartu ending, tier kelulusan (S/A/B/C/F), dan kutipan refleksi diri.\n  2. Transkrip KHS Final: Tabel resmi nilai akhir mata kuliah dan angka mutlak IPK kelulusan.\n  3. Cermin Perilaku MAPS-15: Mengukur 3 dimensi (Inisiasi Tugas, Manajemen Waktu, Ketekunan Fokus) lengkap dengan bukti perilaku bermain konkret.\n  4. Kode Telemetri: Kode ringkas terenkripsi untuk disalin ke Google Form evaluasi pelatihan.",
            "ss_title": "📸 TEMPAT TANGKAPAN LAYAR",
            "ss_desc": "[CATATAN SCREENSHOT: Masukkan Screenshot Layar Ending (PG-11) di Sini]",
            "ss_sub": "Tangkapan layar layar ending lengkap dengan piagam kelulusan, transkrip KHS, dan tab cermin MAPS-15.\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)",
            "notes": "Slide 23: Layar ending PG-11. Tekankan nilai edukatif dari Cermin Perilaku MAPS-15."
        },
        # Slide 24: Side Features
        {
            "theme": "light_3col",
            "title": "Fitur Pendukung & Quality of Life (QoL)",
            "subtitle": "Berbagai Fasilitas Tambahan untuk Kenyamanan dan Kedalaman Pengalaman Bermain",
            "col1_title": "Web Audio & Preset",
            "col1_body": "• Audio sintetis prosedural tanpa beban aset berat.\n• 4 Preset Ambience:\n  1. Lo-Fi Cozy Study\n  2. Kafe Kampus Ramai\n  3. Hujan & Perpustakaan\n  4. Hening Malam Kos\n• Fitur Focus Ducking otomatis.",
            "col2_title": "Dock & Log Pelacak",
            "col2_body": "• Action Log: Buku harian yang mencatat setiap aksi kartu, istirahat, dan event secara kronologis.\n• Deck Tracker: Memeriksa isi Draw Pile, Discard Pile, dan Exhaust Pile secara langsung.",
            "col3_title": "Shortcut & Galeri",
            "col3_body": "• Tombol [Tab]: Akses instan ke Sidebar Transkrip KHS.\n• Tombol [Esc]: Pause Menu.\n• Galeri Ending: Koleksi kartu 10 ending yang pernah diraih.\n• Arsip Run: Rekap riwayat semester lampau.",
            "notes": "Slide 24: Side features. Jelaskan fitur-fitur QoL seperti preset musik ambience dan shortcut keyboard."
        },
        # Slide 25: Closing Rules
        {
            "theme": "dark",
            "kicker": "STRATEGI EMAS KELULUSAN CUM LAUDE",
            "title": "5 Golden Rules Mahasiswa Berprestasi",
            "subtitle": "Rangkuman Kunci Menaklukkan Satu Semester Penuh di Jadwal-In!",
            "body": "1. Presensi Mutlak: Jangan pernah bolos kuliah tatap muka lebih dari 1 kali!\n2. Kendalikan Beban: Jaga Beban Mental selalu <= 6 agar tidur malam mengurangi stres.\n3. Tidur Berkualitas: Ambil istirahat malam agar Energi terisi penuh 10/10 setiap pagi.\n4. Kompromi Skripsi: Done is better than perfect! Pakai The 85% Rule jika waktu kritis.\n5. Rawat Jiwa: IPK 4.00 tidak ada artinya jika berakhir di ranjang rumah sakit akibat Burnout!",
            "author": "Selamat Belajar & Raih Mahakarya Paripurnamu di Jadwal-In!",
            "notes": "Slide 25: Rangkuman 5 aturan emas. Tutup presentasi dan buka sesi tanya jawab."
        }
    ]

    for s_data in slides_data:
        slide = prs.slides.add_slide(blank_layout)

        # Set speaker notes
        if "notes" in s_data:
            notes_slide = slide.notes_slide
            text_frame = notes_slide.notes_text_frame
            text_frame.text = s_data["notes"]

        if s_data["theme"] == "dark":
            # Dark Background
            bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
            bg.fill.solid()
            bg.fill.fore_color.rgb = C_DARK_BG
            bg.line.fill.background()

            # Kicker
            if "kicker" in s_data:
                tx_k = slide.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.333), Inches(0.5))
                tf_k = tx_k.text_frame
                p_k = tf_k.paragraphs[0]
                p_k.alignment = PP_ALIGN.CENTER
                r_k = p_k.add_run()
                r_k.text = s_data["kicker"]
                r_k.font.name = "Arial"
                r_k.font.size = Pt(12)
                r_k.font.bold = True
                r_k.font.color.rgb = C_GOLD

            # Title
            tx_t = slide.shapes.add_textbox(Inches(1.0), Inches(1.3), Inches(11.333), Inches(1.2))
            tf_t = tx_t.text_frame
            p_t = tf_t.paragraphs[0]
            p_t.alignment = PP_ALIGN.CENTER
            r_t = p_t.add_run()
            r_t.text = s_data["title"]
            r_t.font.name = "Arial"
            r_t.font.size = Pt(36)
            r_t.font.bold = True
            r_t.font.color.rgb = C_TEXT_LIGHT

            # Subtitle
            tx_s = slide.shapes.add_textbox(Inches(1.5), Inches(2.4), Inches(10.333), Inches(0.8))
            tf_s = tx_s.text_frame
            p_s = tf_s.paragraphs[0]
            p_s.alignment = PP_ALIGN.CENTER
            r_s = p_s.add_run()
            r_s.text = s_data["subtitle"]
            r_s.font.name = "Arial"
            r_s.font.size = Pt(16)
            r_s.font.color.rgb = C_LINE

            # Divider line
            line_shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(5.666), Inches(3.3), Inches(2.0), Inches(0.04))
            line_shape.fill.solid()
            line_shape.fill.fore_color.rgb = C_GOLD
            line_shape.line.fill.background()

            # Body text box
            if "body" in s_data:
                tx_b = slide.shapes.add_textbox(Inches(2.0), Inches(3.6), Inches(9.333), Inches(2.5))
                tf_b = tx_b.text_frame
                tf_b.word_wrap = True
                p_b = tf_b.paragraphs[0]
                p_b.alignment = PP_ALIGN.CENTER
                r_b = p_b.add_run()
                r_b.text = s_data["body"]
                r_b.font.name = "Arial"
                r_b.font.size = Pt(14)
                r_b.font.color.rgb = C_TEXT_LIGHT

            # Author
            if "author" in s_data:
                tx_a = slide.shapes.add_textbox(Inches(1.0), Inches(6.5), Inches(11.333), Inches(0.5))
                tf_a = tx_a.text_frame
                p_a = tf_a.paragraphs[0]
                p_a.alignment = PP_ALIGN.CENTER
                r_a = p_a.add_run()
                r_a.text = s_data["author"]
                r_a.font.name = "Arial"
                r_a.font.size = Pt(12)
                r_a.font.color.rgb = RGBColor(0xA3, 0x82, 0x62)

        else:
            # Light Background
            bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
            bg.fill.solid()
            bg.fill.fore_color.rgb = C_LIGHT_BG
            bg.line.fill.background()

            # Header Title
            tx_t = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.733), Inches(0.6))
            tf_t = tx_t.text_frame
            p_t = tf_t.paragraphs[0]
            r_t = p_t.add_run()
            r_t.text = s_data["title"]
            r_t.font.name = "Arial"
            r_t.font.size = Pt(22)
            r_t.font.bold = True
            r_t.font.color.rgb = C_TEXT_DARK

            # Header Subtitle
            tx_s = slide.shapes.add_textbox(Inches(0.8), Inches(0.95), Inches(11.733), Inches(0.4))
            tf_s = tx_s.text_frame
            p_s = tf_s.paragraphs[0]
            r_s = p_s.add_run()
            r_s.text = s_data["subtitle"]
            r_s.font.name = "Arial"
            r_s.font.size = Pt(12.5)
            r_s.font.color.rgb = C_TEXT_MUTED

            # Divider line
            line_shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.4), Inches(11.733), Inches(0.02))
            line_shape.fill.solid()
            line_shape.fill.fore_color.rgb = C_LINE
            line_shape.line.fill.background()

            if s_data["theme"] == "light_2col":
                col_w = Inches(5.666)
                col_h = Inches(5.3)
                col_y = Inches(1.65)

                # Col 1
                c1_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), col_y, col_w, col_h)
                c1_bg.fill.solid()
                c1_bg.fill.fore_color.rgb = C_CARD_BG
                c1_bg.line.color.rgb = C_LINE

                c1_tx = slide.shapes.add_textbox(Inches(1.0), col_y + Inches(0.2), col_w - Inches(0.4), col_h - Inches(0.4))
                c1_tf = c1_tx.text_frame
                c1_tf.word_wrap = True
                p1 = c1_tf.paragraphs[0]
                r1 = p1.add_run()
                r1.text = s_data["col1_title"] + "\n\n"
                r1.font.name = "Arial"
                r1.font.size = Pt(14)
                r1.font.bold = True
                r1.font.color.rgb = C_TEXT_DARK
                r2 = p1.add_run()
                r2.text = s_data["col1_body"]
                r2.font.name = "Arial"
                r2.font.size = Pt(11.5)
                r2.font.color.rgb = C_TEXT_MUTED

                # Col 2
                c2_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.866), col_y, col_w, col_h)
                c2_bg.fill.solid()
                c2_bg.fill.fore_color.rgb = C_CARD_WARM
                c2_bg.line.color.rgb = C_LINE

                c2_tx = slide.shapes.add_textbox(Inches(7.066), col_y + Inches(0.2), col_w - Inches(0.4), col_h - Inches(0.4))
                c2_tf = c2_tx.text_frame
                c2_tf.word_wrap = True
                p2 = c2_tf.paragraphs[0]
                r3 = p2.add_run()
                r3.text = s_data["col2_title"] + "\n\n"
                r3.font.name = "Arial"
                r3.font.size = Pt(14)
                r3.font.bold = True
                r3.font.color.rgb = C_TEXT_DARK
                r4 = p2.add_run()
                r4.text = s_data["col2_body"]
                r4.font.name = "Arial"
                r4.font.size = Pt(11.5)
                r4.font.color.rgb = C_TEXT_MUTED

            elif s_data["theme"] == "light_3col":
                col_w = Inches(3.644)
                col_h = Inches(5.3)
                col_y = Inches(1.65)

                for c_idx in range(3):
                    c_x = Inches(0.8) + c_idx * Inches(4.044)
                    c_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, c_x, col_y, col_w, col_h)
                    c_bg.fill.solid()
                    c_bg.fill.fore_color.rgb = C_CARD_BG
                    c_bg.line.color.rgb = C_LINE

                    title_key = f"col{c_idx+1}_title"
                    body_key = f"col{c_idx+1}_body"

                    c_tx = slide.shapes.add_textbox(c_x + Inches(0.2), col_y + Inches(0.2), col_w - Inches(0.4), col_h - Inches(0.4))
                    c_tf = c_tx.text_frame
                    c_tf.word_wrap = True
                    p = c_tf.paragraphs[0]
                    r_t = p.add_run()
                    r_t.text = s_data.get(title_key, "") + "\n\n"
                    r_t.font.name = "Arial"
                    r_t.font.size = Pt(13)
                    r_t.font.bold = True
                    r_t.font.color.rgb = C_TEXT_DARK
                    r_b = p.add_run()
                    r_b.text = s_data.get(body_key, "")
                    r_b.font.name = "Arial"
                    r_b.font.size = Pt(10.5)
                    r_b.font.color.rgb = C_TEXT_MUTED

            elif s_data["theme"] == "light_with_ss":
                left_w = Inches(5.5)
                right_w = Inches(5.833)
                col_y = Inches(1.65)
                col_h = Inches(5.3)

                # Left Text Card
                l_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), col_y, left_w, col_h)
                l_bg.fill.solid()
                l_bg.fill.fore_color.rgb = C_CARD_BG
                l_bg.line.color.rgb = C_LINE

                l_tx = slide.shapes.add_textbox(Inches(1.0), col_y + Inches(0.2), left_w - Inches(0.4), col_h - Inches(0.4))
                l_tf = l_tx.text_frame
                l_tf.word_wrap = True
                p_l = l_tf.paragraphs[0]
                r_l1 = p_l.add_run()
                r_l1.text = "Poin Kunci & Panduan Layar\n\n"
                r_l1.font.name = "Arial"
                r_l1.font.size = Pt(14)
                r_l1.font.bold = True
                r_l1.font.color.rgb = C_TEXT_DARK
                r_l2 = p_l.add_run()
                r_l2.text = s_data.get("explanation", "")
                r_l2.font.name = "Arial"
                r_l2.font.size = Pt(11)
                r_l2.font.color.rgb = C_TEXT_MUTED

                # Right Screenshot Placeholder Box
                r_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.7), col_y, right_w, col_h)
                r_bg.fill.solid()
                r_bg.fill.fore_color.rgb = C_SS_BG
                r_bg.line.color.rgb = C_SS_BORDER
                r_bg.line.width = Pt(2)

                r_tx = slide.shapes.add_textbox(Inches(6.9), col_y + Inches(0.8), right_w - Inches(0.4), col_h - Inches(1.6))
                r_tf = r_tx.text_frame
                r_tf.word_wrap = True
                p_r1 = r_tf.paragraphs[0]
                p_r1.alignment = PP_ALIGN.CENTER
                r_r1 = p_r1.add_run()
                r_r1.text = s_data.get("ss_title", "") + "\n\n"
                r_r1.font.name = "Arial"
                r_r1.font.size = Pt(14)
                r_r1.font.bold = True
                r_r1.font.color.rgb = C_GOLD

                p_r2 = r_tf.add_paragraph()
                p_r2.alignment = PP_ALIGN.CENTER
                r_r2 = p_r2.add_run()
                r_r2.text = s_data.get("ss_desc", "") + "\n\n"
                r_r2.font.name = "Arial"
                r_r2.font.size = Pt(11.5)
                r_r2.font.bold = True
                r_r2.font.color.rgb = C_TEXT_DARK

                p_r3 = r_tf.add_paragraph()
                p_r3.alignment = PP_ALIGN.CENTER
                r_r3 = p_r3.add_run()
                r_r3.text = s_data.get("ss_sub", "")
                r_r3.font.name = "Arial"
                r_r3.font.size = Pt(10.5)
                r_r3.font.italic = True
                r_r3.font.color.rgb = C_TEXT_MUTED

    prs.save(PPTX_OUT_LOCAL)
    prs.save(PPTX_OUT_DEST)
    print(f"PPTX successfully created at:\n  - {PPTX_OUT_LOCAL}\n  - {PPTX_OUT_DEST}")

if __name__ == "__main__":
    create_presentation()
