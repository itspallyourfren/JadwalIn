"""
Skrip pembaruan kartu teknik 35 dan tutorial lengkap dengan format humanis & 3 bagian.
"""

import openpyxl
import json
import os

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'

def get_cards_and_tutorials():
    cards = {
        'TEK_01': {
            'name': "Teknik Pomodoro (Ritme Fokus & Rehat)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +4 Poin Pemahaman Materi & +9 Poin Kemajuan Tugas",
            'special': "Mendongkrak penguasaan materi: Langsung menambah +14% Poin Pemahaman pada mata kuliah tugas yang kamu targetkan (minimal +1 poin).",
            'desc': "Kamu mengatur alarm 25 menit untuk menatap materi tanpa distraksi, disusul rehat sejenak 5 menit untuk menyegarkan pikiran."
        },
        'TEK_02': {
            'name': "Pecah Tugas (Task Chunking)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | -1 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +0 Poin Pemahaman Materi & +12 Poin Kemajuan Tugas",
            'special': "Memecah target tugas aktif menjadi 3 tahapan kecil (masing-masing 1/3 dari total pengerjaan), membuat beban pengerjaan terasa jauh lebih enteng.",
            'desc': "Kamu membedah tugas besar yang menumpuk menjadi 3 babak pengerjaan kecil yang terasa jauh lebih ringan dan teratur."
        },
        'TEK_03': {
            'name': "Paket Godaan (Temptation Bundling)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | Menyeimbangkan Semangat & Stres tepat di angka 5",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +7 Poin Kemajuan Tugas",
            'special': "Langsung menstabilkan kondisi batin: Mengunci tingkat Stres dan Semangat Belajar (Joy) tepat berada di posisi tengah yang seimbang (angka 5).",
            'desc': "Kamu memasangkan tugas kuliah yang membosankan dengan camilan atau lagu favorit untuk menjaga mood tetap seimbang."
        },
        'TEK_04': {
            'name': "Efek Zeigarnik (Langkah Pertama)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +0 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +6 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Bantuan kilat untuk materi yang masih asing: Jika Poin Pemahaman mata kuliahmu masih rendah (di bawah 30 poin), kartu ini langsung memberikan suntikan instan +16 Poin Pemahaman!",
            'desc': "Kamu memaksa diri mengetik kalimat pertama untuk memancing rasa penasaran alamiah otak agar terus melanjutkan tugas."
        },
        'TEK_05': {
            'name': "Rantai Rutinitas (Seinfeld Strategy)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Kekuatan kebiasaan rutin: Tiap kali kartu ini dimainkan secara berturut-turut, kamu mendapat bonus progres makin besar (+0 / +7 / +14 Progres tugas) dan kartu ini berpeluang 100% muncul kembali esok hari.",
            'desc': "Kamu membangun kebiasaan belajar harian tanpa bolong barang sehari pun di meja belajarmu."
        },
        'TEK_06': {
            'name': "Aturan 85% (Kumpul Tanpa Ragu)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +2 Semangat Belajar | -2 Beban Stres",
            'output': "Menghasilkan +1 Poin Pemahaman Materi & +8 Poin Kemajuan Tugas",
            'special': "Penyelamat deadline: Jika progres tugasmu sudah mencapai minimal 85%, kartu ini langsung melengkapinya menjadi 100% tuntas siap kumpul! (Hanya berlaku untuk tugas reguler, tidak berlaku untuk Skripsi/TA).",
            'desc': "Kamu meredam sifat perfeksionis berlebihan dan memberanikan diri menganggap tugas sudah layak kumpul."
        },
        'TEK_07': {
            'name': "Pakta Komitmen (Ulysses Pact)",
            'vitals': "Membutuhkan 5 Tenaga Fisik | -2 Semangat Belajar | +4 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +10 Poin Kemajuan Tugas",
            'special': "Kerja keras tanpa kompromi: Seluruh hasil progres tugas yang kamu dapatkan pada waktu belajar ini langsung DILIPATGANDAKAN 2x lipat!",
            'desc': "Kamu memblokir seluruh godaan dan menitipkan distraksimu ke teman agar tidak ada jalan mundur dari meja belajar."
        },
        'TEK_08': {
            'name': "Aturan 10 Menit (10-Minute Rule)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Jika Semangat Belajarmu sedang bagus (di atas angka 5): Kamu berpeluang 50% mendapatkan bonus lonjakan +15% Progres pada 1 tugas acak ATAU +10% Pemahaman materi.",
            'desc': "Kamu bernegosiasi dengan rasa malasmu untuk hanya mencoba fokus selama sepuluh menit permulaan."
        },
        'TEK_09': {
            'name': "Santap Si Katak (Eat That Frog!)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | +1 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +8 Poin Kemajuan Tugas",
            'special': "Efektifitas awalan: Memberikan bonus raksasa (+12 Progres & meredakan -2 Stres) jika tugas baru dimulai (<25%), bonus sedang (+6 Progres) pada tugas menengah (25-59%), dan +2 Progres jika sudah hampir selesai.",
            'desc': "Kamu memilih langsung menabrak materi tersulit begitu bangun pagi saat energimu masih segar."
        },
        'TEK_10': {
            'name': "Prinsip Pareto (Fokus 20% Inti)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +5 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Dongkrak pemahaman kilat: Jika Poin Pemahaman matkulmu masih di bawah 80 poin, kamu mendapat bonus tambahan sebesar 50% dari pemahamanmu saat ini (maksimal tambahan +12 poin).",
            'desc': "Kamu menyaring silabus dan hanya mempelajari kisi-kisi utama yang memberi dampak nilai terbesar."
        },
        'TEK_11': {
            'name': "Rumus Target 1-3-5 (The 1-3-5 Rule)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Efisiensi ganda: Memberikan limpahan +3 Progres ke 1 tugas aktif lain di mejamu, serta melipatgandakan 2x lipat hasil pemulihan energimu saat istirahat berikutnya.",
            'desc': "Kamu menyusun agenda kerja harian yang terukur agar tidak kewalahan menatap daftar tugas."
        },
        'TEK_12': {
            'name': "Blok Waktu Khusus (Time Blocking)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | +0 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +9 Poin Kemajuan Tugas",
            'special': "Selama 2 waktu belajar ke depan: Pengerjaan tugasmu mendapat bonus +35% Progres dan diskon hemat -1 Tenaga, namun pemulihan saat rehat sementara berkurang 50%.",
            'desc': "Kamu memagari jadwal belajarmu dalam blok waktu ketat yang bebas dari obrolan media sosial."
        },
        'TEK_13': {
            'name': "Rencana WOOP (Harapan & Hambatan)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +2 Semangat Belajar | +0 Beban Stres",
            'output': "Menghasilkan +4 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Perisai ketenangan pikiran: Selama 4 waktu belajar ke depan, peningkatan tingkat Stresmu dibatasi maksimal hanya bisa bertambah +1 poin per babak.",
            'desc': "Kamu merumuskan apa yang ingin kamu capai sekaligus mengantisipasi distraksi yang mungkin menghadang."
        },
        'TEK_14': {
            'name': "Antisipasi Terburuk (Premortem Analysis)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | -2 Semangat Belajar | Mengunci Stres di angka 9",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +8 Poin Kemajuan Tugas",
            'special': "Tekanan darurat yang memacu hasil: Selama 3 waktu belajar ke depan, tingkat Stresmu dikunci di angka 9 (kebal dari tumbang/burnout) dan seluruh hasil Progres & Pemahaman melonjak 1.5x lipat!",
            'desc': "Kamu membayangkan potensi kegagalan presentasi di depan dosen penguji agar bisa menambal celah sejak awal."
        },
        'TEK_15': {
            'name': "Metode Feynman (Jelaskan ke Orang Lain)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +2 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +7 Poin Pemahaman Materi & +4 Poin Kemajuan Tugas",
            'special': "Pemahaman mendalam: Selama 3 waktu belajar ke depan, seluruh perolehan Poin Pemahaman materimu bertambah ekstra +20%!",
            'desc': "Kamu membayangkan sedang mengajari teman sebangku menggunakan analogi sehari-hari tanpa istilah ribet."
        },
        'TEK_16': {
            'name': "Uji Ingatan Mandiri (Active Recall)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +6 Poin Pemahaman Materi & +4 Poin Kemajuan Tugas",
            'special': "Suntikan penguasaan materi: Seketika menambah Poin Pemahaman materi saat ini sebesar +12% secara instan.",
            'desc': "Kamu menyembunyikan catatan kuliahmu dan menguji seberapa banyak konsep yang sudah berhasil kamu kuasai."
        },
        'TEK_17': {
            'name': "Bedah Materi Mendalam (Metode SQ3R)",
            'vitals': "Hanya bisa dipakai di waktu Malam (Butuh min. 4 Tenaga) | +1 Semangat | +3 Stres",
            'output': "Menghasilkan +8 Poin Pemahaman Materi & +7 Poin Kemajuan Tugas",
            'special': "Lonjakan belajar malam: Memberikan tambahan progres dan pemahaman materi berskala masif tanpa memicu pusing atau mengorbankan waktu Pagimu esok hari.",
            'desc': "Kamu menghabiskan waktu malam yang hening untuk membedah buku teks tebal secara menyeluruh."
        },
        'TEK_18': {
            'name': "Tumpahkan Catatan (The Blurting Method)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +0 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +4 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Limpahan ke seluruh tugas: Selama 2 waktu belajar ke depan, setiap tambahan +1 Pemahaman yang kamu peroleh akan otomatis menyumbangkan +2 Progres ke seluruh tugas aktif di mejamu.",
            'desc': "Kamu menumpahkan seluruh isi ingatanmu ke atas kertas buram tanpa henti untuk mengukur daya serap materi."
        },
        'TEK_19': {
            'name': "Belajar Bersilang (Interleaving Method)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +2 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +4 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Kesegaran pikiran: Selama 4 waktu belajar ke depan, setiap kali kamu berganti target mata kuliah, kamu mendapat bonus +50% Pemahaman dan tambahan +4 Progres tugas.",
            'desc': "Kamu menyelingi waktu belajar antara dua mata kuliah yang berbeda karakteristik agar pikiran tetap dinamis."
        },
        'TEK_20': {
            'name': "Kotak Kartu Tanya-Jawab (Leitner System)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +5 Poin Pemahaman Materi & +4 Poin Kemajuan Tugas",
            'special': "Retensi ilmu jangka panjang: Selama 3 waktu belajar ke depan, seluruh perolehan Poin Pemahaman belajarmu meningkat stabil sebesar +15%.",
            'desc': "Kamu mengelompokkan kartu rangkuman berdasarkan seberapa sering kamu berhasil menjawabnya dengan benar."
        },
        'TEK_21': {
            'name': "Peta Konsep Visual (Mind Mapping)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +2 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +7 Poin Kemajuan Tugas",
            'special': "Struktur tugas yang rapi: Selama 3 waktu belajar ke depan, seluruh perolehan progres tugas perkuliahanmu melesat naik +33%!",
            'desc': "Kamu menggambar bagan warna-warni di atas kertas karton untuk menghubungkan ide-ide pokok perkuliahan."
        },
        'TEK_22': {
            'name': "Paduan Visual & Teks (Dual Coding)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +4 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Limpahan wawasan silang: Otomatis menyalin 30% dari Poin Pemahaman materi baru yang kamu dapatkan ke 1 mata kuliah lain secara acak.",
            'desc': "Kamu memadukan diagram alir bergambar dengan rangkuman poin tulisan tangan di lembar catatan belajarmu."
        },
        'TEK_23': {
            'name': "Proyek Sampingan (Side Hustle - Eksklusif Fabian)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +4 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +0 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Kartu khas Fabian: Selama 3 waktu belajar ke depan, Beban Pikiran mejamu berkurang -1 poin dan kamu langsung mendapatkan suntikan +4 Semangat Belajar (Joy) seketika.",
            'desc': "Kamu mencuri waktu luang untuk mengerjakan pesanan desain atau proyek lepas yang menghasilkan uang jajan."
        },
        'TEK_24': {
            'name': "Sistem Kebut Semalam (Exhaust SKS - Darurat)",
            'vitals': "Hanya 1x pakai per semester (Kartu Sobek) | Menghabiskan seluruh sisa tenaga",
            'output': "Menghasilkan +1 Poin Pemahaman Materi & +18 Poin Kemajuan Tugas",
            'special': "Pengerahan tenaga darurat: Memberikan lonjakan progres tugas berskala masif dalam satu malam, namun kartunya langsung sobek (hilang dari daftar rencana belajar sepanjang sisa semester).",
            'desc': "Kamu mengerahkan seluruh cadangan energimu di malam genting menjelang pagi hari pengumpulan tugas."
        },
        'TEK_25': {
            'name': "Matriks Skala Prioritas (Eisenhower Matrix)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | -1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Fokus terarah: Selama 3 waktu belajar ke depan, setiap kali kamu menuntaskan sesi pengerjaan tugas, kamu mendapatkan bonus flat +4 Progres tugas.",
            'desc': "Kamu membagi daftar tugas mejamu ke dalam 4 kotak prioritas agar energimu tidak terhambur sia-sia."
        },
        'TEK_26': {
            'name': "Menunda Produktif (Structured Procrastination)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +2 Semangat Belajar | -1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +4 Poin Kemajuan Tugas",
            'special': "Menenangkan pikiran sambil tetap maju: Memulihkan +2 Semangat, meredakan -1 Stres, dan menyumbang +12% target progres ke maksimal 2 tugas aktif lain di mejamu.",
            'desc': "Kamu mengalihkan rasa jenuh dari tugas utama ke tugas-tugas pendukung lain yang lebih ringan namun tetap berfaedah."
        },
        'TEK_27': {
            'name': "Aksi Sprint Kilat (Action Method Sprint)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | +1 Semangat Belajar | +2 Beban Stres",
            'output': "Menghasilkan +0 Poin Pemahaman Materi & +11 Poin Kemajuan Tugas",
            'special': "Jika Tenagamu masih prima (di atas angka 7): Menghasilkan bonus ekstra kilat +8 Progres (total lompatan 19 poin progres tugas tanpa menambah pemahaman materi).",
            'desc': "Kamu membuang keraguan dan langsung mengetik naskah laporan tugas tanpa memedulikan ejaan terlebih dahulu."
        },
        'TEK_28': {
            'name': "Enam Prioritas Esok (Ivy Lee Method)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +1 Semangat Belajar | -1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +4 Poin Kemajuan Tugas",
            'special': "Awalan pagi yang hemat tenaga: Memberikan potongan hemat 50% biaya Tenaga (dibulatkan ke atas) untuk kartu aksi yang kamu jalankan pada waktu Pagi esok hari.",
            'desc': "Kamu menata 6 agenda utama di buku harianmu sebelum tidur agar esok hari kamu bisa langsung mulai tanpa bingung."
        },
        'TEK_29': {
            'name': "Konsentrasi Puncak (Flow State Sprint)",
            'vitals': "Membutuhkan 4 Tenaga Fisik | +2 Semangat Belajar | +0 Beban Stres",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +8 Poin Kemajuan Tugas",
            'special': "Kondisi pikiran hening: Jika tingkat Stresmu rendah (di bawah angka 6), kamu mendapat tambahan +6 Progres dan tingkat Stresmu terkunci aman (+0 Stres) sepanjang 1 babak ke depan.",
            'desc': "Kamu tenggelam ke dalam keheningan fokus yang mendalam di mana waktu terasa berjalan begitu cepat."
        },
        'TEK_30': {
            'name': "Papan Alur Tugas (Kanban Focus)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +2 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +6 Poin Kemajuan Tugas",
            'special': "Manajemen banyak tugas: Menambahkan bonus progres ke seluruh tugas aktif di mejamu sebesar jumlah total tugas yang sedang terbuka saat ini.",
            'desc': "Kamu menempelkan memo warna-warni di dinding kamar kos untuk melihat pergerakan progres tugas secara visual."
        },
        'TEK_31': {
            'name': "Hitungan 5 Detik (5-Second Rule)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +1 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Pelecut awalan tugas: Jika progres tugas targetmu masih di bawah 10%, kartu ini langsung melipatgandakan progres 2x lipat (+20 poin progres) sekaligus memulihkan +1 Tenaga fisikmu!",
            'desc': "Kamu menghitung mundur cepat untuk mengalahkan godaan menunda dan langsung menyambar buku kuliah."
        },
        'TEK_32': {
            'name': "Curhat Masalah Tugas (Rubber Duck Debugging)",
            'vitals': "Membutuhkan 2 Tenaga Fisik | +2 Semangat Belajar | -2 Beban Stres",
            'output': "Menghasilkan +3 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Jika pada babak sebelumnya kamu baru saja belajar materi: Kamu mendapatkan 2x lipat Poin Pemahaman, pulih +2 Tenaga, reda -3 Stres, dan bertambah +2 Semangat Belajar!",
            'desc': "Kamu menceritakan kerumitan tugasmu kepada benda mati atau boneka maskot di meja untuk mengurai kebuntuan."
        },
        'TEK_33': {
            'name': "Ritme Jam Biologis (Biological Prime Time)",
            'vitals': "Biaya & dampak menyesuaikan waktu belajarmu saat kartu ini dimainkan",
            'output': "Menghasilkan kemajuan tugas & pemahaman materi yang seimbang",
            'special': (
                "Dampak dinamis yang menyesuaikan waktu belajarmu saat kartu ini dimainkan:\n"
                "• 🌅 Waktu Pagi: Memakai 2 Tenaga untuk mendongkrak +3 Semangat Belajar dan +6 Poin Pemahaman materi.\n"
                "• ☀️ Waktu Siang: Memicu kerja keras (+2 Stres), namun memulihkan +4 Tenaga dan mempercepat +4 Progres tugas.\n"
                "• 🌇 Waktu Sore: Mengistirahatkan otak (-4 Pemahaman) untuk mengisi ulang +3 Tenaga fisik dan meredakan -3 Stres.\n"
                "• 🌙 Waktu Malam: Mengurangi waktu santai (-2 Joy) demi memulihkan +4 Tenaga fisik dan menenangkan -2 Stres sebelum tidur."
            ),
            'desc': "Kamu menyelaraskan ritme aktivitas mejamu dengan jam biologis tubuh sepanjang hari untuk mencapai hasil maksimal."
        },
        'TEK_34': {
            'name': "Hukum Parkinson (Desakan Tenggat Waktu)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +0 Semangat Belajar | +3 Beban Stres",
            'output': "Menghasilkan +1 Poin Pemahaman Materi & +7 Poin Kemajuan Tugas",
            'special': "Jika sisa tenggat tugas targetmu tinggal 1 Hari lagi: Memberikan lonjakan besar +10 Progres tugas seketika, namun menambah beban Stres ekstra (+2 Stres tambahan).",
            'desc': "Kamu memanfaatkan tekanan waktu yang mendekat untuk memacu kecepatan jemarimu menyelesaikan laporan."
        },
        'TEK_35': {
            'name': "Tumpuk Kebiasaan Baik (Habit Stacking)",
            'vitals': "Membutuhkan 3 Tenaga Fisik | +1 Semangat Belajar | +1 Beban Stres",
            'output': "Menghasilkan +2 Poin Pemahaman Materi & +5 Poin Kemajuan Tugas",
            'special': "Manfaat jangka panjang: Setiap kali kartu ini kamu mainkan, kartu ini secara permanen mendapatkan tambahan bonus +4 Progres tugas untuk pemakaian-pemakaian berikutnya sepanjang semester ini!",
            'desc': "Kamu menautkan sesi belajar barumu tepat setelah rutinitas harian yang sudah santai kamu lakukan."
        }
    }

    tutorials = {
        'TUT-CHOICE-BADGE': "PANDUAN AKADEMIK MAHASISWA BARU",
        'TUT-CHOICE-TITLE': "Pilih Format Panduan Belajar",
        'TUT-CHOICE-SUB': "Tentukan metode panduan yang paling nyaman sebelum kamu mulai menata jadwal kuliah.",
        'TUT-CHOICE-OPT-A-TITLE': "BUKU SAKU (Quick Guide Teks & Rangkuman)",
        'TUT-CHOICE-OPT-A-DESC': "Baca ringkasan aturan perkuliahan, fungsi 4 bar vitalitas, dan strategi lulus dalam bentuk lembar bacaan santai.",
        'TUT-CHOICE-OPT-B-TITLE': "PANDUAN PRAKTIK LANGSUNG (Interaktif)",
        'TUT-CHOICE-OPT-B-DESC': "Panduan langkah demi langkah langsung di atas meja belajar dengan simulasi klik tombol nyata.",
        'TUT-STEP-1-TITLE': "Langkah 1/7: Ambil & Sematkan Tugas ke Meja",
        'TUT-STEP-1-INST': (
            "🎯 **Aksi Utama: Klik tombol [+ PIN KE MEJA] pada tugas TSK-0103 di Laci Tugas.**\n"
            "• Meja belajarmu memiliki 3 slot untuk menaruh tugas yang ingin kamu kerjakan aktif.\n"
            "• Mengambil tugas dari laci akan menaruhnya di depan matamu agar siap dikerjakan.\n"
            "💡 *Tips Mahasiswa: Meja belajar maksimal menampung 3 tugas sekaligus agar fokus pikiranmu tidak terpecah!*"
        ),
        'TUT-STEP-1-TIP': "Meja belajarmu dapat menampung maksimal 3 tugas aktif sekaligus agar fokus pikiranmu tidak terpecah.",
        'TUT-STEP-2-TITLE': "Langkah 2/7: Aktifkan Tugas sebagai Target",
        'TUT-STEP-2-INST': (
            "🎯 **Aksi Utama: Klik kartu tugas 'Review Jurnal' (TSK-0101) di meja belajarmu.**\n"
            "• Tugas yang kamu pilih akan menjadi sasaran aktif dari kartu belajar yang kamu mainkan.\n"
            "• Tugas aktif ditandai dengan garis tepi emas menyala dan label TARGET AKTIF.\n"
            "💡 *Tips Mahasiswa: Selalu tentukan target tugas sebelum memilih kartu belajar agar tenagamu tidak terbuang sia-sia.*"
        ),
        'TUT-STEP-2-TIP': "Tugas aktif ditandai dengan strip dan garis tepi emas serta label TARGET AKTIF.",
        'TUT-STEP-3-TITLE': "Langkah 3/7: Cari Ide Lain (Reroll)",
        'TUT-STEP-3-INST': (
            "🎯 **Aksi Utama: Klik tombol 'Cari Ide Lain [R]' di dekat kartu belajarmu.**\n"
            "• Tombol ini akan mengganti 3 kartu ide belajar di tanganmu dengan pilihan kartu baru.\n"
            "• Gunakan saat kartu yang muncul kurang sesuai dengan kebutuhan energimu saat ini.\n"
            "💡 *Tips Mahasiswa: Kuota cari ide baru diisi ulang 2 kali setiap waktu Pagi tiba.*"
        ),
        'TUT-STEP-3-TIP': "Kuota 2 kali Cari Ide Lain akan diisi ulang otomatis setiap awal waktu Pagi.",
        'TUT-STEP-4-TITLE': "Langkah 4/7: Pilih Istirahat Sejenak",
        'TUT-STEP-4-INST': (
            "🎯 **Aksi Utama: Klik tombol 'Istirahat Sejenak' di samping tombol jalankan rencana.**\n"
            "• Beristirahat akan memulihkan +3 Tenaga Fisik dan membuang -2 Beban Stres seketika.\n"
            "• Sangat berguna jika tenagamu tiris atau pikiranmu mulai jenuh menatap tugas.\n"
            "💡 *Tips Mahasiswa: Istirahat yang cukup adalah kunci agar kamu tidak tumbang (burnout) di tengah semester!*"
        ),
        'TUT-STEP-4-TIP': "Istirahat sejenak memulihkan +3 Tenaga fisik dan membuang -2 Beban Stres.",
        'TUT-STEP-5-TITLE': "Langkah 5/7: Catatan Hasil Rehat Santai",
        'TUT-STEP-5-INST': (
            "🎯 **Aksi Utama: Klik pop-up hasil rehat santai atau tekan tombol [ESC] untuk menutup.**\n"
            "• Pop-up ini merangkum pertambahan tenaga dan penurunan stres yang baru saja kamu nikmati.\n"
            "• Karaktermu kini siap kembali produktif dengan pikiran yang lebih jernih.\n"
            "💡 *Tips Mahasiswa: Perhatikan angka tenaga fisikmu di sudut kiri atas sebelum mulai nugas.*"
        ),
        'TUT-STEP-5-TIP': "Informasi hasil rehat mencatat pertambahan tenaga fisik yang berhasil kamu kumpulkan.",
        'TUT-STEP-6-TITLE': "Langkah 6/7: Pilih Kartu Pomodoro & Jalankan Rencana",
        'TUT-STEP-6-INST': (
            "🎯 **Aksi Utama: Pilih kartu 'Teknik Pomodoro' (TEK_01) lalu tekan tombol 'JALANKAN RENCANA'.**\n"
            "• Teknik Pomodoro memadukan 25 menit fokus penuh dengan 5 menit rehat ringan.\n"
            "• Pilihan ini membutuhkan 3 Tenaga dan menyumbang kemajuan pesat pada tugas aktifmu.\n"
            "💡 *Tips Mahasiswa: Makin tinggi Poin Pemahaman materimu, makin cepat persentase tugasmu merayap naik!*"
        ),
        'TUT-STEP-6-TIP': "Aksi ini langsung menuntaskan progres tugas Review Jurnal hingga 100% tuntas!",
        'TUT-STEP-7-TITLE': "Langkah 7/7: Kumpulkan Tugas ke Dosen",
        'TUT-STEP-7-INST': (
            "🎯 **Aksi Utama: Klik tombol 'KUMPULKAN TUGAS' pada tugas yang sudah 100% tuntas.**\n"
            "• Mengumpulkan tugas akan mengunci nilai tugasmu dan mengosongkan slot di meja belajar.\n"
            "• Kamu bisa mengambil tugas baru dari laci untuk terus mengumpulkan nilai akademik.\n"
            "💡 *Tips Mahasiswa: Selamat! Kamu sudah menguasai alur dasar simulasi perkuliahan di Jadwal-In!*"
        ),
        'TUT-STEP-7-TIP': "Tugas yang berhasil dikumpulkan akan langsung tercatat di lembar KHS akhir semester.",
        'TUT-COMPLETE-TITLE': "Selamat! Kamu Siap Menaklukkan Semester Ini!",
        'TUT-COMPLETE-DESC': "Seluruh dasar manajemen waktu dan perkuliahan sudah kamu kuasai. Waktunya membuktikan strategimu di meja belajar nyata!",
        'TUT-BTN-START-GAME': "Mulai Perkuliahan Sekarang!"
    }

    return cards, tutorials

