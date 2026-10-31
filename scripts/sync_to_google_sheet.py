import json
import subprocess
import sys
import io

# Ensure UTF-8 output
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

SPREADSHEET_ID = "18N76pFnERLkq4fUCPT4KSuq6Mlcixu3K0qxO5-7kwyw"

# 1. DATA KARAKTER
# Headers: Character_ID, Nama, Fakultas, Jurusan, MBTI, Total_SKS, Energi_Awal, Joy_Awal, Stres_Awal, Nama_Trait, Kemunculan_Tugas_Akhir, Efek_Mekanis_Positif, Efek_Mekanis_Negatif, Deskripsi_Lengkap

characters_to_add = [
    [
        "CHR-07",
        "Bhumi",
        "FPsi",
        "S1 Psikologi",
        "INFJ",
        "22",
        "8",
        "5",
        "3",
        "Adaptive Mind",
        "Tugas akhir skripsi akan mulai muncul di antara hari ke-8 sampai ke-9 perkuliahan.",
        "Dapat beradaptasi di bawah tekanan yang tinggi. Dapat merubah stres menjadi dorongan energi atau kesenangan selama berkuliah. Dapat melewati batas maksimal energi dan secara otomatis disimpan ke dalam tabungan cadangan.",
        "Saat tekanan terlalu besar dan Bhumi semakin terdesak, Bhumi rentan mengalami kelelahan mental mendadak yang menguras habis seluruh tabungan energi cadangannya dan memaksanya beristirahat.",
        "Mahasiswa psikologi reflektif dengan kecerdasan emosional tinggi. Mampu mengelola emosi dan stres menjadi daya dorong kognitif melalui adaptasi mental."
    ],
    [
        "CHR-08",
        "Mahika",
        "FK",
        "S1 Pendidikan Dokter",
        "ISTP",
        "24",
        "10",
        "4",
        "2",
        "Clinical Triage & Code Blue",
        "Ujian praktik klinis komprehensif (OSCE) baru dapat diambil di antara hari ke-9 sampai ke-12 perkuliahan, hanya setelah seluruh laporan stase bangsal dan keterampilan klinis prasyarat berhasil diselesaikan.",
        "Seorang genius muda yang terbiasa dengan ritme klinis yang ketat. Sangat cepat dalam mengerjakan tugas-tugas yang terus berdatangan. Semakin banyak tugas yang diselesaikan, semakin cepat pula pengerjaan tugas berikutnya.",
        "Di balik kepintarannya, Mahika menyimpan kerentanan jiwa. Dirinya rapuh terhadap tekanan sekecil apapun, memaksanya untuk beristirahat dan mencari pertolongan segera.",
        "Mahasiswi kedokteran berdaya tahan luar biasa tinggi. Mampu memulihkan stamina secara masif lewat rehat klinis, namun rentan mengalami kolaps fisik mendadak jika mengabaikan sinyal lelah."
    ],
    [
        "CHR-09",
        "Rendra",
        "FH",
        "S1 Ilmu Hukum",
        "ENTP",
        "21",
        "9",
        "6",
        "1",
        "The Devil's Court",
        "Tugas akhir advokasi hukum akan mulai muncul di antara hari ke-5 sampai ke-8 perkuliahan.",
        "Kecerdasannya memahami dokumen hukum jauh di atas rata-rata, terlebih dengan kebiasaannya membalik lembar kartu di waktu malam, meningkatkan naluri ilmiahnya untuk selalu menjadi pemenang.",
        "Kebiasaan Rendra untuk bertaruh akan membuatnya sering kali terjebak untuk bermain kotor secara paksa. Membuat dirinya selangkah menghancurkan dirinya sendiri.",
        "Mahasiswa hukum karismatik dan ahli retorika. Mengandalkan celah taktis dan taruhan risiko tinggi di malam hari untuk membalikkan keadaan dalam sekejap."
    ],
    [
        "CHR-10",
        "Rasheed",
        "FTI",
        "S1 Robotika & Kecerdasan Buatan",
        "INTP",
        "24",
        "9",
        "4",
        "2",
        "Dual-Task Autonomous AI",
        "Proyek prototipe fisik robotika cerdas akan mulai dirakit di antara hari ke-5 sampai ke-8 perkuliahan. Perakitan prototipe ini membutuhkan fondasi modul program kecil yang telah berhasil diuji coba sebelumnya.",
        "Memanfaatkan bot asisten AI otonom untuk mencicil dua tugas di meja secara bersamaan. Menyelesaikan teka-teki logika algoritma melipatgandakan kecepatan belajar dan progres pengerjaan robotika.",
        "Memacu daya komputasi berlebihan dapat memicu korsleting sirkuit: file tugas mengalami korupsi data dan kartu teknik berenergi berat terkunci sementara waktu.",
        "Mahasiswa robotika jenius yang mendelegasikan cicilan tugas ke bot asisten AI otonom miliknya. Sangat efisien, namun rentan konslet jika sistem pendinginnya overheat."
    ],
    [
        "CHR-11",
        "Nindya",
        "FTSP",
        "S1 Arsitektur",
        "ESTJ",
        "23",
        "8",
        "5",
        "3",
        "Prestressed Resilience",
        "Tugas akhir studio dan maket arsitektur akan mulai muncul di antara hari ke-9 sampai ke-12 perkuliahan, dengan syarat wajib menyelesaikan analisis tapak awal dan lolos seluruh lembar asistensi dosen.",
        "Memiliki ketahanan mental sekuat baja. Semakin padat tumpukan tugas, semakin fokus dan tajam kemampuannya, meningkatkan efisiensi energi. Berdiam diri di studio setiap beberapa waktu sekali untuk menyelesaikan tugasnya yang menumpuk.",
        "Setiap tugas besar milik Nindya perlu melalui asistensi, membuatnya berdiri di antara keberhasilan dan kegagalan.",
        "Calon arsitek tangguh dengan ketahanan kompresi tinggi. Semakin berat tumpukan tugas di mejanya, semakin solid performa belajarnya, asalkan struktur mentalnya tidak retak."
    ],
    [
        "CHR-12",
        "Pia",
        "FMIPA",
        "S1 Kimia Murni",
        "ENFP",
        "24",
        "10",
        "5",
        "1",
        "Trifecta Reagen Kimia",
        "Tugas akhir riset kimia akan mulai muncul di antara hari ke-8 sampai ke-9 perkuliahan.",
        "Meracik kombinasi tiga reagen kimia (asam, basa, katalis) untuk menciptakan reaksi yang meningkatkan kemampuannya tanpa batas.",
        "Setiap reaksi menuntut imbalan yang setara.",
        "Mahasiswi kimia ceria yang memandang meja belajar laksana laboratorium eksperimen. Gemar mencampur reagen reaktif untuk menciptakan reaksi belajar eksplosif."
    ]
]

