# PRD: Mode Tutorial Interaktif Jadwal-In!

**Dokumen**: Product Requirements Document (PRD)  
**Fitur**: Mode Tutorial Interaktif & UI Walkthrough berbasis Driver.js + Demo 1 Cycle  
**Status**: Ready for Implementation  
**Versi**: 1.0.0  
**Tanggal**: 16 Oktober 2026  

---

## 1. Latar Belakang & Tujuan Produk

Jadwal-In! adalah roguelike deckbuilder bertema kehidupan mahasiswa dengan sistem mekanik yang kaya: 4 bar vitalitas (Energi, Joy, Stres, Beban Mental), siklus 16 hari yang terbagi dalam 4 babak harian (Pagi, Siang, Sore, Malam), pengerjaan tugas akademik, shared course understanding pool, serta dynamic card play.

Sebelumnya, panduan bermain hanya disajikan melalui modal teks statis (`TutorialModal.tsx`). Meskipun informatif, pemain baru sering mengalami *cognitive overload* saat pertama kali masuk ke `GameplayScreen` karena banyaknya elemen HUD yang aktif secara simultan.

### Tujuan Utama:
1. **Zero-Friction Onboarding**: Pemain baru memahami fungsi setiap elemen UI di meja belajar mahasiswa tanpa perlu membaca manual panjang.
2. **Contextual Spotlighting**: Menggunakan Driver.js dengan kustomisasi visual *Crystal Glass Anime* untuk menyorot elemen UI satu per satu secara elegan dan terarah.
3. **Hands-On Muscle Memory**: Menyajikan demo interaktif 1 Cycle penuh (Pagi → Malam) dengan *guided steps* yang terarah (deterministic sandbox) sehingga pemain langsung merasakan sensasi memainkan kartu teknik dan memajukan waktu sebelum memulai run sungguhan.
4. **Data Isolation Safety**: Sesi tutorial berjalan di memori terisolasi (`isTutorial: true`) tanpa menimpa atau merusak save data run pemain yang sedang aktif.

---

## 2. User Persona & Target Pemain

- **Pemain Baru Roguelike**: Belum terbiasa dengan konsep hand management, draw/discard pile, dan reroll. Membutuhkan penjelasan fungsi dasar tombol dan kartu.
- **Pemain Bertema Mahasiswa**: Ingin memahami metafora game (mis. kaitan antara jumlah tugas aktif dengan Beban Mental, dan mengapa stres tinggi memicu *chronic burnout*).
- **Returning Player / Quick Refresher**: Sudah pernah bermain namun butuh pengingat cepat mengenai shortcut atau tata letak HUD terkini.

---

## 3. Fitur & Pengalaman Pengguna (User Journey)

### 3.1. Main Menu Entry Point & Modal Pilihan Panduan (Dual Card Choice)
- Di Main Menu (`MainMenuScreen.tsx`), tombol **[03] "CARA BERMAIN"** tetap menggunakan gambar awal `btn_tutorial.webp` untuk menjaga konsistensi visual halaman utama.
- Saat pemain mengeklik tombol ini, sistem memutar SFX click dan membuka modal **"PILIH MODE PANDUAN"** berpenampilan Crystal Glass yang menyajikan dua kartu pilihan berilustrasi (side-by-side anime cards):
  1. **Kartu [A]: TUTORIAL INTERAKTIF (Demo Langsung)**:
     - **Ilustrasi**: Menggunakan gambar tombol baru hasil konversi & kompresi `D:\Download\aset jadwalin\button\btn_tutorial.png` $\rightarrow$ `/assets/menu/btn_tutorial_interactive.webp`.
     - **Konteks**: Tur visual elemen UI meja belajar dengan Driver.js + praktik terbimbing 1 Cycle (Pagi s.d. Malam).
  2. **Kartu [B]: QUICK GUIDE (Panduan Teks & Pedoman Mahasiswa)**:
     - **Ilustrasi**: Menggunakan gambar `D:\Download\aset jadwalin\button\btn_continue.webp` $\rightarrow$ `/assets/menu/btn_quick_guide.webp`.
     - **Konteks**: Pedoman akademik ringkas dan manual referensi teks terperinci (`TutorialModal.tsx`).


