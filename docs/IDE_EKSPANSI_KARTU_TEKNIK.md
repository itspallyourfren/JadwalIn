# Ide & Konsep Ekspansi Kartu Teknik Jadwal-In! (/scientist)

Dokumen ini mendokumentasikan hasil riset dan ide ekspansi mekanik kartu teknik *Jadwal-In!*, yang dirancang dengan **validitas psikologi kognitif dan perilaku**, pemetaan seri tematik, serta mekanisme gameplay non-plain (*milestone unlocks*, *fallacy sacrifice*, dan *endgame scoring*).

---

## 1. Pemetaan Ulang 35 Kartu Eksisting ke dalam "5 Seri Tematik"

Alih-alih sekadar tombol filter datar di Deck Grimoire, 33 teknik ilmiah (+ 2 kartu fiktif/eksklusif) dipetakan menjadi 5 Seri:

### Seri I: Chronos (Manajemen Waktu & Ritme Biologis)
*Fokus: Ritme sirkadian, alokasi jam kerja, dan batas durasi.*
* `TEK_01` Pomodoro Technique (Interval 25/5 menit)
* `TEK_12` Time Blocking (Alokasi blok waktu kalender)
* `TEK_25` Matriks Eisenhower (Kuadran urgensi vs kepentingan)
* `TEK_28` Ivy Lee Method (Daftar 6 prioritas tugas harian)
* `TEK_33` Biological Prime Time (Sinkronisasi kurva energi tubuh)
* `TEK_34` Hukum Parkinson (Ekspansi durasi tugas terhadap waktu)

### Seri II: Momentum & Antidote (Penakluk Prokrastinasi & Regulasi Diri)
*Fokus: Mengatasi hambatan awal, inersia psikologis, dan godaan distraksi.*
* `TEK_03` Temptation Bundling (Memasangkan tugas sulit dengan reward)
* `TEK_04` The Zeigarnik Effect (Memulai langkah pertama untuk membuka loop memori)
* `TEK_06` The 85% Rule (Optimalisasi performa di bawah ambang batas stres)
* `TEK_08` The 10-Minute Rule (Komitmen 10 menit pertama penurun resistensi)
* `TEK_13` WOOP Framework (Wish, Outcome, Obstacle, Plan)
* `TEK_26` Structured Procrastination (Menggunakan tugas kedua untuk menghindari tugas utama)
* `TEK_31` 5-Second Rule (Hitung mundur 5-4-3-2-1 sebelum amigdala menolak aksi)

### Seri III: Epistemic Mastery (Metode Belajar Kognitif & Retensi)
*Fokus: Neuroplastisitas, rekonsolidasi memori, dan pendalaman konsep.*
* `TEK_15` Metode Feynman (Mengajar konsep dengan bahasa sederhana)
* `TEK_16` Active Recall & Flashcard (Uji ingatan aktif tanpa melihat catatan)
* `TEK_17` SQ3R Method (Survey, Question, Read, Recite, Review)
* `TEK_18` The Blurting Method (Menulis bebas seluruh ingatan di kertas kosong)
* `TEK_19` Interleaving Method (Mencampur variasi topik latihan)
* `TEK_20` Leitner System (Pengulangan berkala berbasis kotak pemilahan)
* `TEK_21` Mind Mapping (Radiant thinking & asosiasi visual)
* `TEK_22` Dual Coding Theory (Kombinasi stimulus verbal dan visual)