# 2. DATA KARTU TEKNIK BARU
# Headers: ID, Nama Metode, Syarat Jam / Waktu, Kemungkinan Muncul, Poin Pemahaman, Progres Pengerjaan, Energi, Joy, Stres, Efek Khusus, Deskripsi
teknik_to_add = [
    [
        "TEK_36",
        "Adapt (Kartu Eksklusif Bhumi)",
        "Bebas",
        "Sangat Rendah",
        "0",
        "0",
        "0",
        "0",
        "0",
        "Kartu starter eksklusif khusus karakter Bhumi (CHR-07). Mengorbankan Stres untuk dikonversi menjadi Energi/Joy atau tabungan energi cadangan (maks 5). Dibatasi maksimal dimainkan 1 kali per Cycle.",
        "Menyelaraskan emosi dan beban pikiran menjadi energi mental produktif."
    ],
    [
        "TEK_37",
        "Revival (Kartu Eksklusif Mahika)",
        "Bebas",
        "Sangat Rendah",
        "0",
        "0",
        "Minus 1",
        "Minus 1",
        "Minus 6",
        "Kartu darurat eksklusif khusus karakter Mahika (CHR-08) saat fase Code Blue. Mereduksi -6 Stres, mereset seluruh stack Critical, dan langsung melompati waktu ke babak Pagi Cycle berikutnya.",
        "Protokol resusitasi darurat medis untuk memulihkan kesadaran dari kelelahan kritis."
    ],
    [
        "TEK_38",
        "The Devil Himself (Kartu Eksklusif Rendra)",
        "Bebas",
        "Sangat Rendah",
        "0",
        "0",
        "0",
        "0",
        "0",
        "Kartu taruhan nasib eksklusif khusus karakter Rendra (CHR-09). Menambah +1 Stack Devil dan memicu efek ekstrim acak (lonjakan progres, tukar stat, atau penalti). Menentukan peluang terjadinya Sidang Malam The Court.",
        "Taruhan argumen berisiko tinggi yang dapat mengubah jalannya persidangan dalam sekejap."
    ]
]