### 3.2. Tahap 1: Tur UI Driver.js (Pengenalan HUD Meja Belajar)
Saat masuk ke mode tutorial, layar meja belajar (`GameplayScreen`) dimuat dengan status awal terprediksi (Raden, Hari 1 Pagi). Driver.js menyorot elemen-elemen kunci berikut secara berurutan:

| No | Target Elemen | Judul Sorotan | Penjelasan & Fungsi |
|---|---|---|---|
| 1 | TopBar Vitals (`.tutorial-vitals`) | Status Vital Mahasiswa | Menampilkan Energi (stamina untuk bertindak), Joy (kebahagiaan & motivasi), Stres (tekanan mental), dan Beban Mental (akumulasi beban dari tugas aktif). Stres 10 = Burnout (Kalah), Joy 0 = Apatis (Kalah). |
| 2 | TopBar Waktu (`.tutorial-cycle-phase`) | Kalender & Jam Kampus | Semester berlangsung selama 16 Hari (Cycle). Setiap hari terbagi menjadi 4 Babak: Pagi, Siang, Sore, dan Malam. |
| 3 | Slot Perkuliahan (`.tutorial-lecture`) | Jadwal Kuliah & Absensi | Babak tertentu memiliki kuliah wajib. Menghadiri kuliah menambah pemahaman matkul; membolos meningkatkan risiko Drop Out. |
| 4 | Panel Tugas Aktif (`.tutorial-active-tasks`) | Daftar Tugas & Skala Prioritas | Tugas kuliah yang harus diselesaikan sebelum tenggat waktu. Selesaikan progres hingga 100% untuk mengumpulkan tugas dan meraih nilai. |
| 5 | Tangan Kartu (`.tutorial-hand-cards`) | Tangan Kartu Teknik Belajar | 3 kartu teknik ditarik setiap babak. Kartu memerlukan Energi dan memberikan progres tugas, relaksasi stres, atau peningkatan joy. |
| 6 | Panel Inspektur Kartu (`.tutorial-card-inspector`) | Detail Efek Teknik | Menampilkan rincian biaya energi, syarat waktu (Pagi/Siang/Sore/Malam/Bebas), dan efek spesifik kartu yang sedang dipilih. |
| 7 | Tombol Aksi Cepat (`.tutorial-quick-actions`) | Istirahat & Reroll Tangan | Opsi istirahat cepat untuk memulihkan energi tanpa kartu, serta kuota reroll (2x per hari) jika tangan kartu kurang menguntungkan. |
| 8 | Edge Dock & Tab (`.tutorial-edge-dock`) | Dock Menu & Sidebar Akademik | Tombol pause, deck tracker (melihat sisa kartu di draw/discard pile), log riwayat aksi, dan shortcut [Tab] untuk membuka lembar transkrip akademik. |

### 3.3. Tahap 2: Demo Interaktif 1 Cycle (Guided Play Pagi s.d. Malam)
Setelah tur visual selesai, Driver.js melanjutkan ke mode simulasi praktik terpandu:

1. **Babak Pagi (Fokus Belajar Pertama)**:
   - Driver.js menyorot kartu *Teknik Pomodoro* (`TEK_01`).
   - Panduan: "Klik kartu Teknik Pomodoro untuk memilihnya."
   - Driver.js mengarahkan klik ke tugas `TSK-0101` (Rangkuman Jurnal).
   - Panduan: "Pilih Rangkuman Jurnal sebagai target tugas, lalu klik tombol 'Kerjakan!'."
   - Hasil: Progres tugas bertambah +3, energi berkurang -1. Waktu otomatis berpindah ke **Siang**.

2. **Babak Siang (Menghadapi Perkuliahan / Manajemen Energi)**:
   - Driver.js menjelaskan situasi siang hari: energi mulai berkurang.
   - Panduan: "Di babak siang, kamu bisa memilih kartu santai atau melakukan aksi Istirahat Cepat jika energi menipis."
   - Pemain mempraktikkan aksi istirahat atau memainkan kartu kedua. Waktu berpindah ke **Sore**.

