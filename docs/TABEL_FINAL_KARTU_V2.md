# Tabel Final Kartu Teknik Baru (TEK_39 – TEK_58)

Untuk director. Penjelasan teknis ada di `SPEC_KARTU_TEKNIK_V2.md` dan `SPEC_KARTU_V2_TANGAN.md`.
Semua angka masih draf balancing: diuji simulasi sebelum dikunci di Google Sheets.

**Cara baca stat:** angka positif pada Energi/Joy = pulih, positif pada Stres = bertambah. `Pem` = Pemahaman, `Prog` = Progres tugas. Semua angka sebelum pengali dari kondisi aktif.

**Penanda risiko:** 🟢 Aman (tanpa acak) · 🟡 Seimbang (ada syarat atau acak ringan) · 🔴 Taruhan (untung besar, rugi nyata) · 🟣 Paripurna (sangat kuat, syarat berat).

## Aturan yang berlaku untuk semua kartu

1. Efek yang menyentuh tangan kartu (tambah tangan, kartu terjamin, Cari Ide Lain gratis) **baru berlaku di babak berikutnya**, karena memainkan kartu sudah menghabiskan babak ini.
2. **Jaring Pengaman:** dua kartu 🔴 gagal berturut-turut, acakan ketiga dijamin berhasil.
3. Gagal di kartu 🔴 tidak pernah nol: selalu ada hasil kecil.
4. Stres ≥ 8 menurunkan peluang semua kartu 🔴.
5. Efek tangan tidak berlaku saat Studio Charrette (Nindya), dan ditunda saat Sidang (Rendra) atau Code Blue (Mahika).

## Tabel