# 3. DATA JADWAL KULIAH (36 baris untuk CHR-07 s.d. CHR-12)
# Headers: Character_ID, Nama_Karakter, Mata_Kuliah, SKS, Hari_Jadwal, Cycle_Aktif_Playable, Jadwal_Pasif_Story_Through, Phase_Waktu, Tipe_Sesi, Total_Sesi_Aktif, Total_Sesi_Pasif, Dampak_Mekanik_Kehadiran
jadwal_to_add = [
    # CHR-07 Bhumi (22 SKS)
    ["CHR-07", "Bhumi", "Psikologi Klinis & Konseling Dasar", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-07", "Bhumi", "Psikometri & Alat Ukur", "4", "Rabu", "Cycle 2, 6, 10", "-", "Siang", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-07", "Bhumi", "Psikologi Kognitif & Neurosains", "4", "Jumat", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-07", "Bhumi", "Modifikasi Perilaku & CBT", "3", "Kamis", "Cycle 4, 8, 12", "-", "Malam", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +10-20 Poin Pemahaman"],
    ["CHR-07", "Bhumi", "Psikologi Sosial Eksperimen", "4", "Selasa", "-", "Selasa (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-07", "Bhumi", "Kode Etik Psikologi", "3", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off-Cycle)", "0", "3", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],

    # CHR-08 Mahika (24 SKS)
    ["CHR-08", "Mahika", "Anatomi & Fisiologi Lanjut", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-08", "Mahika", "Patologi Klinik & Parasitologi", "4", "Selasa", "Cycle 2, 6, 10, 14", "-", "Siang", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-08", "Mahika", "Farmakologi Medis & Terapi Obat", "4", "Kamis", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-08", "Mahika", "Keterampilan Klinis & Bedah Minor", "4", "Jumat", "-", "Jumat (Minggu 1, 2, 3, 4)", "Malam", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (Stase Bangsal Naratif)"],
    ["CHR-08", "Mahika", "Bioetika Humaniora Kedokteran", "4", "Rabu", "-", "Rabu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-08", "Mahika", "Kesehatan Masyarakat & Epidemiologi", "4", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],

    # CHR-09 Rendra (21 SKS)
    ["CHR-09", "Rendra", "Hukum Acara Pidana & Perdata", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-09", "Rendra", "Hukum Perikatan & Kontrak Bisnis", "4", "Rabu", "Cycle 2, 6, 10", "-", "Siang", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-09", "Rendra", "Hukum Tata Negara & Konstitusi", "4", "Kamis", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-09", "Rendra", "Praktik Peradilan Semu (Moot Court)", "3", "Jumat", "Cycle 4, 8, 12", "-", "Siang", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +10-20 Poin Pemahaman"],
    ["CHR-09", "Rendra", "Filsafat Hukum & Logika Yuridis", "3", "Selasa", "-", "Selasa (Minggu 1, 2, 3)", "Sore", "Story-Through (Off-Cycle)", "0", "3", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-09", "Rendra", "Hukum Kekayaan Intelektual", "3", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off-Cycle)", "0", "3", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],

    # CHR-10 Rasheed (24 SKS)
    ["CHR-10", "Rasheed", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-10", "Rasheed", "Kinematika & Dinamika Robot Otonom", "4", "Selasa", "Cycle 2, 6, 10, 14", "-", "Siang", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-10", "Rasheed", "Computer Vision & Sensor Fusion", "4", "Kamis", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-10", "Rasheed", "Sistem Tertanam & IoT Cerdas", "4", "Jumat", "Cycle 4, 8, 12", "-", "Malam", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-10", "Rasheed", "Pemrosesan Bahasa Alami (NLP) Lanjut", "4", "Rabu", "-", "Rabu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-10", "Rasheed", "Etika Komputasi & Keamanan AI", "4", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],

    # CHR-11 Nindya (23 SKS)
    ["CHR-11", "Nindya", "Studio Perancangan Arsitektur Lanjut", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-11", "Nindya", "Struktur & Konstruksi Bangunan Bentang Lebar", "4", "Rabu", "Cycle 2, 6, 10, 14", "-", "Siang", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-11", "Nindya", "Sains Bangunan & Arsitektur Hijau Tropis", "4", "Kamis", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-11", "Nindya", "Teknologi Bahan & Detail Arsitektur", "4", "Jumat", "-", "Jumat (Minggu 1, 2, 3, 4)", "Malam", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (Studio Malam Naratif)"],
    ["CHR-11", "Nindya", "Teori & Kritik Arsitektur Kontemporer", "4", "Selasa", "-", "Selasa (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-11", "Nindya", "Kode Etik Arsitek & Manajemen Properti", "3", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off-Cycle)", "0", "3", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],

    # CHR-12 Pia (24 SKS)
    ["CHR-12", "Pia", "Kimia Fisika & Termodinamika Larutan", "4", "Senin", "Cycle 1, 5, 9, 13", "-", "Pagi", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-12", "Pia", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "Selasa", "Cycle 2, 6, 10, 14", "-", "Siang", "Playable (In-Cycle)", "4", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-12", "Pia", "Kimia Analitik Spektroskopi & Kromatografi", "4", "Kamis", "Cycle 3, 7, 11", "-", "Sore", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-12", "Pia", "Biokimia Struktur & Kinetika Enzim", "4", "Jumat", "Cycle 4, 8, 12", "-", "Malam", "Playable (In-Cycle)", "3", "0", "-3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman"],
    ["CHR-12", "Pia", "Kimia Anorganik & Struktur Kristal", "4", "Rabu", "-", "Rabu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"],
    ["CHR-12", "Pia", "Metodologi Riset Kimia & Keselamatan Lab B3", "4", "Sabtu", "-", "Sabtu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off-Cycle)", "0", "4", "Otomatis Hadir (0 Biaya, 0 Pemahaman)"]
]

# 4. DATA TUGAS KARAKTER (129 baris)
# Headers: Character_ID, Mata_Kuliah, SKS, Task_ID, Nama_Tugas, Skala_Tugas, Target_Poin_Pemahaman, Target_Progres_Pengerjaan, Rentang_Cycle_Kemunculan, Kemungkinan_Muncul
tasks_to_add = [
    # --- CHR-07 Bhumi (21 Tugas) ---
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0701", "Refleksi Wawancara Konseling Suportif", "Kecil", "20", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0702", "Analisis Kasus Gangguan Kecemasan Umum", "Sedang", "35", "60", "Cycle 3 - 7", "Pasti"],
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0703", "Panduan Pertolongan Pertama Psikologis", "Kecil", "25", "40", "Cycle 2 - 5", "Sedang"],
    ["CHR-07", "Psikometri & Alat Ukur", "4", "TSK-0704", "Penyusunan Aitem Skala Regulasi Emosi", "Kecil", "20", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-07", "Psikometri & Alat Ukur", "4", "TSK-0705", "Uji Validitas & Reliabilitas Alpha", "Sedang", "40", "65", "Cycle 4 - 8", "Pasti"],
    ["CHR-07", "Psikometri & Alat Ukur", "4", "TSK-0706", "Analisis Diskriminasi Aitem Karakteristik", "Sedang", "35", "55", "Cycle 5 - 9", "Sedang"],
    ["CHR-07", "Psikologi Kognitif & Neurosains", "4", "TSK-0707", "Eksperimen Persepsi Visual Stroop Effect", "Kecil", "25", "40", "Cycle 2 - 5", "Pasti"],
    ["CHR-07", "Psikologi Kognitif & Neurosains", "4", "TSK-0708", "Makalah Arsitektur Memori Kerja", "Sedang", "40", "60", "Cycle 4 - 8", "Pasti"],
    ["CHR-07", "Psikologi Kognitif & Neurosains", "4", "TSK-0709", "Review Jurnal Neuroplastisitas Otak", "Kecil", "20", "30", "Cycle 6 - 10", "Sedang"],
    ["CHR-07", "Modifikasi Perilaku & CBT", "3", "TSK-0710", "Lembar Pemantauan Pikiran Negatif", "Kecil", "20", "35", "Cycle 2 - 6", "Pasti"],
    ["CHR-07", "Modifikasi Perilaku & CBT", "3", "TSK-0711", "Modul Intervensi Desensitisasi Sistematis", "Sedang", "45", "70", "Cycle 6 - 10", "Pasti"],
    ["CHR-07", "Modifikasi Perilaku & CBT", "3", "TSK-0712", "Laporan Pembiasaan Operan Belajar", "Besar", "60", "85", "Cycle 7 - 11", "Sedang"],
    ["CHR-07", "Psikologi Sosial Eksperimen", "4", "TSK-0713", "Eksperimen Lapangan Konformitas", "Kecil", "25", "35", "Cycle 3 - 6", "Pasti"],
    ["CHR-07", "Psikologi Sosial Eksperimen", "4", "TSK-0714", "Laporan Bystander Effect di Kampus", "Sedang", "40", "60", "Cycle 5 - 9", "Pasti"],
    ["CHR-07", "Kode Etik Psikologi", "3", "TSK-0715", "Dilema Etika Kerahasiaan Klien", "Kecil", "25", "40", "Cycle 1 - 5", "Pasti"],
    ["CHR-07", "Kode Etik Psikologi", "3", "TSK-0716", "Komparasi Informed Consent Riset Digital", "Sedang", "35", "55", "Cycle 6 - 10", "Sedang"],
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0717", "Komparasi Humanistik vs Eksistensial", "Besar", "65", "90", "Cycle 8 - 12", "Sedang"],
    ["CHR-07", "Psikometri & Alat Ukur", "4", "TSK-0718", "Standarisasi Norma Tes Bakat Minat", "Besar", "70", "95", "Cycle 9 - 13", "Kecil"],
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0719", "Laporan Asesmen Kasus Nyata (Standar)", "Tugas Akhir", "100", "100", "Cycle 8 - 9", "Pool TA (Pasti)"],
    ["CHR-07", "Psikometri & Alat Ukur", "4", "TSK-0720", "Alat Ukur Skala Regulasi Akademik", "Tugas Akhir", "110", "125", "Cycle 8 - 9", "Pool TA (Sedang)"],
    ["CHR-07", "Psikologi Klinis & Konseling Dasar", "4", "TSK-0721", "Skripsi: CBT Penurunan Burnout", "Tugas Akhir", "120", "150", "Cycle 8 - 9", "Pool TA (Kecil)"],

    # --- CHR-08 Mahika (24 Tugas) ---
    ["CHR-08", "Anatomi & Fisiologi Lanjut", "4", "TSK-0801", "Hapalan Nervus Kranialis & Kadav", "Kecil", "25", "50", "Cycle 1 - 4", "Pasti"],
    ["CHR-08", "Anatomi & Fisiologi Lanjut", "4", "TSK-0802", "Laporan Diseksi Sistem Jantung", "Sedang", "40", "80", "Cycle 3 - 7", "Pasti"],
    ["CHR-08", "Anatomi & Fisiologi Lanjut", "4", "TSK-0803", "Jalur Neuromuskular Ekstremitas", "Kecil", "20", "60", "Cycle 2 - 5", "Pasti"],
    ["CHR-08", "Patologi Klinik & Parasitologi", "4", "TSK-0804", "Identifikasi Sediaan Darah Tepi", "Kecil", "20", "55", "Cycle 1 - 4", "Pasti"],
    ["CHR-08", "Patologi Klinik & Parasitologi", "4", "TSK-0805", "Kimia Darah & Elektrolit Pasien Syok", "Sedang", "40", "80", "Cycle 4 - 8", "Pasti"],
    ["CHR-08", "Patologi Klinik & Parasitologi", "4", "TSK-0806", "Siklus Hidup Vektor Plasmodium", "Sedang", "35", "85", "Cycle 5 - 9", "Pasti"],
    ["CHR-08", "Farmakologi Medis & Terapi Obat", "4", "TSK-0807", "Kalkulasi Dosis Terapi Pediatrik", "Kecil", "25", "60", "Cycle 2 - 6", "Pasti"],
    ["CHR-08", "Farmakologi Medis & Terapi Obat", "4", "TSK-0808", "Mekanisme Kerja Antibiotik Beta-Laktam", "Sedang", "45", "85", "Cycle 5 - 9", "Pasti"],
    ["CHR-08", "Farmakologi Medis & Terapi Obat", "4", "TSK-0809", "Studi Interaksi Obat Antihipertensi", "Kecil", "25", "55", "Cycle 6 - 10", "Pasti"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0810", "Pemasangan Kateter & Jalur Infus", "Kecil", "20", "65", "Cycle 2 - 5", "Pasti"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0811", "Jahit Luka Interrupted Suture", "Sedang", "40", "85", "Cycle 6 - 10", "Pasti"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0812", "Portofolio Resusitasi Jantung Paru", "Besar", "65", "100", "Cycle 7 - 11", "Sedang"],
    ["CHR-08", "Bioetika Humaniora Kedokteran", "4", "TSK-0813", "Dilema Etik Do Not Resuscitate", "Kecil", "25", "55", "Cycle 3 - 6", "Pasti"],
    ["CHR-08", "Bioetika Humaniora Kedokteran", "4", "TSK-0814", "Empati Dokter-Pasien di Ruang Darurat", "Sedang", "35", "75", "Cycle 5 - 9", "Pasti"],
    ["CHR-08", "Kesehatan Masyarakat & Epidemiologi", "4", "TSK-0815", "Penyelidikan KLB Demam Berdarah", "Kecil", "25", "50", "Cycle 1 - 5", "Pasti"],
    ["CHR-08", "Kesehatan Masyarakat & Epidemiologi", "4", "TSK-0816", "Skrining Sindrom Metabolik Puskesmas", "Sedang", "40", "70", "Cycle 6 - 10", "Sedang"],
    ["CHR-08", "Anatomi & Fisiologi Lanjut", "4", "TSK-0817", "Kasus Polineuropati Degeneratif", "Besar", "65", "100", "Cycle 8 - 12", "Sedang"],
    ["CHR-08", "Farmakologi Medis & Terapi Obat", "4", "TSK-0818", "Panduan Terapi Onkologi Molekuler", "Besar", "75", "110", "Cycle 9 - 13", "Sedang"],
    ["CHR-08", "Kesehatan Masyarakat & Epidemiologi", "4", "TSK-0819", "Audit Rekam Medis Infeksi Nosokomial ICU", "Sedang", "40", "75", "Cycle 5 - 9", "Sedang"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0820", "Protokol Penanganan Syok Anafilaksis", "Besar", "70", "105", "Cycle 7 - 11", "Sedang"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0821", "Manajemen Trauma Tumpul Abdomen", "Besar", "75", "115", "Cycle 8 - 12", "Kecil"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0822", "Portofolio Stase Bedah & Rawat Inap", "Besar", "80", "125", "Cycle 9 - 13", "Sedang"],
    ["CHR-08", "Patologi Klinik & Parasitologi", "4", "TSK-0823", "Audit Penyakit Tropis & Resistensi Multidrug", "Besar", "85", "130", "Cycle 9 - 13", "Kecil"],
    ["CHR-08", "Keterampilan Klinis & Bedah Minor", "4", "TSK-0824", "Ujian Keterampilan Klinis (OSCE Nasional)", "Tugas Akhir", "120", "260", "Cycle 9 - 16", "Pasti (Tunggal)"],

    # --- CHR-09 Rendra (21 Tugas) ---
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0901", "Resume BAP Saksi Pidana", "Kecil", "30", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0902", "Surat Dakwaan Alternatif Pidana", "Sedang", "45", "60", "Cycle 3 - 7", "Pasti"],
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0903", "Eksepsi Kewenangan Mengadili", "Kecil", "35", "40", "Cycle 2 - 5", "Sedang"],
    ["CHR-09", "Hukum Perikatan & Kontrak Bisnis", "4", "TSK-0904", "Klausul Baku Kontrak Digital", "Kecil", "35", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-09", "Hukum Perikatan & Kontrak Bisnis", "4", "TSK-0905", "Audit Wanprestasi Pengadaan", "Sedang", "45", "65", "Cycle 4 - 8", "Pasti"],
    ["CHR-09", "Hukum Perikatan & Kontrak Bisnis", "4", "TSK-0906", "Perjanjian Kerahasiaan (NDA)", "Sedang", "45", "55", "Cycle 5 - 9", "Sedang"],
    ["CHR-09", "Hukum Tata Negara & Konstitusi", "4", "TSK-0907", "Anotasi Putusan MK Uji Materi", "Kecil", "40", "40", "Cycle 2 - 6", "Pasti"],
    ["CHR-09", "Hukum Tata Negara & Konstitusi", "4", "TSK-0908", "Makalah Sengketa Lembaga Negara", "Sedang", "40", "60", "Cycle 4 - 8", "Pasti"],
    ["CHR-09", "Hukum Tata Negara & Konstitusi", "4", "TSK-0909", "Komparasi Sistem Pemilu Terbuka", "Kecil", "35", "30", "Cycle 6 - 10", "Sedang"],
    ["CHR-09", "Praktik Peradilan Semu (Moot Court)", "3", "TSK-0910", "Pledoi Pembelaan Sidang Semu", "Kecil", "35", "35", "Cycle 2 - 5", "Pasti"],
    ["CHR-09", "Praktik Peradilan Semu (Moot Court)", "3", "TSK-0911", "Simulasi Pemeriksaan Silang", "Sedang", "45", "70", "Cycle 6 - 10", "Pasti"],
    ["CHR-09", "Praktik Peradilan Semu (Moot Court)", "3", "TSK-0912", "Putusan Hakim Vonnis Lengkap", "Besar", "65", "85", "Cycle 7 - 11", "Sedang"],
    ["CHR-09", "Filsafat Hukum & Logika Yuridis", "3", "TSK-0913", "Keadilan Distributif John Rawls", "Kecil", "45", "35", "Cycle 3 - 6", "Pasti"],
    ["CHR-09", "Filsafat Hukum & Logika Yuridis", "3", "TSK-0914", "Kritik Positivisme Hans Kelsen", "Sedang", "55", "55", "Cycle 5 - 9", "Pasti"],
    ["CHR-09", "Hukum Kekayaan Intelektual", "3", "TSK-0915", "Pendaftaran Merek Dagang UKM", "Kecil", "55", "40", "Cycle 1 - 5", "Pasti"],
    ["CHR-09", "Hukum Kekayaan Intelektual", "3", "TSK-0916", "Hak Cipta Karya Seni Berbasis AI", "Sedang", "60", "60", "Cycle 6 - 10", "Sedang"],
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0917", "Peninjauan Kembali Novum Baru", "Besar", "85", "90", "Cycle 8 - 12", "Sedang"],
    ["CHR-09", "Hukum Perikatan & Kontrak Bisnis", "4", "TSK-0918", "Restrukturisasi Utang & Kepailitan", "Besar", "90", "95", "Cycle 9 - 13", "Kecil"],
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0919", "Berkas Memori Banding Tipikor", "Tugas Akhir", "140", "100", "Cycle 5 - 8", "Pool TA (Pasti)"],
    ["CHR-09", "Hukum Perikatan & Kontrak Bisnis", "4", "TSK-0920", "Legal Opinion Akuisisi Korporasi", "Tugas Akhir", "140", "125", "Cycle 5 - 8", "Pool TA (Sedang)"],
    ["CHR-09", "Hukum Acara Pidana & Perdata", "4", "TSK-0921", "Skripsi: Regulasi Digital Assets", "Tugas Akhir", "190", "150", "Cycle 5 - 8", "Pool TA (Kecil)"],

    # --- CHR-10 Rasheed (26 Tugas) ---
    ["CHR-10", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "TSK-1001", "Pipeline Preprocessing Dataset Citra [AI]", "Kecil", "25", "45", "Cycle 1 - 4", "Pasti"],
    ["CHR-10", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "TSK-1002", "Fine-Tuning Model ResNet Transfer Learning [AI]", "Sedang", "40", "75", "Cycle 3 - 7", "Pasti"],
    ["CHR-10", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "TSK-1003", "Analisis Matriks Konfusi & F1-Score [AI]", "Kecil", "20", "40", "Cycle 2 - 5", "Sedang"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1004", "Simulasi Gerak Invers Kinematika Robot [AI]", "Kecil", "20", "45", "Cycle 1 - 4", "Pasti"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1005", "Kalibrasi Odometri Sensor Fusion Kalman Filter [AI]", "Sedang", "40", "80", "Cycle 4 - 8", "Pasti"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1006", "Implementasi Path Planning Algoritma A* [AI]", "Sedang", "35", "70", "Cycle 5 - 9", "Sedang"],
    ["CHR-10", "Computer Vision & Sensor Fusion", "4", "TSK-1007", "Segmentasi Objek Realtime YOLOv8 [AI]", "Kecil", "25", "50", "Cycle 2 - 6", "Pasti"],
    ["CHR-10", "Computer Vision & Sensor Fusion", "4", "TSK-1008", "Estimasi Kedalaman Stereo Vision [AI]", "Sedang", "45", "85", "Cycle 5 - 9", "Pasti"],
    ["CHR-10", "Computer Vision & Sensor Fusion", "4", "TSK-1009", "Optimasi Edge Inference Model Quantization [AI]", "Kecil", "25", "45", "Cycle 6 - 10", "Sedang"],
    ["CHR-10", "Sistem Tertanam & IoT Cerdas", "4", "TSK-1010", "Firmware RTOS Komunikasi CAN Bus [No-AI]", "Kecil", "20", "40", "Cycle 2 - 5", "Pasti"],
    ["CHR-10", "Sistem Tertanam & IoT Cerdas", "4", "TSK-1011", "Perakitan Driver Motor H-Bridge MOSFET [No-AI]", "Sedang", "40", "75", "Cycle 6 - 10", "Pasti"],
    ["CHR-10", "Sistem Tertanam & IoT Cerdas", "4", "TSK-1012", "Rancang Bangun PCB Sensor Fusion 4 Lapis [No-AI]", "Besar", "65", "110", "Cycle 7 - 11", "Sedang"],
    ["CHR-10", "Sistem Tertanam & IoT Cerdas", "4", "TSK-1013", "Solder Rig Sensor Lidar & Baterai LiPo [No-AI]", "Kecil", "25", "40", "Cycle 3 - 6", "Pasti"],
    ["CHR-10", "Pemrosesan Bahasa Alami (NLP) Lanjut", "4", "TSK-1014", "Tokenisasi & Embedding Transformer Model [AI]", "Sedang", "35", "70", "Cycle 5 - 9", "Pasti"],
    ["CHR-10", "Etika Komputasi & Keamanan AI", "4", "TSK-1015", "Audit Bias Algoritmik Model AI [AI]", "Kecil", "25", "45", "Cycle 1 - 5", "Pasti"],
    ["CHR-10", "Etika Komputasi & Keamanan AI", "4", "TSK-1016", "Sidang Pleno Etika AI & Hak Cipta [No-AI]", "Sedang", "40", "70", "Cycle 6 - 10", "Sedang"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1017", "Pengujian Uji Tabrak Robot Otonom Lapangan [No-AI]", "Besar", "65", "115", "Cycle 8 - 12", "Sedang"],
    ["CHR-10", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "TSK-1018", "Deploy Sistem Telemetri Swarm Robotics [AI]", "Besar", "75", "125", "Cycle 9 - 13", "Sedang"],
    ["CHR-10", "Kecerdasan Buatan & Jaringan Saraf Tiruan", "4", "TSK-1019", "Eksperimen Reinforcement Learning Navigasi [AI]", "Kecil", "25", "50", "Cycle 4 - 7", "Sedang"],
    ["CHR-10", "Computer Vision & Sensor Fusion", "4", "TSK-1020", "Benchmark Latensi Model AI Tertanam [AI]", "Kecil", "20", "45", "Cycle 5 - 8", "Sedang"],
    ["CHR-10", "Sistem Tertanam & IoT Cerdas", "4", "TSK-1021", "Debugging Kernel Driver I2C Linux Robotik [No-AI]", "Sedang", "40", "80", "Cycle 7 - 10", "Sedang"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1022", "Platform Robot Patroli Gudang Otonom [No-AI]", "Besar", "70", "120", "Cycle 8 - 11", "Kecil"],
    ["CHR-10", "Pemrosesan Bahasa Alami (NLP) Lanjut", "4", "TSK-1023", "Arsitektur Agen Multi-Modal LLM Robotik [AI]", "Besar", "80", "130", "Cycle 9 - 12", "Kecil"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1024", "Prototipe Lengan Robot AI Otonom 6-DOF", "Tugas Akhir", "100", "180", "Cycle 9 - 12", "Pool TA (Pasti)"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1025", "Sistem Navigasi Mobil Otonom Mini SLAM Lidar", "Tugas Akhir", "110", "210", "Cycle 9 - 12", "Pool TA (Sedang)"],
    ["CHR-10", "Kinematika & Dinamika Robot Otonom", "4", "TSK-1026", "Skripsi: Deep Reinforcement Learning Robotika", "Tugas Akhir", "120", "260", "Cycle 9 - 12", "Pool TA (Kecil)"],

    # --- CHR-11 Nindya (16 Tugas) ---
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1101", "Studi Tipologi Ruang Komunal Hunian [Syarat Babak Awal]", "Kecil", "25", "40", "Cycle 1 - 4", "Pasti"],
    ["CHR-11", "Sains Bangunan & Arsitektur Hijau Tropis", "4", "TSK-1102", "Analisis Tapak & Mikroklimat Tropis [Syarat Babak Awal]", "Kecil", "25", "45", "Cycle 1 - 4", "Pasti"],
    ["CHR-11", "Struktur & Konstruksi Bangunan Bentang Lebar", "4", "TSK-1103", "Detail Sambungan Baja & Fasad Kaca [Syarat Babak Awal]", "Kecil", "20", "45", "Cycle 1 - 4", "Pasti"],
    ["CHR-11", "Teknologi Bahan & Detail Arsitektur", "4", "TSK-1104", "Kajian Pencahayaan Alami & Shading Fasad [Syarat Babak Awal]", "Kecil", "25", "40", "Cycle 1 - 4", "Pasti"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1105", "Transformasi Konsep Massa & Gubahan Bentuk", "Sedang", "40", "75", "Cycle 5 - 8", "Pasti"],
    ["CHR-11", "Sains Bangunan & Arsitektur Hijau Tropis", "4", "TSK-1106", "Modelling Komputasional Energi Bangunan", "Sedang", "35", "70", "Cycle 5 - 8", "Sedang"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1107", "Rancangan Denah & Tata Ruang Fasilitas Publik", "Sedang", "45", "80", "Cycle 5 - 8", "Pasti"],
    ["CHR-11", "Struktur & Konstruksi Bangunan Bentang Lebar", "4", "TSK-1108", "Maket Fasad & Struktur Cangkang Bentang Lebar", "Besar", "65", "110", "Cycle 6 - 9", "Pasti"],
    ["CHR-11", "Teknologi Bahan & Detail Arsitektur", "4", "TSK-1109", "Detail Engineering Design (DED) Gedung 5 Lantai", "Besar", "70", "120", "Cycle 7 - 10", "Pasti"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1110", "Perancangan Kompleks Pusat Seni & Budaya Komunal", "Besar", "75", "130", "Cycle 8 - 11", "Sedang"],
    ["CHR-11", "Struktur & Konstruksi Bangunan Bentang Lebar", "4", "TSK-1111", "Maket Akrilik Detail Struktur Truss Jembatan Penyeberangan", "Besar", "65", "115", "Cycle 7 - 10", "Sedang"],
    ["CHR-11", "Teori & Kritik Arsitektur Kontemporer", "4", "TSK-1112", "Rencana Kawasan Mixed-Use Urban Transit Oriented Development", "Besar", "80", "135", "Cycle 9 - 12", "Sedang"],
    ["CHR-11", "Kode Etik Arsitek & Manajemen Properti", "3", "TSK-1113", "Portofolio Komprehensif Studio Sayembara Arsitektur", "Besar", "85", "140", "Cycle 9 - 13", "Kecil"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1114", "Perancangan Terminal Bandara Ramah Lingkungan (Standar)", "Tugas Akhir", "100", "220", "Cycle 9 - 16", "Pool TA (Pasti)"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1115", "Pusat Riset Oseanografi Terapung Struktur Cangkang Beton", "Tugas Akhir", "110", "250", "Cycle 9 - 16", "Pool TA (Sedang)"],
    ["CHR-11", "Studio Perancangan Arsitektur Lanjut", "4", "TSK-1116", "Skripsi & Maket Master: Revitalisasi Waterfront Heritage 1:100", "Tugas Akhir", "120", "290", "Cycle 9 - 16", "Pool TA (Kecil)"],

    # --- CHR-12 Pia (21 Tugas) ---
    ["CHR-12", "Kimia Analitik Spektroskopi & Kromatografi", "4", "TSK-1201", "Determinasi Spektrofotometri UV-Vis Logam Berat", "Kecil", "25", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-12", "Kimia Anorganik & Struktur Kristal", "4", "TSK-1202", "Sintesis Senyawa Kompleks Koordinasi Kobalt", "Sedang", "40", "60", "Cycle 3 - 7", "Pasti"],
    ["CHR-12", "Kimia Analitik Spektroskopi & Kromatografi", "4", "TSK-1203", "Kromatografi Lapis Tipis (TLC) Bahan Alam", "Kecil", "20", "40", "Cycle 2 - 5", "Sedang"],
    ["CHR-12", "Kimia Fisika & Termodinamika Larutan", "4", "TSK-1204", "Kinetika Reaksi Hidrolisis Ester Orde Dua", "Kecil", "20", "35", "Cycle 1 - 4", "Pasti"],
    ["CHR-12", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "TSK-1205", "Isolasi & Pemurnian Senyawa Alkaloid Daun Herbal", "Sedang", "40", "65", "Cycle 4 - 8", "Pasti"],
    ["CHR-12", "Kimia Analitik Spektroskopi & Kromatografi", "4", "TSK-1206", "Karakterisasi Struktur Molekul Spektroskopi FTIR", "Sedang", "35", "55", "Cycle 5 - 9", "Sedang"],
    ["CHR-12", "Kimia Fisika & Termodinamika Larutan", "4", "TSK-1207", "Analisis Kalorimetri Bom Entalpi Pembakaran", "Kecil", "25", "40", "Cycle 2 - 6", "Pasti"],
    ["CHR-12", "Kimia Fisika & Termodinamika Larutan", "4", "TSK-1208", "Pemodelan Komputasional Kimia Kuantum DFT", "Sedang", "45", "65", "Cycle 5 - 9", "Pasti"],
    ["CHR-12", "Kimia Analitik Spektroskopi & Kromatografi", "4", "TSK-1209", "Uji Potensial Redoks Senyawa Kuinon Siklik Voltametri", "Kecil", "25", "35", "Cycle 6 - 10", "Sedang"],
    ["CHR-12", "Biokimia Struktur & Kinetika Enzim", "4", "TSK-1210", "Analisis Kinetika Enzim Model Michaelis-Menten", "Kecil", "20", "35", "Cycle 2 - 5", "Pasti"],
    ["CHR-12", "Biokimia Struktur & Kinetika Enzim", "4", "TSK-1211", "Elektroforesis Gel Poliakrilamida (SDS-PAGE) Protein", "Sedang", "40", "65", "Cycle 6 - 10", "Pasti"],
    ["CHR-12", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "TSK-1212", "Sintesis Senyawa Turunan Kalkon Ramah Lingkungan", "Besar", "65", "90", "Cycle 7 - 11", "Sedang"],
    ["CHR-12", "Kimia Anorganik & Struktur Kristal", "4", "TSK-1213", "Analisis Difraksi Sinar-X (XRD) Nanopartikel Seng Oksida", "Kecil", "25", "35", "Cycle 3 - 6", "Pasti"],
    ["CHR-12", "Kimia Analitik Spektroskopi & Kromatografi", "4", "TSK-1214", "Elusidasi Struktur Molekul Organik Kompleks NMR 2D", "Sedang", "35", "55", "Cycle 5 - 9", "Pasti"],
    ["CHR-12", "Metodologi Riset Kimia & Keselamatan Lab B3", "4", "TSK-1215", "Validasi Metode Kromatografi Gas Spektrometri Massa (GC-MS)", "Kecil", "25", "40", "Cycle 1 - 5", "Pasti"],
    ["CHR-12", "Kimia Anorganik & Struktur Kristal", "4", "TSK-1216", "Sintesis Katalis Zeolit Mesopori Berbasis Silika Alam", "Sedang", "40", "60", "Cycle 6 - 10", "Sedang"],
    ["CHR-12", "Kimia Fisika & Termodinamika Larutan", "4", "TSK-1217", "Fabrikasi & Uji Efisiensi Sel Surya Tersensitisasi Pewarna (DSSC)", "Besar", "65", "90", "Cycle 8 - 12", "Sedang"],
    ["CHR-12", "Metodologi Riset Kimia & Keselamatan Lab B3", "4", "TSK-1218", "Rancang Bangun Sensor Elektrokimia Deteksi Glukosa Non-Enzimatik", "Besar", "75", "100", "Cycle 9 - 13", "Kecil"],
    ["CHR-12", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "TSK-1219", "Isolasi Senyawa Bioaktif Antimalaria Tumbuhan Endemik (Standar)", "Tugas Akhir", "100", "100", "Cycle 8 - 9", "Pool TA (Pasti)"],
    ["CHR-12", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "TSK-1220", "Desain Katalis Nanokomposit Fotokatalitik Degradasi Polutan B3", "Tugas Akhir", "110", "125", "Cycle 8 - 9", "Pool TA (Sedang)"],
    ["CHR-12", "Kimia Organik Sintesis & Mekanisme Reaksi", "4", "TSK-1221", "Skripsi: Sintesis Total Senyawa Flavonoid Anti-Kanker & Uji Bioavailabilitas", "Tugas Akhir", "120", "150", "Cycle 8 - 9", "Pool TA (Kecil)"]
]

print(f"Total Karakter to add: {len(characters_to_add)}")
print(f"Total Teknik to add: {len(teknik_to_add)}")
print(f"Total Jadwal Kuliah to add: {len(jadwal_to_add)}")
print(f"Total Tugas Karakter to add: {len(tasks_to_add)}")
