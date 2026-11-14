# SPEC: Karakter Ekspansi V3 — Jadwal-In!

## Metadata

| Field | Value |
|---|---|
| Versi | 3.0.0 |
| Tanggal | 2026-11-13 |
| Status | DRAFT — Arsitektur Resmi V3 |
| Scope | 3 Karakter Baru (CHR-13 Seruni, CHR-14 Senja, CHR-15 Karsa) & Standardisasi Trait 12 Karakter Lama |
| Dokumen Rujukan | `D:\Download\KARAKTER_BARU_V3_JADWALIN.md`, `D:\JadwalIn\docs\SPEC_SISTEM_TUGAS_V2.md` |
| Author | Principal Architect (Jadwal-In! Core Team) |

---

## Scope & Batasan

Dokumen spesifikasi ini mengatur:
1. **Perancangan Lengkap 3 Karakter Baru**:
   - `CHR-13`: **Seruni** (FSP / S1 Seni Musik) — Mekanik 7 Slot Partitur Solmisasi, Resonansi, Improvisasi Si, dan Ledakan Partitur.
   - `CHR-14`: **Senja** (FIKOM / S1 Film & Televisi) — Mekanik Album Foto Potret Babak, Kartu Eksklusif Nostalgia, 5 Kartu Pikiran Negatif, Ruminasi, Iceberg, Pasif Resiliensi, dan 35 Tugas Berurutan.
   - `CHR-15`: **Karsa** (FIB / S1 Seni Teater) — Mekanik 7 Deadly Sins Card Cover, Topeng Permanen, Akumulasi Id/Ego/Superego, dan Finale Performance di Luar Waktu.
