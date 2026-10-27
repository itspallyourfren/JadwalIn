"""
Pembaruan menyeluruh 50 entri tutorial pada 12_TUTORIAL_LENGKAP
ke dalam format 3 bagian:
🎯 **Aksi Utama** (Bold)
• **Rincian Langkah** (Bullet Points)
💡 *Tips Mahasiswa* (Italic)
"""

import openpyxl

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'

def get_tutorial_data():
    return {
        'TUT-CHOICE-BADGE': "PANDUAN AKADEMIK MAHASISWA BARU",
        'TUT-CHOICE-TITLE': "Pilih Format Panduan Belajar",
        'TUT-CHOICE-SUB': "Tentukan metode panduan yang paling nyaman sebelum kamu mulai menata jadwal kuliah.",
        'TUT-CHOICE-OPT-A-TITLE': "BUKU SAKU (Rangkuman Santai)",
        'TUT-CHOICE-OPT-A-DESC': "Baca ringkasan aturan perkuliahan, fungsi 4 bar vitalitas, dan strategi lulus dalam lembar bacaan santai.",
        'TUT-CHOICE-OPT-B-TITLE': "TUR INTERAKTIF MEJA BELAJAR",
        'TUT-CHOICE-OPT-B-DESC': "Panduan langsung langkah demi langkah di atas meja belajar dengan simulasi klik tombol nyata.",
        'TUT-CHOICE-HINT': "💡 *Tips Mahasiswa: Sangat disarankan mencoba Tur Interaktif terlebih dahulu jika ini kali pertama kamu bermain!*",
        
        # 25 Driver.js Tour Steps
        'TOUR-STEP-01': (
            "🎯 **Identitas Mahasiswa & Profil Akademik**\n"
            "• Menampilkan nama, foto KTM, jurusan, dan semester yang sedang kamu tempuh.\n"
            "• Klik ikon info [i] untuk melihat kepribadian dan kebiasaan belajarmu.\n"
            "💡 *Tips Mahasiswa: Kenali karaktermu agar bisa memanfaatkan kelebihan belajarnya secara maksimal.*"
        ),
        'TOUR-STEP-02': (
            "🎯 **Pop-Up Rincian Karakter & Skripsi**\n"
            "• Menjelaskan sifat positif, sifat negatif, dan waktu dimulainya Tugas Akhir (Skripsi).\n"
            "• Membantu kamu merancang strategi jangka panjang sejak hari pertama.\n"
            "💡 *Tips Mahasiswa: Jangan kaget saat tugas skripsi muncul, siapkan tenagamu sejak pertengahan semester!*"
        ),
        'TOUR-STEP-03': (
            "🎯 **Kondisi Pikiran & Suasana Hati (Baki Kondisi)**\n"
            "• Menampilkan status emosional atau fisik sementara yang sedang kamu alami.\n"
            "• Berisi dorongan semangat (Kondisi Positif) maupun gangguan mental (Beban Pikiran).\n"
            "💡 *Tips Mahasiswa: Arahkan kursor ke lambang kondisi untuk membaca efek dan cara meredakannya.*"
        ),
        'TOUR-STEP-04': (
            "🎯 **Tenaga Fisik (Energi: Skala 0–10)**\n"
            "• Bahan bakar utamamu untuk menjalankan ide belajar dan beraktivitas kuliah.\n"
            "• Terkuras saat nugas dan bertambah saat kamu istirahat sejenak atau tidur malam.\n"
            "💡 *Tips Mahasiswa: Jika tenaga habis (0), kamu wajib istirahat sejenak sebelum bisa nugas lagi.*"
        ),
        'TOUR-STEP-05': (
            "🎯 **Semangat Belajar (Joy: Skala 0–10)**\n"
            "• Mengukur kesenangan batin dan motivasi perkuliahanmu.\n"
            "• Semangat tinggi memicu daya serap ilmu yang jauh lebih tajam dan cepat.\n"
            "💡 *Tips Mahasiswa: Jangan biarkan semangatmu drop ke angka 0 selama 4 babak agar tidak kehilangan arah (Apatis).*"
        ),
        'TOUR-STEP-06': (
            "🎯 **Tingkat Stres (Skala 0–10)**\n"
            "• Tekanan psikologis akibat tumpukan tugas dan deadline yang mendekat.\n"
            "• Stres sedang (4–6) memacu adrenalin pengerjaan tugas, namun stres tinggi (>8) bikin pikiran buntu.\n"
            "💡 *Tips Mahasiswa: Jika stres menyentuh angka 10 selama 3 babak berturut-turut, kamu akan tumbang (Burnout)!*"
        ),
        'TOUR-STEP-07': (
            "🎯 **Beban Pikiran Meja (Batas Aman: Maksimal 6)**\n"
            "• Akumulasi beban dari seluruh tugas yang sedang kamu pajang di meja belajar.\n"
            "• Tugas Kecil bernilai +1 beban, Sedang +2, Besar +3, dan Skripsi +4.\n"
            "💡 *Tips Mahasiswa: Simpan tugas yang belum mendesak di dalam Laci Tugas agar meja belajarmu tidak melebihi 6 beban.*"
        ),
        'TOUR-STEP-08': (
            "🎯 **Kalender 16 Hari Perkuliahan & 4 Babak**\n"
            "• Menunjukkan hari perkuliahan saat ini dari total 16 hari dalam satu semester.\n"
            "• Setiap hari terbagi ke dalam 4 waktu belajar: Pagi, Siang, Sore, dan Malam.\n"
            "💡 *Tips Mahasiswa: Manfaatkan waktu pagi untuk tugas berat dan waktu malam untuk evaluasi atau istirahat.*"
        ),
        'TOUR-STEP-09': (
            "🎯 **Kuliah Tatap Muka: Masuk Kelas vs Bolos**\n"
            "• Jadwal resmi pertemuan kelas dengan dosen pengampu mata kuliah.\n"
            "• Masuk kelas menambah pemahaman materi, sedangkan bolos menghemat tenaga namun berisiko DO.\n"
            "💡 *Tips Mahasiswa: Toleransi bolos maksimal hanya 1 kali; bolos ke-2 kali langsung berakibat Drop Out (DO)!*"
        ),
        'TOUR-STEP-10': (
            "🎯 **Meja Belajar (Maksimal 3 Slot Tugas Aktif)**\n"
            "• Tempatmu menaruh tugas-tugas yang sedang kamu prioritaskan untuk dikerjakan.\n"
            "• Tugas yang aktif ditandai dengan garis tepi emas menyala dan label TARGET AKTIF.\n"
            "💡 *Tips Mahasiswa: Klik salah satu kartu tugas di mejamu untuk menentukan target pengerjaan kartu belajarmu.*"
        ),
        'TOUR-STEP-11': (
            "🎯 **Tombol Laci Tugas [Tab] & Slot Meja Kosong**\n"
            "• Klik slot bertanda [+] atau tekan tombol [Tab] untuk membuka Laci Tugas.\n"
            "• Di laci, kamu bisa melihat seluruh mata kuliah, tugas baru, dan proyeksi nilaimu.\n"
            "💡 *Tips Mahasiswa: Rutin periksa laci tugas agar tidak ada tugas baru dosen yang terlewatkan.*"
        ),
        'TOUR-STEP-12': (
            "🎯 **Tabungan Pemahaman & Target Nilai IPK**\n"
            "• Menampilkan poin penguasaan materi (0–120 poin) untuk setiap mata kuliahmu.\n"
            "• Makin tinggi pemahamanmu, makin tinggi prediksi nilai hurufmu (A, B, C, D, E).\n"
            "💡 *Tips Mahasiswa: Nilai pemahaman di atas 80 poin menjadi tiket utamamu meraih nilai A di mata kuliah tersebut!*"
        ),
        'TOUR-STEP-13': (
            "🎯 **Tombol Sematkan Tugas [+ PIN KE MEJA]**\n"
            "• Memindahkan tugas dari dalam laci ke atas meja belajar agar siap dikerjakan.\n"
            "• Jika 3 slot mejamu sudah penuh, kamu akan diminta menukar dengan tugas lama.\n"
            "💡 *Tips Mahasiswa: Fokus selesaikan 1-2 tugas dulu sebelum mengambil tugas baru ke meja.*"
        ),
        'TOUR-STEP-14': (
            "🎯 **Bar Kemajuan Progres Tugas (0% s.d. 100%)**\n"
            "• Garis persentase yang menunjukkan seberapa jauh tugasmu sudah rampung.\n"
            "• Begitu bar penuh mencapai 100%, tugas berubah warna menjadi hijau dan siap dikumpulkan.\n"
            "💡 *Tips Mahasiswa: Nikmati kepuasan psikologis saat melihat bar kemajuan tugasmu terisi penuh!*"
        ),
        'TOUR-STEP-15': (
            "🎯 **Aturan 85% (Kumpul Nekat Saat Terdesak)**\n"
            "• Jika progres tugas regulermu sudah mencapai minimal 85% dan energimu habis, kamu bisa langsung kumpul!\n"
            "• Menyelamatkanmu dari deadline tanpa harus memaksakan naskah 100% sempurna.\n"
            "💡 *Tips Mahasiswa: Fitur penyelamat ini hanya berlaku untuk tugas kuliah biasa, tidak berlaku untuk Skripsi/TA.*"
        ),
        'TOUR-STEP-16': (
            "🎯 **Tangan Kartu Ide Belajar (Pilihan Aksi)**\n"
            "• Menampilkan 3 kartu metode produktif yang siap kamu pilih pada waktu belajar saat ini.\n"
            "• Kartu bisa berupa teknik fokus, riset materi, maupun strategi pengerjaan tugas.\n"
            "💡 *Tips Mahasiswa: Kartu yang tenaganya tidak mencukupi akan meredup otomatis agar kamu tidak salah klik.*"
        ),
        'TOUR-STEP-17': (
            "🎯 **Lembar Rincian Kartu (Inspektur Ide Belajar)**\n"
            "• Panel detail di sisi meja yang menjabarkan biaya tenaga, dampak, dan cerita di balik kartu.\n"
            "• Menampilkan kutipan khas mahasiswa dan manfaat praktis dari kartu yang sedang kamu sorot.\n"
            "💡 *Tips Mahasiswa: Baca rincian efeknya terlebih dahulu sebelum memutuskan mengeksekusi kartu.*"
        ),
        'TOUR-STEP-18': (
            "🎯 **Tombol Cari Ide Lain [R] (Reroll)**\n"
            "• Mengocok ulang 3 kartu di tanganmu dengan pilihan kartu baru dari daftar rencana belajarmu.\n"
            "• Memiliki kuota 2 kali yang diisi ulang otomatis setiap awal waktu Pagi.\n"
            "💡 *Tips Mahasiswa: Gunakan saat kartu yang muncul di tangan tidak ada yang cocok dengan energimu.*"
        ),
        'TOUR-STEP-19': (
            "🎯 **Tombol Istirahat Sejenak (Quick Rest)**\n"
            "• Mengambil jeda santai untuk memulihkan +3 Tenaga Fisik dan membuang -2 Beban Stres.\n"
            "• Solusi terbaik saat energimu tiris atau pikiranmu mulai jenuh menatap tugas.\n"
            "💡 *Tips Mahasiswa: Rehat sejenak bukanlah membuang waktu, melainkan investasi tenaga untuk sesi berikutnya.*"
        ),
        'TOUR-STEP-20': (
            "🎯 **Tombol Jalankan Rencana Belajar [Spasi]**\n"
            "• Menerapkan kartu ide belajar terpilih ke tugas target aktif di mejamu.\n"
            "• Menuntaskan sesi belajar saat ini dan menggerakkan jarum waktu ke babak berikutnya.\n"
            "💡 *Tips Mahasiswa: Kamu juga bisa menekan tombol [Spasi] pada keyboard untuk eksekusi cepat.*"
        ),
        'TOUR-STEP-21': (
            "🎯 **Pemilihan Kartu Baru di Akhir Babak (Draft)**\n"
            "• Di setiap pergantian babak (tiap 4 hari), kamu berhak memilih 1 dari 3 kartu ide belajar baru.\n"
            "• Menambah variasi metode produktif di rencana belajarmu untuk menghadapi tugas yang makin berat.\n"
            "💡 *Tips Mahasiswa: Pilih kartu yang menutupi kelemahan energimu atau mempercepat mata kuliah tersulit.*"
        ),
        'TOUR-STEP-22': (
            "🎯 **Merapikan Catatan Belajar (Sobek Kartu / Thinning)**\n"
            "• Di tiap akhir babak, kamu bisa membuang 1 kartu lama yang sudah jarang terpakai.\n"
            "• Membuat kartu-kartu terbaikmu lebih sering muncul di tangan belajarmu.\n"
            "💡 *Tips Mahasiswa: Buang kebiasaan belajar yang memakan banyak tenaga namun hasilnya sedikit.*"
        ),
        'TOUR-STEP-23': (
            "🎯 **Dilema Acak Kehidupan Kampus (Event)**\n"
            "• Peristiwa tak terduga yang menguji komitmen dan caramu membagi prioritas hidup.\n"
            "• Mulai dari ajakan ngopi, tawaran panitia, hingga laptop mendadak hang.\n"
            "💡 *Tips Mahasiswa: Tidak ada pilihan yang 100% salah; pilihlah yang paling sesuai dengan kondisi mentalmu saat itu.*"
        ),
        'TOUR-STEP-24': (
            "🎯 **Catatan Rapor Kelulusan & Nilai KHS (Ending)**\n"
            "• Rangkuman hasil akhir 16 hari perkuliahanmu: IPK akhir, status kelulusan, dan gelar sarjana.\n"
            "• Terdapat 10 akhir cerita yang berbeda tergantung performa akademik dan kesehatan mentalmu.\n"
            "💡 *Tips Mahasiswa: Targetkan kelulusan Cumlaude dengan menjaga IPK >= 3.75 dan skripsi tuntas!*"
        ),
        'TOUR-STEP-25': (
            "🎯 **Refleksi Gaya Kerja & Manajemen Waktu (MAPS-15)**\n"
            "• Analisis psikologis berbasis 15 indikator manajemen waktu untuk mengenali gaya kerjamu.\n"
            "• Mengetahui apakah kamu tipe Perencana Strategis, Peragu Perfeksionis, atau Deadliner Sejati.\n"
            "💡 *Tips Mahasiswa: Gunakan wawasan ini untuk memperbaiki kebiasaan belajarmu di dunia nyata!*"
        ),

        # 10 Practice Sandbox Steps
        'PRACTICE-STEP-1': (
            "🎯 **Aksi: Buka Laci Tugas [Tab] lalu klik [+ PIN KE MEJA] pada tugas TSK-0103.**\n"
            "• Meja belajarmu memiliki 3 slot untuk menaruh tugas yang siap kamu kerjakan.\n"
            "• Memindahkan tugas dari laci menaruhnya langsung di hadapanmu.\n"
            "💡 *Tips Mahasiswa: Meja maksimal menampung 3 tugas agar fokusmu tidak terpecah.*"
        ),
        'PRACTICE-STEP-2': (
            "🎯 **Aksi: Klik kartu tugas 'Review Jurnal' (TSK-0101) di meja belajarmu.**\n"
            "• Menjadikan tugas ini sebagai sasaran aktif pengerjaan kartu belajarmu.\n"
            "• Ditandai dengan strip dan border emas menyala serta label TARGET AKTIF.\n"
            "💡 *Tips Mahasiswa: Selalu pastikan target tugas sudah terpilih sebelum mengeksekusi kartu.*"
        ),
        'PRACTICE-STEP-3': (
            "🎯 **Aksi: Klik tombol 'Cari Ide Lain [R]' di dekat kartu belajarmu.**\n"
            "• Mengocok ulang 3 kartu di tanganmu untuk mencari kartu metode yang lebih pas.\n"
            "• Kuota cari ide baru diisi ulang 2 kali setiap awal waktu Pagi.\n"
            "💡 *Tips Mahasiswa: Gunakan saat kartu di tangan tidak ada yang sesuai dengan energimu.*"
        ),
        'PRACTICE-STEP-4': (
            "🎯 **Aksi: Klik tombol 'Istirahat Sejenak' di samping tombol jalankan rencana.**\n"
            "• Beristirahat memulihkan +3 Tenaga Fisik dan membuang -2 Beban Stres seketika.\n"
            "• Sangat berguna jika energimu tiris atau pikiranmu mulai jenuh.\n"
            "💡 *Tips Mahasiswa: Istirahat yang cukup mencegahmu tumbang (burnout) di tengah jalan.*"
        ),
        'PRACTICE-STEP-5': (
            "🎯 **Aksi: Tekan tombol besar 'MULAI REHAT MAHASISWA' di tengah meja.**\n"
            "• Mengambil jeda santai untuk mengakhiri babak belajar saat ini dan mengisi tenaga.\n"
            "• Kamu akan melihat catatan rehat santai apa yang dinikmati karaktermu.\n"
            "💡 *Tips Mahasiswa: Kuliah itu maraton, rehat sejenak itu sangat produktif!*"
        ),
        'PRACTICE-STEP-6': (
            "🎯 **Aksi: Klik pop-up hasil rehat santai atau tekan tombol [ESC] untuk menutup.**\n"
            "• Menutup rangkuman hasil rehat dan kembali siap fokus ke meja belajar.\n"
            "• Tenaga fisikmu kini sudah terisi kembali untuk sesi nugas berikutnya.\n"
            "💡 *Tips Mahasiswa: Perhatikan angka tenaga fisikmu sebelum mulai memilih kartu nugas.*"
        ),
        'PRACTICE-STEP-7': (
            "🎯 **Aksi: Pilih kartu ide 'Teknik Pomodoro' (TEK_01) di tangan belajarmu.**\n"
            "• Teknik Pomodoro memadukan 25 menit fokus penuh dengan 5 menit rehat ringan.\n"
            "• Kartu ini menyumbang kemajuan pesat pada tugas Review Jurnal di mejamu.\n"
            "💡 *Tips Mahasiswa: Pemahaman materi yang tinggi membuat progres tugas melonjak cepat.*"
        ),
        'PRACTICE-STEP-8': (
            "🎯 **Aksi: Tekan tombol 'JALANKAN RENCANA BELAJAR' di tengah meja.**\n"
            "• Menerapkan Teknik Pomodoro ke tugas target Review Jurnal di meja.\n"
            "• Progres tugasmu akan melonjak menjadi 100% tuntas siap kumpul!\n"
            "💡 *Tips Mahasiswa: Rasakan kepuasan saat melihat bar tugas penuh menjadi 100%.*"
        ),
        'PRACTICE-STEP-9': (
            "🎯 **Aksi: Klik tombol 'KUMPULKAN TUGAS' pada tugas yang sudah 100% tuntas.**\n"
            "• Mengumpulkan tugas akan mengunci nilai akademikmu dan mengosongkan slot di meja.\n"
            "• Kamu bisa mengambil tugas baru dari laci untuk terus mengumpulkan nilai.\n"
            "💡 *Tips Mahasiswa: Tugas yang sudah dikumpulkan akan langsung tercatat di rapor KHS.*"
        ),
        'PRACTICE-STEP-10': (
            "🎯 **Selamat! Seluruh Alur Dasar Perkuliahan Sudah Kamu Kuasai!**\n"
            "• Kamu sudah bisa menata tugas di meja, mengatur tenaga fisik, rehat santai, dan mengeksekusi kartu ide belajar.\n"
            "• Sekarang giliranmu mengatur strategi semesteran agar lulus dengan IPK membanggakan!\n"
            "💡 *Tips Mahasiswa: Buka Laci Tugas kapan saja dengan tombol [Tab] untuk memantau nilaimu.*"
        ),

        # Win Keys & Completion
        'TUT-WIN-HEADER': "Empat Kunci Sukses Perkuliahan di Jadwal-In!",
        'TUT-WIN-BOX-1': "Kunci 1: Jaga Tenaga Fisik & Hindari Stres Zona Merah (>=8) agar tidak Tumbang Burnout.",
        'TUT-WIN-BOX-2': "Kunci 2: Naikkan Tabungan Pemahaman Materi (>80 Poin) agar Tugas Cepat Beres dan Dapat Nilai A.",
        'TUT-WIN-BOX-3': "Kunci 3: Batasi Maksimal 6 Beban Tugas di Meja agar Pikiranmu Tetap Jernih dan Tenang.",
        'TUT-WIN-BOX-4': "Kunci 4: Jangan Pernah Bolos Lebih dari 1 Kali karena Bolos ke-2 Berakibat Drop Out (DO).",
        'TUT-WIN-BTN-MENU': "Kembali ke Menu Utama",
        'TUT-WIN-BTN-PLAY': "Gas Mulai Kuliah Sekarang!"
    }

def run_patch():
    wb = openpyxl.load_workbook(XLSX_PATH)
    tut_data = get_tutorial_data()
    ws_tut = wb['12_TUTORIAL_LENGKAP']
    count = 0

    for row in list(ws_tut.iter_rows(values_only=False))[3:]:
        if len(row) < 9 or not row[2].value:
            continue
        elem_id = str(row[2].value).strip()
        if elem_id in tut_data:
            row[6].value = tut_data[elem_id]
            row[7].value = 'Review (Siap Diperiksa)'
            row[8].value = "Format 3 Bagian: Bold Aksi, Bullet Langkah, Italic Tips Mahasiswa"
            count += 1

    wb.save(XLSX_PATH)
    print(f"Sukses! Sebanyak {count} entri tutorial di 12_TUTORIAL_LENGKAP berhasil diformat ke gaya 3 bagian.")

if __name__ == '__main__':
    run_patch()