| ID | Nama kartu | Kategori | Waktu | Kelangkaan | Risiko | Pem | Prog | Energi | Joy | Stres | Efek khusus |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TEK_39 | Sleep Consolidation | Kesehatan & Pemulihan | Malam | Sangat Rendah | 🟣 | 0 | 0 | +3 | +1 | −3 | Tidur setelah belajar bikin ingatan menempel. **Pikiran Jernih:** selama 1 Siklus penuh (4 babak di hari berikutnya), total Beban Mental di mejamu dikunci menjadi 1. **Pagi besok** kamu dapat Pemahaman 6, ditambah 4 untuk tiap sesi belajar hari ini (maks 18), di matkul yang paling sering kamu pelajari hari itu. Kalau Stres ≥ 8 saat tidur, hasilnya separuh. Menghapus kondisi Sleep Debt. Hanya dapat digunakan 1 kali per Bab (kembali di awal Bab berikutnya setiap 4 hari). |
| TEK_40 | Power Nap (NSDR) | Kesehatan & Pemulihan | Siang | Sedang | 🟡 | +2 | 0 | +4 | 0 | −2 | Aksi belajar berikutnya Pemahaman ×1,2. Kalau Energi ≥ 8, Energi cuma +1 karena belum ngantuk. Peluang 25% bangun pusing: aksi berikutnya Progres ×0,7. |
| TEK_41 | Exercise Snack | Kesehatan & Pemulihan | Bebas | Tinggi | 🟢 | +1 | 0 | −1 | +2 | −3 | Babak berikutnya tanganmu **+1 kartu** (maks 5) dan aksi pertama di babak itu Progres ×1,1. Tidak berlaku untuk Bhumi. |
| TEK_42 | Nature Break | Kesehatan & Pemulihan | Bebas | Tinggi | 🟢 | 0 | 0 | +1 | +3 | −3 | Babak berikutnya kamu dapat **1 Cari Ide Lain gratis** (kuota tidak berkurang). Kalau aksi sebelumnya Belajar: Stres jadi −5 dan Joy jadi +4. |
| TEK_43 | Peer Teaching | Belajar Bersama & Bantuan | Bebas | Rendah | 🔴 | 12 | 5 | −5 | +2 | +2 | Kalau aksi sebelumnya Belajar **matkul yang sama**: Pemahaman ×1,5 (jadi 18). Kalau belum siap: Pemahaman ×0,5 dan Stres +2 tambahan, tapi kamu dapat "Tahu Celah" (Pemahaman aksi belajar berikutnya +25%). |
| TEK_44 | Study Group | Belajar Bersama & Bantuan | Bebas | Rendah | 🔴 | 7 | 12 | −4 | +3 | −1 | Kalau lancar: tugas pilihanmu **dan** 1 tugas matkul lain sama-sama maju (+6 Progres untuk tugas kedua, +4 Pemahaman matkul kedua). Peluang ngobrol doang 20% (tugas Kecil/Sedang) atau 35% (Besar/Tugas Akhir): Progres 0, Pemahaman 4, Joy +3 tambahan. |
| TEK_45 | Office Hours | Belajar Bersama & Bantuan | Siang | Sedang | 🟡 | 5 | 6 | −3 | +1 | −2 | Babak berikutnya tanganmu **dijamin berisi 1 kartu** dari kategori Metode Belajar Kognitif atau Metakognisi & Refleksi. Peluang 15% dosen lagi rapat: jaminan hilang dan Energi cuma −1. Konsultasi ini juga membuka bonus Deliberate Practice. |
| TEK_46 | Error Log | Metakognisi & Refleksi | Bebas | Sedang | 🟡 | 4 | 3 | −3 | −1 | 0 | Fokus satu kesalahan. Babak berikutnya tanganmu **cuma 1 kartu belajar**, tapi Pemahaman kartu itu **×1,5**. Kalau Pemahaman matkul masih rendah, kartu ini langsung menambah Pemahaman +1 tiap 10% kekurangan (maks +8). Cari Ide Lain tetap boleh dan bonus tetap menempel di babak itu. Rendra dapat 2 kartu, bukan 1. |
| TEK_47 | Practice Test | Metakognisi & Refleksi | Bebas | Rendah | 🔴 | sesuai tingkat | sesuai tingkat | −5 | −2 | +2 | Pilih tingkat soal. **Mudah** (hampir pasti lulus): lulus Pemahaman 8 dan Progres 4, gagal Pemahaman 3. **Sedang** (cukup mungkin): lulus 14 dan 6, gagal 6. **Sulit** (untung-untungan): lulus 22 dan 8 plus Joy +1, gagal 8 plus Stres +2. Peluang lulus naik seiring Pemahaman matkul, turun kalau Stres ≥ 8. |
| TEK_48 | Judgment of Learning | Metakognisi & Refleksi | Bebas | Rendah | 🟡 | 10 / 4 | 6 / 0 | −3 | +2 / 0 | +1 | Tebak dulu seberapa paham kamu: **Sudah Yakin**, **Masih Ragu**, atau **Belum Paham** (angka asli disembunyikan sampai kamu menebak). Tebakan pas: Pemahaman 10, Progres 6, Joy +2, dan babak berikutnya dapat 1 Cari Ide Lain gratis. Meleset: Pemahaman 4, tanpa Progres dan Joy, angka asli dibuka. Sok yakin (pilih Yakin padahal di bawah 60%): Stres +2 tambahan. Batas: Yakin ≥ 60%, Ragu 30–59%, Belum < 30%. |
| TEK_49 | If-Then Plan | Strategi Eksekusi & Fokus | Pagi | Rendah | 🟡 | 0 | 4 | −2 | 0 | −1 | Pilih 1 janji: **kalau kuliah selesai, langsung nugas**; **kalau malam tiba, buka Laci Tugas**; atau **kalau mager, kerjakan 10 menit dulu**. Begitu janji terjadi dalam 2 Cycle, Progres tugas +12 gratis dan Stres −1. Kalau janji tidak terpenuhi, Joy −2. |
| TEK_50 | Environment Design | Strategi Eksekusi & Fokus | Bebas | Rendah | 🟢 | 0 | 0 | −2 | +1 | −1 | Selama 3 babak ke depan: tiap kartu belajar Progres +3, dan kenaikan Stres dari kartu dikurangi 1. |
| TEK_51 | Cornell Notes | Metode Belajar Kognitif | Bebas | Sedang | 🟢 | 7 | 8 | −4 | −1 | +1 | Babak berikutnya tanganmu **dijamin berisi 1 kartu belajar** (Pemahaman > 0) dari tumpukan buangan. Kalau kartu ini dimainkan Sore atau Malam untuk matkul yang sudah kamu pelajari hari itu: Pemahaman +4. |
| TEK_52 | Freewriting Sprint | Strategi Eksekusi & Fokus | Bebas | Tinggi | 🟢 | 0 | 14 | −4 | +1 | −2 | Kalau Progres tugas itu masih 0%, Progres ×1,5 (jadi 21). |
| TEK_53 | Self-Compassion Break | Regulasi Diri & Psikologi | Bebas | Rendah | 🟢 | 0 | 0 | +1 | +2 | −5 | Hapus 1 Beban Pikiran: Task Freeze, Stres Tinggi, atau Sleep Debt. Burnout Kronis dan Panik Presensi tidak bisa dihapus lewat kartu ini. Sekali per Bab. |
| TEK_54 | Spaced Echo | Metode Belajar Kognitif | Bebas | Rendah | 🟡 | 9 (+3 tiap kembali) | 3 | −3 | −1 | +1 | Babak berikutnya tanganmu **dijamin berisi 1 kartu** dari tumpukan buangan. Kartu ini lalu menghilang dan **kembali lebih kuat** di awal Pagi Cycle berikutnya (Pemahaman +3 tiap kembali). Setelah kembali 3 kali, kartu hangus permanen dan memberi Mastery +5 pada matkul terakhir. |
| TEK_55 | Desirable Difficulty | Metode Belajar Kognitif | Bebas | Rendah | 🔴 | sesuai zona | 2 | −6 | −3 | +3 | Pilih matkul yang mau ditantang. **Pemahaman 20–70% (zona pas): Pemahaman 18.** Di atas 70% (terlalu mudah): Pemahaman 4. Di bawah 20% (terlalu sulit): peluang 40% kewalahan (Pemahaman 5, Stres +2 tambahan), sisanya Pemahaman 10. |
| TEK_56 | Incubation Walk | Kesehatan & Pemulihan | Sore | Rendah | 🔴 | 2 / 6 | 4 / 25 | −2 | +2 | −2 | Hanya untuk tugas Sedang, Besar, atau Tugas Akhir. Peluang ide cemerlang 30%, naik +30% kalau aksi sebelumnya Istirahat dan +15% kalau Joy ≥ 7 (maks 75%). Berhasil: Pemahaman 6 dan Progres 25. Gagal: Pemahaman 2 dan Progres 4. |
| TEK_57 | Elaborative Interrogation | Metode Belajar Kognitif | Bebas | Sedang | 🟡 | 7–14 | 0 | −4 | −2 | +2 | Pilih 1 pertanyaan "mengapa": **Mengapa ini benar?** (Pemahaman 10, aman); **Apa bedanya dengan materi lain?** (Pemahaman 7, +4 kalau hari ini kamu belajar matkul lain); **Kapan ini tidak berlaku?** (Pemahaman 14, Stres +3 tambahan). |
| TEK_58 | Deliberate Practice | Metode Belajar Kognitif | Bebas | Sangat Rendah | 🟣 | 22 | 10 | −8 | −4 | +4 | **Syarat: Pemahaman matkul yang dituju minimal 60%.** Sekali pakai per semester, setelah itu hangus. Kalau dalam 1 Cycle terakhir kamu memakai Office Hours: Pemahaman dan Progres ×1,5, dan kamu dapat kondisi **Jam Terbang** (Pemahaman +10% dari semua aksi sampai akhir semester). |

## Ringkasan komposisi

| Risiko | Jumlah | Kartu |
|---|---|---|
| 🟢 Aman | 6 | 41, 42, 50, 51, 52, 53 |
| 🟡 Seimbang | 7 | 40, 45, 46, 48, 49, 54, 57 |
| 🔴 Taruhan | 5 | 43, 44, 47, 55, 56 |
| 🟣 Paripurna | 2 | 39, 58 |

Total 20 kartu.

## Hal yang masih menunggu keputusan director

1. **Rendra pada Error Log:** saya set 2 kartu, bukan 1, supaya tidak terpaksa memainkan Devil yang menyamar. Setuju?
2. Nama 3 kategori baru (Kesehatan & Pemulihan, Belajar Bersama & Bantuan, Metakognisi & Refleksi): oke atau mau diganti?