2. **Standardisasi Nama Trait 12 Karakter Lama**: Menghilangkan tanda kurung atau keterangan tambahan, menggunakan nama kanonik bahasa Inggris/Indonesia yang seragam lintas bahasa.
3. **Batasan Arsitektur**:
   - Sesuai Konstitusi `GEMINI.md` dan `01-architecture.md`: Engine murni di `src/engine/` (deterministik via `createRng`), state di `useGameStore.ts`, komponen UI di `src/components/`.
   - Tidak ada penambahan dependensi npm baru.
   - Tetap tunduk pada larangan menampilkan kode ID internal (`CHR-13`, dll.) di teks UI pemain (Hukum #13).

---

## 1. CHR-13: Seruni

### 1.1 Profil Karakter

| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-13` |
| **Nama Lengkap / Sapaan** | Seruni / Runi |
| **Gender** | Perempuan |
| **Fakultas / Program Studi** | FSP / S1 Seni Musik |
| **Tipe Kepribadian (MBTI)** | ESFP (*The Heavenly Musician*) |
| **Beban SKS** | 22 SKS |
| **Stat Vitalitas Awal** | Energi: 6 \| Joy: 5 \| Stres: 2 |
| **Nama Trait Utama** | `Magical Melody` |
| **Kemunculan Tugas Akhir** | 2 Tugas Akhir berurutan pada mata kuliah yang SAMA dengan target Pemahaman masing-masing 500:<br>1. **TA-1 (Hari 5)**: *Perancangan Komposisi Musik* (Wajib tuntas sebelum Chapter 3 selesai/Hari 12 Malam; jika gagal → langsung Drop Out/Ending Gagal TA).<br>2. **TA-2 (Hari 13)**: *Resital Penampilan Musik* (Syarat: TA-1 tuntas. Memiliki bar target khusus: Wajib 1x Ledakan Partitur selain progres & pemahaman). |
| **Karakterisasi** | Mahasiswi seni musik yang memandang setiap aktivitas belajar sebagai partitur melodi. Karakter dengan variasi kombo terluas berkat kombinasi 7 not musik. |

---

### 1.2 Mekanik Utama: 7 Slot Partitur Solmisasi

Seruni memiliki bar partitur musik berkapasitas **7 slot not** (`scoreSlots: NoteType[]`, panjang 0–7).

1. **Pemberian Not pada Kartu Teknik**:
   - Setiap kartu teknik di tangan Seruni mendapatkan 1 not solmisasi acak (`Do`, `Re`, `Mi`, `Fa`, `Sol`, `La`, `Si`) yang ditentukan saat kartu di-draw via seeded RNG.
2. **Fase Pengisian Partitur (0/7 s.d. 6/7)**:
   - Saat kartu teknik dimainkan, Seruni **tetap membayar biaya Energi** dan **tetap memperoleh efek asli kartu** (Pemahaman, Progres, stat vitalitas).
   - Not pada kartu tersebut TIDAK langsung aktif, melainkan masuk mengisi 1 slot kosong di partitur (`scoreSlots.push(note)`).
3. **Fase Aktivasi Partitur (7/7 Penuh)**:
   - Ketika slot mencapai 7/7 pada akhir babak penyelesaian aksi, Seruni memasuki *Awaiting Performance State*.
   - Pada babak berikutnya, kartu di tangan tidak lagi membawa not baru, melainkan memiliki penanda visual khusus: **Tanda Partitur / Konduktor**.
4. **Ledakan Partitur (Performance Burst)**:
   - Memainkan kartu bertanda konduktor memicu **Ledakan Partitur**: ke-7 not di partitur dihitung efek jenisnya secara serentak bersama pengganda resonansi.
   - Efek ledakan dieksekusi, status partitur di-reset menjadi kosong (0/7), dan Seruni kembali ke fase pengisian.

---

### 1.3 Spesifikasi 7 Not Solmisasi & Efek Dasar

| Not | Target Konsentrasi | Nilai Dasar (Flat) | Mekanik Saat Partitur Meledak |
|---|---|---|---|
| **Do** | Pemahaman | +7 Pemahaman | Diterapkan ke mata kuliah yang sedang aktif/dipilih di meja. |
| **Re** | Joy | +1 Joy | Memulihkan vitalitas Joy Seruni. |
| **Mi** | Stres | -1 Stres | Mengurangi tingkat Stres Seruni. |
| **Fa** | Splash Effect | 15% Splash | Mencipratkan progres ke semua tugas aktif lain di meja belajar. |
| **Sol** | Progres | +8 Progres | Menambah progres pada tugas yang sedang aktif dikerjakan. |
| **La** | Energi | +2 Energi | Memulihkan Energi Seruni. |
| **Si** | Wildcard Acak | Duplikat 1 dari 6 Not | Berubah dinamis menjadi salah satu dari Do–La via resolusi acak. |

---

### 1.4 Sistem Resonansi Harmoni

Jika terdapat lebih dari 1 not dengan jenis identik di dalam 7 slot partitur saat ledakan, efek dasar not tersebut dikalikan pengali resonansi berikut:

| Jumlah Not Sama | Predikat Resonansi | Pengali Efek (*Multiplier*) |
|---|---|---|
| 1 Not | Solo | 1.0x |
| 2 Not | Duo | 2.0x |
| 3 Not | Trio | 3.5x |
| 4 Not | Quartet | 5.0x |
| 5+ Not | Quintet+ / Symphonic | 7.0x |

*Catatan Resonansi 7 (Tangga Nada Sempurna)*: Jika partitur memuat tepat 7 nada berbeda (`Do, Re, Mi, Fa, Sol, La, Si` masing-masing 1), semua not dihitung 1.0x dan diberikan bonus harmoni sempurna: Vitalitas Joy +5, Stres -3, dan Pemahaman +15 ke semua mata kuliah.

---

### 1.5 Tabel Improvisasi Not Si (Wildcard RNG)

Jika terdapat not `Si` di dalam partitur:
- **1 Si Tunggal**: Mengambil wujud salah satu dari 6 not (`Do` s.d. `La`) secara acak murni (16.67% per not) tanpa lemparan tabel improvisasi.
- **2+ Si (Resonansi Si)**: Setiap not Si melempar **Tabel Improvisasi**:

| Hasil Lemparan | Bobot Peluang Dasar (Duet Si) | Efek Resolusi |
|---|---|---|
| **Salin Biasa** | 55% | Mengambil salah satu not `Do`–`La` secara acak. |
| **Nada Emas** | 15% | Menyalin 1 not acak, namun bernilai **2 not** dalam perhitungan resonansi. |
| **Nada Kembar** | 10% | Menyalin 1 not acak, lalu mengkloning not tersebut ke slot partitur lain. |
| **Nada Fals** | 15% | Gagal bersuara (efek 0) dan memicu Stres +3 pada Seruni. |
| **Solo Virtuoso** | 5% | Menyalin not dengan jumlah terbanyak di partitur + bonus efektivitas not +50%. |

*Modifikasi Jumlah Si*:
- **3 Si (Trio Si)**: Tiap Si melempar 2 kali dan mengambil hasil terbaik (*advantage*). Peluang Nada Fals tetap ada.
- **4+ Si (Orkestra Terlatih)**: Peluang Nada Fals menjadi 0%, Nada Emas naik menjadi 25%, sisanya dinormalisasi.

---

### 1.6 Kelemahan & Risiko Seruni

1. **Nada Hangus (Wajib)**: Jika partitur sudah 7/7 dan kartu bertanda partitur tidak dimainkan pada babak aktivasi (misal pemain terpaksa istirahat), 4 not acak hancur terbakar (tersisa 3), memicu Stres +3 dan Joy -5.
2. **Nada Sumbang Acak (10% per Not Masuk)**: Setiap not yang masuk partitur memiliki 10% peluang menjadi Sumbang (slot terisi tetapi efeknya 0 dan tidak menyumbang hitungan resonansi).
3. **Pasca-Konser Lelah**: Setelah ledakan partitur, pada babak berikutnya batas tangan terpotong -1 dan pemulihan Energi dari istirahat dibatasi maksimal +1.
4. **Gugup Panggung (Kondisional Stres 10)**: Jika Stres mencapai angka 10, kartu teknik tidak memunculkan not sama sekali.
5. **Adrenalin Panggung**: Setiap ledakan partitur memberi Stres +2, Energi -4, namun memulihkan Joy +10 serta memberi cadangan *Overcharge Joy* hingga +10.

---

### 1.7 State Fields & Engine Functions Seruni

**Zustand Store (`ActiveRunState` di `src/store/useGameStore.ts`)**:
```ts
interface SeruniState {
  scoreSlots: NoteType[]; // max 7
  isScoreReady: boolean;  // 7/7 telah tercapai
  burnWarning: boolean;   // Nada Hangus trigger flag
  overchargeJoy: number;  // Joy cadangan (max 10)
}
```

**Engine Functions (`src/engine/seruniMechanics.ts`)**:
- `generateCardNote(cardId: TechniqueId, rng: RngState): NoteType`
- `resolveScoreExplosion(slots: NoteType[], activeTask: Task, rng: RngState): ScoreBurstResult`
- `rollSiImprovisation(siCount: number, currentSlots: NoteType[], rng: RngState): ImprovisationResult`
- `checkStageFright(stress: number): boolean`

---

## 2. CHR-14: Senja

### 2.1 Profil Karakter

| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-14` |
| **Nama Lengkap / Sapaan** | Senja / Sen |
| **Gender** | Laki-laki |
| **Fakultas / Program Studi** | FIKOM / S1 Film & Televisi |
| **Tipe Kepribadian (MBTI)** | ISFJ (*The Nostalgic Archivist*) |
| **Beban SKS** | 23 SKS |
| **Stat Vitalitas Awal** | Energi: 4 \| Joy: 4 \| Stres: 7 |
| **Nama Trait Utama** | `La Nostalgia` |
| **Kemunculan Tugas** | Memiliki total **35 tugas wajib** yang muncul acak berurutan tanpa jeda kalender + 1 Tugas Akhir Masif tanpa deadline kaku yang muncul di Hari 3 Pagi. |
| **Karakterisasi** | Mahasiswa film yang terjebak dalam memori masa lalu. Mudah stres, menyimpan rekaman babak terbaiknya, namun dihantui ruminasi mental. |

---

### 2.2 Larangan Mutlak Kartu Teknik

Senja **tidak dapat men-draw, membeli, menyimpan, atau memainkan** kartu teknik berikut:
1. `TEK_02`: *Task Chunking*
2. `TEK_06`: *The 85% Rule (Clutch Submit)*
3. `TEK_05`: *Sistem Kebut Semalam (SKS)*
4. `TEK_18`: *Interleaving Technique*
5. `TEK_15`: *Metode Feynman*

---

### 2.3 Mekanik Tombol [POTRET] & Menu [ALBUM]

1. **Jatah Potret (5 Kali per Run)**: Senja dibekali kamera analog dengan total **5 film foto** untuk seluruh permainan.
2. **Kapasitas Album (3 Slot Foto)**: Menu Album pribadi menampung maksimal 3 lembar foto babak.
   - Jika memotret saat Album penuh (3/3), lembar foto **otomatis hangus**.
3. **Data yang Dibekukan dalam Foto**:
   - Siklus (`cycle`) dan Babak (`phase`).
   - Kartu tangan aktif (`hand`).
   - Stat vitalitas: Energi, Joy, Stres.
   - Status buff/debuff aktif pada babak tersebut.
4. **QoL Visual**: Layar memicu efek *White Camera Flash* dan audio SFX jepretan shutter analog.

---

### 2.4 Pasif Resiliensi & Pasif Iceberg

1. **Pasif Utama — Resiliensi**:
   - Setiap babak baru yang berhasil dilalui Senja memberi **+2% bonus kumulatif permanen** pada seluruh perolehan Progres dan Pemahaman.
   - Jika Senja kembali ke babak yang **pernah ia lewati sebelumnya**, babak tersebut memperoleh tambahan **+1% extra stacking**.
2. **Pasif Kedua — Iceberg**:
   - Setiap kali 1 kartu teknik terbuang ke status `EXHAUST` selama run, Senja memperoleh **+3 FLAT Progres dan +3 FLAT Pemahaman permanen** (tidak dipengaruhi pengali persentase).

---

### 2.5 Kartu Eksklusif 'Nostalgia' & Perjalanan Mundur

1. **Syarat Pemicu**:
   - Senja harus berada pada kondisi **Stres 10 penuh selama 2 babak beruntun**.
   - Pada babak ke-2 Stres 10, kartu eksklusif **`Nostalgia`** dijamin muncul di tangan.
   - *Emergency Eject*: Jika Senja memilih tidak memainkan `Nostalgia` dan Stres tetap 10 pada babak ke-3, Senja langsung mengalami **Game Over: Burnout (`END_07`)**.
2. **Resolusi Nostalgia**:
   - Senja memilih 1 foto dari Albumnya.
   - State permainan mundur ke babak dan kondisi stat/hand pada foto tersebut.
   - **Tugas Tidak Mundur**: Progres tugas dan laci tugas Senja tetap mempertahankan capaian saat ini (tidak di-reset).
   - Foto yang dipilih **terkonsumsi dan terhapus dari Album** (membuka kembali 1 slot kosong).

---

### 2.6 Efek Negatif 'Ruminasi' (4 Babak / 1 Cycle)

Setelah kembali ke masa lalu lewat Nostalgia, Senja terjerat kondisi Ruminasi selama 4 babak:
1. Ukuran tangan bertambah +2 (menjadi 5 kartu di tangan).
2. **Penguncian Memori**: Setiap kartu teknik yang dimainkan selama masa Ruminasi langsung berstatus **`EXHAUST` permanen** hingga akhir run (tidak bisa di-draw atau diklaim ulang).
3. **Infiltrasi Pikiran Negatif Terjamin**: Maksimal 1 kartu Pikiran Negatif dijamin menyusup ke tangan per babak Ruminasi dengan efek yang diperkuat.

---

### 2.7 5 Kartu Pikiran Negatif Senja

Memiliki peluang alami 20% muncul di tangan pada babak normal, dan 100% muncul (maks 1) saat Ruminasi. *Tidak dapat dimainkan dan tidak dapat dibuang.*

| Nama Kartu | Efek Dasar (Normal) | Efek Penguatan Saat Ruminasi |
|---|---|---|
| **Memorabilia** | Joy -3; Kartu tangan saat ini dikunci dan ditarik ulang selama 2 babak ke depan. | Seluruh kartu ditandai `Memori`: Jika Stres ≤ Cost Energi kartu → Efek x3 (Positif). Jika Stres > Cost Energi → Kartu langsung Exhaust saat dimainkan (Negatif). |
| **Claustrophobia** | Babak berikutnya hanya menarik 1 kartu teknik. | Semua kartu di tangan ditandai `Claustrum`: Apapun tindakan Senja, seluruh kartu tangan langsung Exhaust seketika. |
| **Learned Helplessness** | Energi dikunci di angka 3 selama 2 babak. | Energi dikunci di 10 pada babak berikutnya, namun sistem memaksa 1 kartu acak yang wajib dimainkan. Jika Senja memainkan kartu lain (Fight-back), babak selanjutnya Energi menjadi 0. |
| **Avoidant** | Babak berikutnya dilarang menarik kartu teknik (hanya fallacy/negatif). | Senja panik dan otomatis melepaskan/men-drop 2 tugas miliknya secara acak (baik di meja maupun di laci). |
| **Titled** | Efek khusus kartu teknik dinonaktifkan (hanya flat stat). | Memberikan 1 stempel gelar negatif permanen akumulatif (`Anak Nakal`: Pemahaman -3; `Anak Jelek`: Joy istirahat -1; `Anak Kotor`: Energi istirahat -1; `Anak Tidak Berguna`: Progres -5; `Anak Bodoh`: Beban Mental terkunci minimal di 6). |

---

### 2.8 Pasif Mudah Stres Senja

1. Masuk babak Malam dengan Joy ≤ 4 → Otomatis melamun (+1 Stres pasif).
2. Babak Sore dan Malam: Seluruh penambahan Stres (dari kartu/event) meningkat +1.
3. Seluruh kartu pereduksi Stres berkurang efektivitasnya -1 poin.
4. Jika terdapat 3 tugas aktif di meja belajar → +1 Stres setiap awal babak.

---

## 3. CHR-15: Karsa

### 3.1 Profil Karakter

| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-15` |
| **Nama Lengkap / Sapaan** | Karsa / Asa |
| **Gender** | Laki-laki |
| **Fakultas / Program Studi** | FIB / S1 Seni Teater |
| **Tipe Kepribadian (MBTI)** | ESTP / ISTJ (*The Seven-Faced Method Actor*) |
| **Beban SKS** | 23 SKS |
| **Stat Vitalitas Awal** | Energi: 7 \| Joy: 7 \| Stres: 7 |
| **Nama Trait Utama** | `Seven Deadly Sins` |
| **Kemunculan Tugas Akhir** | Tugas Akhir *Pementasan Monolog Agung* muncul pada Hari ke-7. |
| **Karakterisasi** | Mahasiswa seni teater aliran method acting. Menghayati 7 dosa mematikan yang mengubah gaya bermain dan aturan main secara radikal. |

---

### 3.2 Mekanik 7 Cover Topeng Dosa

1. **Cover Kartu Berubah**: Setiap kartu teknik di tangan memiliki peluang dasar **21%** untuk berubah cover dan identitasnya menjadi salah satu dari 7 Topeng Dosa.
2. **Kondisi Tanpa Topeng**: Hanya berlaku di awal permainan hingga kartu topeng pertama dimainkan.
3. **Durasi Tanpa Batas**: Topeng yang aktif bertahan tanpa batas waktu hingga ditimpa oleh kartu topeng lain.
4. **Memainkan Topeng yang Sama**: Dihitung sebagai pergantian topeng yang sah dan tetap menyumbang 1 stack `id`.

---

### 3.3 Matriks 7 Deadly Sins

| Topeng | Pemicu Dorongan Muncul | Efek Positif (+) | Efek Negatif (-) |
|---|---|---|---|
| **Wrath (Amarah)** | Stres = 10 | Progres pengerjaan tugas berlipat ganda (+100% / 2x lipat). | Penambahan Stres berlipat ganda; Biaya Energi kartu bertambah +2. |
| **Pride (Kesombongan)** | Selesai submit tugas | Progres +20 & Pemahaman +20 jika hanya 1 tugas di meja; 15% efek splash ke laci. | Dilarang Reroll; Stres +3 jika >1 tugas di meja; Istirahat selalu memicu hasil negatif. |
| **Greed (Ketamakan)** | Joy tinggi (Joy ≥ 8) | Ukuran tangan menjadi 6 kartu; Perolehan Pemahaman 2x lipat. | Dilarang Istirahat & Reroll; Energi dikunci permanen di angka 4. |
| **Sloth (Kemalasan)** | Energi rendah (Energi ≤ 3) | Biaya Energi kartu menjadi 0; Pemulihan Joy & Energi dari istirahat 2x lipat. | Perolehan Progres terpotong drastis -60%. |
| **Gluttony (Kerakusan)** | Saat meroll tangan | Memainkan 1 kartu mengaktifkan efek ketiga kartu di tangan sekaligus. | Biaya Energi mengambil nilai tertinggi, Joy terendah, Stres tertinggi dari ketiga kartu. |
| **Envy (Iri Hati)** | Terdapat tugas dengan progres 0% | Semakin kecil progres tugas, semakin besar bonus progres yang diterima. | Semakin tinggi progres tugas, efisiensi progres anjlok hingga 0. |
| **Lust (Hasrat / Obsesi)** | Seluruh tugas di-pin ke meja | Poin Joy dikonversi menjadi pengganda Progres & Pemahaman masif. | Setiap kartu teknik yang dimainkan langsung menguras Energi menjadi 0. |

---

### 3.4 Akumulasi Id, Ego, dan Superego

Karsa mencatat 3 jenis energi psikologis Freud:
- **`+1 Id`**: Setiap kali memakai atau mengganti topeng dosa (termasuk topeng yang sama).
- **`+1 Superego`**: Setiap kali memainkan kartu teknik biasa tanpa cover topeng.
- **`+1 Ego`**: Setiap kali melakukan aksi Istirahat atau Mengikuti Kuliah.

*Sifat Nilai*: Seluruh penambahan stack adalah flat mutlak, tidak dapat dimodifikasi oleh efek pengali apapun.

---

### 3.5 Pasif Finale Performance (Di Luar Waktu)

1. **Perhitungan Finale Performance (FP Counter)**:
   $$\text{FP Counter} = \text{Superego} + \text{Id} - (3 \times \text{Ego})$$
   *(Batas minimum FP = 0).*
2. **Pemicu Finale Performance**:
   - Jika FP Counter mencapai **20 stack**, pada siklus berikutnya Karsa memasuki **Finale Performance**.
   - **Jaminan Keamanan**: Jika Finale Performance belum pernah terjadi hingga akhir **Siklus 15 Malam**, babak ini DIJAMIN aktif sebelum Siklus 16 dimulai.
3. **Aturan Babak Di Luar Waktu**:
   - Babak ini berjalan di luar kalkulasi siklus 16 hari (tidak menambah cycle count). Jika bertepatan dengan perpindahan chapter, dialog VN ditunda hingga babak ini usai.
   - Karsa bebas memilih 1 dari 7 topeng dosa untuk diaktifkan **hanya efek positifnya saja** (efek negatif dihapus).
   - Seluruh tugas (wajib & opsional) dikunci dari pengerjaan langsung.
   - **Bar Performa Terbuka**: Seluruh Progres dan Pemahaman yang dihasilkan selama babak ini ditampung ke dalam Bar Performa tanpa batas cap.
   - **Ledakan Finale**: Di akhir babak, akumulasi Bar Performa meledak dan dibagi rata secara acak ke seluruh **tugas wajib** Karsa (tugas opsional tidak menerima pembagian).
   - Finale Performance hanya dapat terjadi 1 kali per permainan.

---

## 4. Standardisasi Nama Trait 12 Karakter Lama

Nama trait diselaraskan tanpa embel-embel tanda kurung, berlaku seragam untuk bahasa Indonesia dan Inggris:

| ID Karakter | Nama Karakter | Trait Lama (dengan keterangan) | Trait Resmi Standar V3 |
|---|---|---|---|
| `CHR-01` | Raden | Social Butterfly (Koneksi & Rombongan) | **Social Butterfly** |
| `CHR-02` | Nirmala | Midnight Muse (Inspirasi Larut Malam) | **Midnight Muse** |
| `CHR-03` | Celyn | Tinker Touch (Eksperimen Tak Terduga) | **Tinker Touch** |
| `CHR-04` | Fabian | Executive Excellent (Manajemen Ambisius) | **Executive Excellent** |
| `CHR-05` | Divan | Marvelous Prodigy (Bakat Alami Santai) | **Marvelous Prodigy** |
| `CHR-06` | Sheva | Peak Performance (Ritme Kebugaran) | **Peak Performance** |
| `CHR-07` | Bhumi | Adaptive Mind (Fleksibilitas Teknik) | **Adaptive Mind** |
| `CHR-08` | Mahika | Critical Clinic (Diagnosis Terstruktur) | **Critical Clinic** |
| `CHR-09` | Rendra | Devil in Disguise (Perjanjian Berisiko) | **Devil in Disguise** |
| `CHR-10` | Rasheed | AI Co-Pilot (Algoritma Sintetis) | **AI Co-Pilot** |
| `CHR-11` | Nindya | Prestressed Resilience (Struktur Beton) | **Prestressed Resilience** |
| `CHR-12` | Pia | Chemical Princess (Sintesis Reagen) | **Chemical Princess** |

---

## 5. Rencana Arsitektur & File Terdampak

```
d:\JadwalIn\game\src\
├─ data/
│  ├─ characters_v3.json          # Data profil CHR-13, CHR-14, CHR-15
│  ├─ negative_thoughts.json      # 5 Kartu Pikiran Negatif Senja
│  └─ types.ts                    # Penambahan interface Seruni, Senja, Karsa
├─ engine/
│  ├─ seruniMechanics.ts          # Partitur, Resonansi, Improvisasi Si
│  ├─ senjaMechanics.ts           # Album, Nostalgia, Ruminasi, Iceberg
│  ├─ karsaMechanics.ts           # Sins Masks, Id/Ego/Superego, Finale Performance
│  └─ rng.ts                      # RNG calls terisolasi
├─ store/
│  ├─ useGameStore.ts             # State expansion untuk 3 karakter baru
│  └─ gameTurn.ts                 # Intersepsi giliran (Nostalgia & Finale Performance)
└─ components/
   ├─ SeruniScoreTray.tsx         # HUD 7 Slot Not Musik
   ├─ SenjaAlbumModal.tsx         # Viewer Album Foto & Pemicu Nostalgia
   ├─ KarsaMaskIndicator.tsx      # HUD Topeng Dosa Aktif & Bar Performa
   └─ NegativeThoughtCardView.tsx # Render kartu pikiran negatif Senja
```

---

## 6. Definition of Done (DoD)

1. **TypeScript & Build**: `npm run build` (`tsc -b && vite build`) lulus 100% tanpa error `any`.
2. **Determinisme RNG**: Seluruh lemparan not, improvisasi Si, kemunculan cover topeng, dan kartu negatif wajib menggunakan `src/engine/rng.ts`.
3. **Testing Vitest**: Unit test menyeluruh untuk:
   - `seruniMechanics.test.ts` (Resonansi pengali 1x s.d. 7x, Solo Virtuoso, Nada Fals).
   - `senjaMechanics.test.ts` (State snapshot Album, Ruminasi lock, drop tugas Avoidant, Iceberg flat +3).
   - `karsaMechanics.test.ts` (FP formula, Ego -3 penalty, Finale Performance burst distribution).
4. **Kepatuhan UI & Naming**:
   - Zero internal ID leak di UI pemain (Hukum #13).
   - Tidak ada ukuran font mikro `text-[8px]`–`text-[11px]` (Hukum #14).
   - Visualisasi float badge untuk setiap perubahan status (Hukum #18).
