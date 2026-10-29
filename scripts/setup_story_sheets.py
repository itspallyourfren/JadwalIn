# scripts/setup_story_sheets.py
import csv
import os
import subprocess

STORY_CSV = "d:/JadwalIn/copywriting/16_STORY_VISUAL_NOVEL.csv"
GSHEETS_CLI = r"C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe"
SPREADSHEET_ID = "198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo"

story_rows = [
    [
        "Story_Id",
        "Kategori",
        "Character_Id",
        "Chapter",
        "Kondisi_Pemicu",
        "Urutan_Dialog",
        "Nama_Pembicara",
        "Posisi_Sprite",
        "Ekspresi_Sprite",
        "Teks_Dialog",
        "Catatan_Konteks"
    ],
    # --- PROLOGUE: RADEN (CHR-01, Humas, ENFJ, Social Butterfly) ---
    [
        "STR_PRO_01", "Prologue", "CHR-01", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Pagi hari di pelataran Fakultas Ilmu Komunikasi. Mahasiswa berlalu-lalang menyambut semester baru.",
        "Konteks awal masuk semester, menetapkan atmosfer kampus."
    ],
    [
        "STR_PRO_01", "Prologue", "CHR-01", "1", "Awal", 2,
        "Raden", "Kiri", "Fokus",
        "Silabus udah aku print, jadwal kuliah udah sinkron ke kalender. Semester ini harus dapet IPK sempurna tanpa ada celah.",
        "Menampilkan karakter Raden: perfeksionis, overthinker, rapi."
    ],
    [
        "STR_PRO_01", "Prologue", "CHR-01", "1", "Awal", 3,
        "Dimas (Teman)", "Kanan", "Senang",
        "Santai dikit napa, Den! Baru hari pertama kuliah, muka lu udah tegang kayak mau sidang skripsi aja.",
        "Interaksi teman sebaya yang mencairkan suasana."
    ],
    [
        "STR_PRO_01", "Prologue", "CHR-01", "1", "Awal", 4,
        "Raden", "Kiri", "Panik",
        "Bukan tegang, Dim. Kalau nggak dicicil dari awal, tugas besar bakal numpuk di akhir. Aku nggak mau panik di menit-menit terakhir.",
        "Menegaskan motivasi internal Raden & ketakutan akan kegagalan."
    ],
    # --- PROLOGUE: NIRMALA (CHR-02, Sastra Indonesia, INFP, Nocturnal Muse) ---
    [
        "STR_PRO_02", "Prologue", "CHR-02", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Koridor Fakultas Ilmu Budaya tampak tenang. Nirmala melangkah sambil menikmati buku kumpulan cerpen di tangannya.",
        "Pengenalan Nirmala mahasiswi sastra kontemplatif."
    ],
    [
        "STR_PRO_02", "Prologue", "CHR-02", "1", "Awal", 2,
        "Nirmala", "Kiri", "Senang",
        "Pagi hari selalu terasa agak berkabut di kepala... Baru kalau malam tiba, ide-ide tulisan biasanya mengalir deras.",
        "Karakteristik Nocturnal Muse Nirmala: lesu di pagi, menyala di malam hari."
    ],
    [
        "STR_PRO_02", "Prologue", "CHR-02", "1", "Awal", 3,
        "Sarah (Teman)", "Kanan", "Biasa",
        "Nir, kamu udah baca silabus mata kuliah Kajian Puisi? Dosen minta draf analisis pertama dikumpul minggu depan loh.",
        "Peringatan sahabat terhadap tenggat waktu."
    ],
    [
        "STR_PRO_02", "Prologue", "CHR-02", "1", "Awal", 4,
        "Nirmala", "Kiri", "Fokus",
        "Iya, Sarah. Nanti malam aku bakal seduh teh hangat dan mulai susun kerangkanya saat kosan sudah sepi.",
        "Strategi khas Nirmala yang mengandalkan suasana tenang malam hari."
    ],
    # --- PROLOGUE: CELYN (CHR-03, DKV, ISFP, Perfectionist Touch) ---
    [
        "STR_PRO_03", "Prologue", "CHR-03", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Studio Fakultas Seni Rupa dan Desain dipenuhi aroma cat dan kertas sketsa. Celyn menatap kanvas digitalnya dengan dahi berkerut.",
        "Suasana studio DKV Celyn."
    ],
    [
        "STR_PRO_03", "Prologue", "CHR-03", "1", "Awal", 2,
        "Celyn", "Kiri", "Panik",
        "Garis tipografinya masih kurang pas dua piksel... Kalau visual identitasnya belum sempurna 120%, aku belum rela ekspor filenya.",
        "Perfeksionisme Celyn yang menuntut detail karya sempurna."
    ],
    [
        "STR_PRO_03", "Prologue", "CHR-03", "1", "Awal", 3,
        "Maya (Teman)", "Kanan", "Biasa",
        "Cel, itu poster buat tugas mingguan biasa, bukan portofolio pameran internasional! Santai dikit napa.",
        "Teguran teman agar Celyn tidak over-engineering."
    ],
    # --- PROLOGUE: FABIAN (CHR-04, Manajemen Keuangan, ENTJ, Pragmatic Hustler) ---
    [
        "STR_PRO_04", "Prologue", "CHR-04", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Kantin Fakultas Ekonomi dan Bisnis. Fabian menatap spreadsheet keuangan di laptop sambil memeriksa notifikasi proyek klien.",
        "Suasana pragmatis Fabian: kuliah sambil kerja."
    ],
    [
        "STR_PRO_04", "Prologue", "CHR-04", "1", "Awal", 2,
        "Fabian", "Kiri", "Fokus",
        "Jeda dua jam sebelum kelas Manajemen Risiko cukup buat beresin audit laporan keuangan klien. Waktu itu aset, jangan sampai bocor.",
        "Prinsip hidup Fabian: efisiensi waktu dan hasil nyata."
    ],
    [
        "STR_PRO_04", "Prologue", "CHR-04", "1", "Awal", 3,
        "Rian (Teman)", "Kanan", "Biasa",
        "Bro, lu nggak capek semalem lembur shift kantor terus pagi ini langsung masuk kelas pagi?",
        "Realitas beban ganda Fabian."
    ],
    [
        "STR_PRO_04", "Prologue", "CHR-04", "1", "Awal", 4,
        "Fabian", "Kiri", "Lelah",
        "Capek itu risiko, Yan. Yang penting fisik dijaga jangan sampai ambruk. Kuliah jalan, dompet aman.",
        "Determinasi Fabian menghadapi kenyataan hidup."
    ],
    # --- PROLOGUE: DIVAN (CHR-05, Pendidikan Bhs Inggris, ESFJ, Reflective Learner) ---
    [
        "STR_PRO_05", "Prologue", "CHR-05", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Taman depan FKIP tampak rindang. Divan sedang duduk santai menikmati novel bahasa Inggris sambil menyeruput es cokelat.",
        "Pengenalan Divan calon pendidik yang reflektif."
    ],
    [
        "STR_PRO_05", "Prologue", "CHR-05", "1", "Awal", 2,
        "Divan", "Kiri", "Senang",
        "Belajar pedagogi itu paling enak dinikmati pelan-pelan sambil rehat begini. Konsepnya justru jauh lebih nempel di kepala.",
        "Karakteristik Reflective Learner Divan."
    ],
    [
        "STR_PRO_05", "Prologue", "CHR-05", "1", "Awal", 3,
        "Budi (Teman)", "Kanan", "Panik",
        "Van! Santai banget lu baca novel di taman, padahal microteaching kelompok kita jadwalnya lusa!",
        "Kontras kepanikan teman vs ketenangan Divan."
    ],
    # --- PROLOGUE: SHEVA (CHR-06, Cowok / Mahasiswa Informatika FMIPA, INTJ, Deep Architect) ---
    [
        "STR_PRO_06", "Prologue", "CHR-06", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Laboratorium Komputasi FMIPA yang hening. Suara ketikan mechanical keyboard terdengar teratur dari meja paling sudut.",
        "Suasana fokus Sheva mahasiswa informatika analitikal."
    ],
    [
        "STR_PRO_06", "Prologue", "CHR-06", "1", "Awal", 2,
        "Sheva", "Kiri", "Fokus",
        "Struktur algoritma ini udah optimal. Daripada ikut kumpul-kumpul nggak jelas di kantin yang nguras energi, mending fokus nyelesaiin kode di sini.",
        "Karakteristik Sheva: cowok analitikal, introvert akut, benci nongkrong basa-basi."
    ],
    [
        "STR_PRO_06", "Prologue", "CHR-06", "1", "Awal", 3,
        "Teman Lab", "Kanan", "Biasa",
        "Shev, anak-anak ngajak nongkrong di warkop depan abis praktikum Struktur Data, mau ikut nggak?",
        "Ajakan sosial teman sekelas."
    ],
    [
        "STR_PRO_06", "Prologue", "CHR-06", "1", "Awal", 4,
        "Sheva", "Kiri", "Biasa",
        "Nggak dulu. Baterai sosialku habis kalau dipaksa basa-basi. Aku mau pulang ke kos dan tidur nyenyak aja.",
        "Sifat Sheva: menjaga energi sosial, lebih suka rehat tidur nyenyak."
    ],
    # --- TRANSISI CHAPTER: BULAN 1 -> 2 (SHEVA CHR-06 - PRODUKTIF) ---
    [
        "STR_CH1_06_PROD", "Chapter_Transition", "CHR-06", "1", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Bulan pertama berakhir tanpa cela di kamar kos Sheva. Terminal kode di layarnya menampilkan status 'Build Succeeded'.",
        "Evaluasi produktif Sheva di akhir bulan 1."
    ],
    [
        "STR_CH1_06_PROD", "Chapter_Transition", "CHR-06", "1", "Produktif", 2,
        "Sheva", "Kiri", "Senang",
        "Begitu masuk mode fokus tanpa distraksi, tiga modul praktikum selesai dalam semalam. Ritme kayak gini yang harus dipertahankan.",
        "Refleksi efisiensi The Zone Sheva."
    ],
    # --- ENDING UNIVERSAL: CUM LAUDE (END_01) ---
    [
        "STR_END_01_UNIV", "Ending_Universal", "ALL", "4", "END_01", 1,
        "Narator", "None", "Biasa",
        "Gedung rektorat dipadati wisudawan dan para orang tua yang tersenyum bangga. Suara tepuk tangan menggema di seluruh aula.",
        "Momen sakral kelulusan terbaik."
    ],
    [
        "STR_END_01_UNIV", "Ending_Universal", "ALL", "4", "END_01", 2,
        "Dekan Fakultas", "Kanan", "Senang",
        "Selamat atas perjuangan luar biasa kalian. Lulus dengan predikat Cum Laude bukan hanya soal angka, melainkan bukti ketekunan dan disiplin diri yang matang.",
        "Pidato kelulusan resmi dekanat."
    ],
    # --- ENDING UNIVERSAL: DROP OUT BURNOUT (END_07) ---
    [
        "STR_END_07_UNIV", "Ending_Universal", "ALL", "4", "END_07", 1,
        "Narator", "None", "Biasa",
        "Ruang administrasi akademik tampak hening. Sepucuk surat pemberitahuan resmi bertanda tangan dekan tergeletak di atas meja.",
        "Suasana dingin dan sunyi sanksi drop out."
    ],
    [
        "STR_END_07_UNIV", "Ending_Universal", "ALL", "4", "END_07", 2,
        "Staf Akademik", "Kanan", "Lelah",
        "Dengan berat hati kami sampaikan bahwa proses studi tidak dapat dilanjutkan akibat akumulasi beban dan kondisi psikologis yang telah melampaui batas toleransi.",
        "Pengumuman formal putus studi."
    ],
    # --- ENDING EPILOGUE: SHEVA CUM LAUDE (END_01 x CHR-06) ---
    [
        "STR_END_01_EPI_CHR06", "Ending_Epilogue", "CHR-06", "4", "END_01", 1,
        "Dosen Pembimbing", "Kanan", "Senang",
        "Sheva, arsitektur sistem skripsi komputasi kamu dipuji para penguji. Cum Laude ini sangat layak untuk kerja keras analitikalmu.",
        "Apresiasi dosen terhadap skripsi Sheva."
    ],
    [
        "STR_END_01_EPI_CHR06", "Ending_Epilogue", "CHR-06", "4", "END_01", 2,
        "Sheva", "Kiri", "Senang",
        "Terima kasih banyak, Pak. Kuncinya memang tahu kapan harus mengunci diri buat riset mendalam dan kapan harus tidur cukup tanpa memaksakan diri.",
        "Kedewasaan Sheva menyeimbangkan fokus dan istirahat."
    ]
]

with open(STORY_CSV, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(story_rows)

print("Updated 16_STORY_VISUAL_NOVEL.csv. Importing to Google Sheets...")
cmd = [GSHEETS_CLI, "mutate", "import-csv", SPREADSHEET_ID, STORY_CSV, "--sheet", "16_STORY_VISUAL_NOVEL"]
res = subprocess.run(cmd, capture_output=True, text=True, check=True)
print("Result:", res.stdout)