def apply_cards_and_tutorials():
    wb = openpyxl.load_workbook(XLSX_PATH)
    cards, tutorials = get_cards_and_tutorials()

    # Apply to 03_KARTU_TEKNIK_35
    ws_tek = wb['03_KARTU_TEKNIK_35']
    count_tek = 0
    for row in list(ws_tek.iter_rows(values_only=False))[3:]:
        if len(row) < 9 or not row[2].value:
            continue
        elem_id = str(row[2].value).strip()
        parts = elem_id.split('-')
        cid = parts[0]
        field = parts[1] if len(parts) > 1 else ''

        if cid in cards:
            cdata = cards[cid]
            if field == 'NAME':
                row[6].value = cdata['name']
                row[7].value = 'Review (Siap Diperiksa)'
                row[8].value = "Nama teknik dengan subtitle bahasa Indonesia yang jelas"
                count_tek += 1
            elif field == 'VITALS':
                row[6].value = cdata['vitals']
                row[7].value = 'Review (Siap Diperiksa)'
                row[8].value = "Biaya dijabarkan dengan kata-kata utuh tanpa singkatan"
                count_tek += 1
            elif field == 'OUTPUT':
                row[6].value = cdata['output']
                row[7].value = 'Review (Siap Diperiksa)'
                row[8].value = "Output dasar dijabarkan utuh dalam Poin Pemahaman & Kemajuan Tugas"
                count_tek += 1
            elif field == 'SPECIAL':
                row[6].value = cdata['special']
                row[7].value = 'Review (Siap Diperiksa)'
                row[8].value = "Efek dijabarkan dengan narasi + poin dampak tanpa aljabar/simbol membingungkan"
                count_tek += 1
            elif field == 'DESC':
                row[6].value = cdata['desc']
                row[7].value = 'Review (Siap Diperiksa)'
                row[8].value = "Cerita naratif aksi nyata mahasiswa di meja belajar"
                count_tek += 1

    # Apply to 12_TUTORIAL_LENGKAP
    ws_tut = wb['12_TUTORIAL_LENGKAP']
    count_tut = 0
    for row in list(ws_tut.iter_rows(values_only=False))[3:]:
        if len(row) < 9 or not row[2].value:
            continue
        elem_id = str(row[2].value).strip()
        if elem_id in tutorials:
            row[6].value = tutorials[elem_id]
            row[7].value = 'Review (Siap Diperiksa)'
            row[8].value = "Format 3 Bagian: Bold Aksi, Bullet Langkah, Italic Tips Mahasiswa"
            count_tut += 1

    wb.save(XLSX_PATH)
    print(f"Berhasil memperbarui {count_tek} entri pada 03_KARTU_TEKNIK_35 dan {count_tut} entri pada 12_TUTORIAL_LENGKAP!")

if __name__ == '__main__':
    apply_cards_and_tutorials()