### Seri IV: Deep Execution & System (Arsitektur Kerja & Alur Proyek)
*Fokus: Memecah proyek besar, mengeliminasi friksi sistem, dan flow state.*
* `TEK_02` Task Chunking (Memecah tugas raksasa jadi unit modular)
* `TEK_05` Seinfeld Strategy (Konsistensi tanda silang rantai harian)
* `TEK_07` Ulysses Pact (Mengikat diri di masa kini agar tidak khilaf)
* `TEK_09` Eat That Frog! (Mengerjakan tugas paling sulit di awal)
* `TEK_10` Prinsip Pareto (80/20) (20% usaha vital penentu 80% hasil)
* `TEK_11` The 1-3-5 Rule (1 tugas besar, 3 sedang, 5 kecil)
* `TEK_14` Premortem Analysis (Membayangkan skenario kegagalan sebelum mulai)
* `TEK_27` Action Method (Mengubah catatan jadi aksi spesifik)
* `TEK_29` Flow State (Konsentrasi mendalam pada titik temu skill vs tantangan)
* `TEK_30` Kanban Method (Visualisasi alur Todo-Doing-Done)
* `TEK_32` Rubber Duck Debugging (Eksplanasi masalah ke objek pasif)
* `TEK_35` Habit Stacking (Menautkan kebiasaan baru ke kebiasaan lama)

### Seri V: Rogue / Fictional (Kartu Eksklusif Mahasiswa)
*Kartu non-literatur akademik murni:*
* `TEK_23` Side Hustle (Kartu Eksklusif Fabian - Freelance/Komersial)
* `TEK_24` Exhaust SKS (Kartu Pendorong SKS Ekstrem)

---

## 2. Seri VI: Logical Fallacy (Distorsi & Pengorbanan Poin Pemahaman)

Mekanik utama: **Mengorbankan atau memanipulasi Poin Pemahaman (Shared Course Pool)** demi keuntungan operasional jangka pendek (progres instan / pemulihan mental).

| No | Kartu Fallacy & Dasar Teoretis | Syarat & Biaya | Mekanik Manipulasi Pemahaman (Distorsi) | Imbalan (*Payoff*) | Analogi Realita Mahasiswa |
|:--:|---|---|---|---|---|
| 1 | **Straw Man Argument**<br>*(Douglas Walton, 1996)* | Energi `-2`, Stres `+1` | Mengorbankan `-8 Poin Pemahaman` pada matkul target tugas saat ini. | `+14 Progres` instan pada tugas matkul tersebut. | Mahasiswa menyederhanakan rumusan masalah skripsi yang rumit jadi versi dangkal agar cepat selesai diketik. |
| 2 | **Ad Hominem**<br>*(John Locke, 1690)* | Energi `-1`, Joy `+4`, Stres `-5` | Memotong `-10 Poin Pemahaman` pada matkul dengan nilai tertinggi atau dosen tersulit. | Progres `+0`, namun seketika mereduksi Stres secara masif dan menaikkan Joy. | Mahasiswa menolak belajar materi dosen killer demi kewarasan batin: *"Dosennya ga asik, mending nongkrong!"* |
| 3 | **False Dilemma**<br>*(Max Black, 1952)* | Syarat: $\ge 2$ matkul aktif.<br>Energi `-3` | Memotong `-15 Poin Pemahaman` dari 1 matkul untuk ditransfer penuh `+18` ke 1 matkul lain. | 1 matkul unggulan melonjak drastis, tapi 1 matkul lain tertinggal parah. | *"Gue ga peduli sama matkul Statistik, seluruh sisa semester gue taruh di Desain UI aja!"* |
| 4 | **Appeal to Authority**<br>*(Douglas Walton, 1997)* | Energi `-2`<br>Risiko: Delayed drop | Mendapat `+16 Pemahaman` dan `+8 Progres` saat ini. **Di babak berikutnya, pemahaman turun `-20`**. | Menyelamatkan deadline mendadak dengan pura-pura paham. | Copy-paste kutipan jurnal pakar tanpa membaca isinya: kelihatan pintar sekarang, tapi mati kutu pas sidang. |
| 5 | **Bandwagon Fallacy**<br>*(Christopher Tindale, 2007)* | Energi `-3`, Joy `+2` | Memotong `-10 Pemahaman` dari matkul **tertinggi**, ditransfer merata ke matkul **terendah**. | Menyelamatkan matkul yang nyaris gagal (D/E) agar mencapai batas minimal C. | *"Anak-anak kelas pada panik ngerjain tugas matkul B, gue ikut nongkrong ngerjain itu aja deh biar ga ketinggalan rombongan."* |