3. **Babak Sore (Penyelesaian Tugas & Combo)**:
   - Pemain memainkan kartu penuntas (misal *Metode 10 Menit* `TEK_08`).
   - Tugas mencapai 100% progres! Efek visual cap 'SELESAI' dan SFX sukses berbunyi.
   - Waktu berpindah ke **Malam**.

4. **Babak Malam (Evaluasi Harian & Istirahat Kos)**:
   - Driver.js menerangkan bahwa malam adalah saatnya rekapitulasi harian, pemulihan tidur, dan bersiap menyongsong hari berikutnya.
   - Pemain melakukan aksi penutup hari.

### 3.4. Tahap 3: Penyelesaian & Opsi Keluar
- **Modal Sukses ("Tutorial Selesai!")**:
  - Muncul banner selebrasi Crystal Glass yang memberi ucapan selamat: "Kamu telah menguasai ritme dasar kehidupan kampus di Jadwal-In!".
  - Opsi:
    - `[Mulai Semester Baru]`: Langsung membawa pemain ke layar pemilihan karakter (`CharacterSelectScreen`) untuk memulai run nyata.
    - `[Kembali ke Menu Utama]`: Mengembalikan pemain ke Main Menu dalam keadaan bersih.
- **Tombol "Lewati / Keluar Tutorial"**:
  - Selalu tersedia di sudut layar (atau saat menekan Esc) agar pemain berpengalaman dapat langsung keluar tanpa harus menyelesaikan seluruh langkah.

---

## 4. Kebutuhan Non-Fungsional & Visual

1. **Estetika Anime Game (Crystal Glass Theme)**:
   - Popover Driver.js tidak boleh bergaya website default (kotak putih flat).
   - Wajib di-*style* dengan palet tema Jadwal-In: latar kaca biru kristal (`--color-blue-deep`), garis tepi kristal SVG/border putih lembut, tipografi *Plus Jakarta Sans*, dan tombol aksi emas-oranye (`--color-accent-amber`).
2. **Audio & Haptic Feedback**:
   - Setiap pergantian langkah Driver.js memicu SFX `ui_open` atau `click`.
   - Penyelesaian tugas memicu SFX `task_success`.
3. **Respon Cepat & Tanpa State Leakage**:
   - Status tutorial tidak tersimpan di `localStorage['jadwalin-run']`.
   - Jika pemain memiliki save game sungguhan di Cycle 8, save game tersebut tetap utuh saat tutorial selesai atau ditinggalkan.
4. **Batas Kode & Standar Arsitektur**:
   - Komponen terintegrasi mengikuti batas maksimal 500 baris.
   - Tidak ada duplikasi formula — seluruh perhitungan tetap mengacu ke `src/engine/formula.ts`.

---

## 5. Kriteria Penerimaan (Acceptance Criteria)

- [ ] Tombol `btn_tutorial.webp` di Main Menu terkompresi dari `btn_tutorial.png` (resolusi 525x700, format WebP ringan ~120KB) dengan efek hover/press identik dengan tombol lainnya.
- [ ] Klik tombol [03] memunculkan dialog pilihan antara "Baca Panduan Teks" dan "Mulai Tutorial Interaktif".
- [ ] Mode tutorial memuat environment game khusus (Raden, Cycle 1, preset deck) tanpa mengganggu run yang sedang berjalan.
- [ ] Driver.js menyorot 8 area UI utama di `GameplayScreen` dengan penjelasan bahasa Indonesia khas mahasiswa.
- [ ] Alur 1 Cycle (Pagi → Siang → Sore → Malam) berjalan mulus dengan panduan interaksi langkah demi langkah.
- [ ] Tombol skip/keluar berfungsi setiap saat dan mengembalikan state game ke Main Menu dengan aman.
- [ ] Muncul modal perayaan kelulusan tutorial di akhir siklus Malam.
- [ ] `npx tsc --noEmit` lolos 100% tanpa error kompilasi.