---

## 3. Seri VII: Mastery Milestones (Pengganda Skor & Evaluasi Akhir)

Mekanik utama: **Kartu Super Rare yang terkunci secara default**. Baru terbuka di draft pool jika pemain mencapai milestone kedisiplinan kognitif tertentu. Fungsinya bukan bombing gameplay, melainkan **melipatgandakan Skor Akhir / MAPS-15 Self-Regulation Metrics**.

| No | Nama Teknik Ilmiah & Penemu | Prerequisite Milestone (Syarat Buka Pool) | Mekanik Stat & Eksekusi | Dampak Skor Akhir & Evaluasi (Endgame Scaling) |
|:--:|---|---|---|---|
| 1 | **Deliberate Practice Framework**<br>*(K. Anders Ericsson, 1993)* | Pemain sudah melakukan minimal **1x Thinning Deck** (membuktikan dedikasi membuang distraksi). | **Biaya**: Energi `-5`, Stres `+3`.<br>**Efek**: Hanya bisa dipakai pada tugas skala `Besar` atau `Tugas Akhir`. Memberikan `+10 Progres`. | **Skor Metrik**: Memberikan pengali permanen **+15% pada dimensi *Focus & Persistence* (MAPS-15)** di akhir run. |
| 2 | **Metacognitive Calibration**<br>*(John Flavell, 1979)* | Pemain telah menyelesaikan **minimal 3 Tugas** tanpa pernah terkena penalti tenggat waktu (*deadline drop*). | **Biaya**: Energi `-3`, Joy `+1`.<br>**Efek**: Menghitung selisih antara *Target Pemahaman* dan *Pemahaman Aktual*. Jika selisihnya $\le 5$ poin, memulihkan `+2 Energi`. | **Skor Metrik**: Memberikan bonus **+200 Final Score** dan mengangkat skor dimensi *Self-Regulation* ke predikat tertinggi (*Strategic*). |
| 3 | **Interleaving Cognitive Synthesis**<br>*(Rohrer & Taylor, 2007)* | Memiliki minimal **3 Mata Kuliah** yang semuanya sudah memiliki Pemahaman $\ge 40$. | **Biaya**: Energi `-4`, Stres `+2`.<br>**Efek**: Membuka slot tugas interdisipliner: memajukan progres 2 tugas berbeda sekaligus masing-masing `+6 Progres`. | **Skor Metrik**: Mengeliminasi seluruh penalti *Task-Switching Count* pada telemetri run, dan memberi bonus **+0.15 Nilai Akhir IPK**. |
| 4 | **Deep Work Block (Monastic Mode)**<br>*(Cal Newport, 2016)* | Tidak pernah mengambil aksi istirahat hiburan (*Joy rest*) selama **4 babak berturut-turut** sambil menjaga Stres $< 7$. | **Biaya**: Mengunci seluruh tangan untuk 1 babak berikutnya (*Single-Tasking Lock*). Energi `-4`. | **Skor Metrik**: Menggandakan perolehan poin efisiensi waktu (**Time Management Score x1.35**) dalam kalkulasi evaluasi akhir. |
| 5 | **Epistemic Humility (Peer-Review Loop)**<br>*(Mark Leary, 2017)* | Memiliki setidaknya **1 tugas yang telah mencapai progres 100%** tetapi belum disubmit (sedang direvisi mandiri). | **Biaya**: Mengorbankan `-5 Progres` untuk inspeksi ulang draf.<br>**Efek**: Menjamin kualitas grade tugas tersebut naik 1 tingkat (misal dari B+ menjadi A). | **Skor Metrik**: Memberikan predikat **"Academic Rigor Badge"** pada ringkasan akhir run, serta menaikkan bobot kelulusan Ending S (*Mahakarya Paripurna*). |
