# DOKUMEN RANCANGAN 3 KARAKTER BARU (EKSPANSI V3 — JADWAL-IN!)

**Status Dokumen**: Draf Kerja Arsitektur & Desain Mekanik (Siap Di-tweak Sebelum Penulisan `SPEC.md`)  
**Daftar Karakter Baru**:
1. **`CHR-13` — Gema** (FSP — S1 Seni Musik & Pertunjukan | *Partitur 7 Not & Resonansi Solmisasi*)
2. **`CHR-14` — Senja** (FIKOM/FSP — S1 Film, Televisi & Fotografi Analog | *Potret Babak, Album, Nostalgia & Ruminasi*)
3. **`CHR-15` — Rama** (FIB — S1 Seni Teater & Dramaturgi | *7 Topeng Deadly Sins & Cover Kartu Dosa*)

---

## 1. KARAKTER 13: GEMA (`CHR-13`)

### A. Profil & Identitas Karakter
| Atribut | Nilai / Deskripsi |
| :--- | :--- |
| **ID Karakter** | `CHR-13` |
| **Nama Lengkap / Sapaan** | **Gema** (Sapaan: *Gem* / *Ema*) |
| **Fakultas / Program Studi** | FSP / S1 Seni Musik & Pertunjukan |
| **Tipe Kepribadian (MBTI)** | `ESFP` (*The Virtuoso Performer*) |
| **Beban SKS** | 22 SKS |
| **Stat Vitalitas Awal** | Energi: `9` \| Joy: `6` \| Stres: `1` |
| **Nama Trait Utama** | **Partitur Tujuh Nada (*Seven-Note Solfège Symphony*)** |
| **Kemunculan Tugas Akhir** | Tugas akhir resital komposisi musik muncul di antara hari ke-8 sampai ke-9 perkuliahan. |
| **Karakterisasi Singkat** | Mahasiswi seni musik ekspresif yang memandang setiap aktivitas belajar sebagai rangkaian nada dalam sebuah komposisi besar. Mampu merangkai ratusan kombinasi harmoni yang meledak di akhir partitur. |

### B. Mekanik Utama: 7 Slot Partitur & Tanda Mainkan Partitur
1. **Bar Partitur 7 Not Kosong (`0/7` s.d. `7/7`)**:
   - Di meja belajar Gema terdapat **Partitur Musik dengan 7 Slot Not Kosong**.
   - Setiap kartu teknik yang ditarik ke tangan Gema memiliki **1 Not Acak** di antara 7 nada solmisasi: **`Do`, `Re`, `Mi`, `Fa`, `Sol`, `La`, `Si`**.
2. **Fase Mengisi Partitur (Saat Slot `0/7` s.d. `6/7`)**:
   - Ketika Gema memainkan sebuah kartu teknik, not yang menempel pada kartu tersebut **tidak langsung memberikan efek**, melainkan **masuk mengisi 1 slot kosong di Bar Partitur**.
3. **Fase Konduktor / Mainkan Partitur (Saat Slot Penuh `7/7`)**:
   - Begitu ke-7 slot partitur terisi penuh (`7/7`), pada **babak berikutnya** kartu-kartu teknik di tangan Gema **tidak lagi memberikan not**, melainkan menampilkan **Tanda Partitur (Penanda bahwa Partitur Siap Dimainkan)**.
   - Saat Gema memainkan kartu bertanda partitur tersebut untuk mengaktifkannya, maka **seluruh 7 not di dalam partitur langsung aktif (*take effect*) secara serentak**!
   - Setelah partitur dimainkan, ke-7 slot kembali kosong (`0/7`) dan siklus pengisian not dimulai kembali.

### C. Spesifikasi 7 Nada Solmisasi (`Do` – `Si`)
Setiap nada memiliki konsentrasi jenis efek khusus beserta nilai dasar (*flat rating*) yang akan meningkat apabila terjadi **Resonansi Not Kembar**:

| Nada | Fokus Efek (Konsentrasi Khusus) | Nilai Dasar (*Base Flat Rating*) | Catatan Mekanik |
| :--- | :--- | :--- | :--- |
| **`Do`** | **Poin Pemahaman** | **`+7 Pemahaman`** | Menambah pemahaman pada mata kuliah dari tugas yang sedang dipilih/aktif. |
| **`Re`** | **Joy (Suasana Hati)** | **`+1 Joy`** | Memulihkan perasaan senang Gema saat partitur dimainkan. |
| **`Mi`** | **Reduksi Stres** | **`-1 Stres`** | Menurunkan tingkat stres Gema saat partitur dimainkan. |
| **`Fa`** | **Splash Effect (Cipratan)** | **`15% Splash`** | Mencipratkan persentase progres ke seluruh tugas aktif lain di meja belajar. |
| **`Sol`** | **Progres Pengerjaan** | **`+10 Progres`** | Menambah progres langsung pada tugas utama yang sedang dipilih. |
| **`La`** | **Pemulihan Energi** | **`+2 Energi`** | Memulihkan stamina belajar Gema saat partitur dimainkan. |
| **`Si`** | **Wildcard Duplikator Acak** | **Duplikat 1 dari 6 Not Lain** | Berubah secara acak menjadi salah satu dari 6 not lain (`Do`–`La`) dan ikut membantu meningkatkan level **Resonansi** not tersebut. |

### D. Mekanik Resonansi & Kombinasi Berlipat Ganda (Melampaui 10 Rumus Pia)
1. **Resonansi Not Kembar (`Do` s.d. `La`)**:
   - Jika terdapat **not yang sama** di dalam ke-7 slot partitur (misal: ada 2 `Sol`, 3 `Sol`, atau 5 `Do`), maka nada tersebut mengalami **Resonansi** yang melipatgandakan rating efeknya secara eksponensial:
   - *1 Not (Solo)*: `1.0x` nilai dasar
   - *2 Not Sama (Duet)*: `2.5x` nilai dasar *(dapat di-tweak)*
   - *3 Not Sama (Trio)*: `4.0x` nilai dasar *(dapat di-tweak)*
   - *4 Not Sama (Kuartet)*: `6.0x` nilai dasar *(dapat di-tweak)*
   - *5+ Not Sama (Orkestra)*: `8.5x` nilai dasar *(dapat di-tweak)*
2. **Resonansi 7 Tangga Nada Lengkap (`Do-Re-Mi-Fa-Sol-La-Si`)**:
   - Apabila ke-7 slot berisi ke-7 not berbeda secara lengkap, maka **Resonansi 7 tetap berfungsi normal** (memberikan bonus harmoni penuh pada seluruh jenis stat sekaligus).
3. **Aturan Khusus Resonansi Internal Not `Si` (Kombo Berlipat-lipat)**:
   - Jika terdapat **2 atau lebih not `Si`** di dalam satu partitur:
     - Masing-masing not `Si` tetap berubah secara acak menjadi salah satu dari 6 not lainnya (`Do`–`La`).
     - **NAMUN**, karena terjadi **Resonansi sesama not `Si` itu sendiri** (misal *Duet `Si`*, *Trio `Si`*, dst.), maka muncul **Efek Khusus pada `Si` itu sendiri** (contoh: setiap `Si` menggandakan jumlah tiruannya atau memberikan pengali tambahan pada not yang diduplikasinya), sehingga kombinasi efeknya meledak berkali-kali lipat!

### E. Area Tweak & Catatan Tambahan Gema (Untuk Diisi User)
- **Tweak Angka Flat / Pengali Resonansi**: `[Silakan tulis penyesuaian di sini...]`
- **Tweak Efek Khusus Duet/Trio `Si`**: `[Silakan tulis penyesuaian di sini...]`
- **Efek Negatif / Kelemahan Gema**: `[Silakan tulis penyesuaian di sini...]`

---

## 2. KARAKTER 14: SENJA (`CHR-14`)

### A. Profil & Identitas Karakter
| Atribut | Nilai / Deskripsi |
| :--- | :--- |
| **ID Karakter** | `CHR-14` |
| **Nama Lengkap / Sapaan** | **Senja** (Sapaan: *Sen* / *Ja*) |
| **Fakultas / Program Studi** | FIKOM (atau FSP) / S1 Film, Televisi & Fotografi Analog |
| **Tipe Kepribadian (MBTI)** | `ISFJ` (*The Nostalgic Archivist*) |
| **Beban SKS** | 23 SKS |
| **Stat Vitalitas Awal** | Energi: `8` \| Joy: `4` \| Stres: `3` |
| **Nama Trait Utama** | **Potret Masa Lalu & Ruminasi (*Snapshot Album & Time-Leap Nostalgia*)** |
| **Kemunculan Tugas Akhir** | Tidak terikat babak; muncul melalui antrean tugas berurutan. |
| **Karakterisasi Singkat** | Mahasiswi fotografi analog yang melankolis, sangat mudah tertekan (rentan stres), dan memiliki keterikatan emosional kuat hingga seolah "hidup di masa lalu". Menyimpan kenangan masa tenang di dalam album fotonya untuk menyelamatkan diri saat mentalnya di ambang kehancuran. |

### B. Mekanik Utama: Tombol `[POTRET]` & Menu Pribadi `[ALBUM]`
1. **Tombol Eksklusif `[POTRET]` & Feedback QoL**:
   - Senja memiliki tombol khusus **Potret** di antarmuka permainannya.
   - Saat menekan tombol Potret, layar permainan akan **berkedip putih (*Camera Flash FX*)** disertai **efek suara jepretan kamera (*shutter sound*)**.
   - Kamera milik Senja hanya memiliki **5 Kesempatan Memotret (5 Roll Film)** sepanjang 1 permainan (*run*).
2. **Menu Pribadi `[ALBUM]` (Kapasitas 3 Slot Foto)**:
   - Hasil potretan disimpan ke dalam menu pribadi **Album** yang dapat dibuka dan dilihat oleh Senja kapan saja.
   - Album hanya memiliki **3 Slot Foto**.
   - **Aturan Film Hangus**: Apabila Senja menekan tombol Potret saat ke-3 slot Album sudah penuh (`3/3`), maka **kesempatan memotret tetap berkurang 1 namun hasil potretannya (filmnya) HANGUS**.
3. **Data Babak yang Disimpan di Dalam Foto**:
   - Hari & Babak saat dipotret (`cycle` & `phase`),
   - Seluruh kartu di tangan saat itu (`hand`),
   - Kondisi **Energi**, **Stres**, dan **Joy** saat itu,
   - Seluruh **Kondisi Stat Aktif** (*buff/debuff*) pada babak tersebut.

### C. Mekanik Kartu Eksklusif `"Nostalgia"` (Kembali ke Masa Lalu)
1. **Syarat Pemicu Spesifik (Stres 10 Selama 2 Babak)**:
   - Untuk dapat masuk ke babak yang sudah dipotret, Senja **harus mengalami Stres 10 penuh selama 2 babak berturut-turut** (artinya setelah menyentuh Stres 10 di babak pertama, ia tetap bermain menyelesaikan babak tersebut dan Stresnya tidak turun di babak ke-2).
   - Tepat ketika memasuki babak ke-2 dengan Stres 10 tersebut, Senja otomatis mendapatkan kartu eksklusif miliknya: **`"Nostalgia"`**.
2. **Sifat Pilihan & Kesempatan Tunggal**:
   - Senja bebas memilih untuk memainkan kartu `"Nostalgia"` tersebut atau tidak (tidak ada paksaan).
   - Namun, kesempatan munculnya kartu `"Nostalgia"` **hanya pada momen spesifik babak ke-2 Stres 10 itu saja**.
3. **Efek Lompatan Waktu (*Time-Leap*)**:
   - Saat memainkan `"Nostalgia"`, Senja memilih 1 dari 3 foto di dalam Albumnya.
   - Senja **"kembali ke masa lalu"**: permainan kembali ke **Hari & Babak (`cycle` & `phase`)** yang tertera di foto tersebut, lengkap dengan tangan (`hand`), Energi, Stres, Joy, dan kondisi aktif sesuai foto.
   - **Progres Tugas Tetap Berlanjut**: Meskipun babaknya kembali ke masa lalu, **Senja tetap melanjutkan progres tugas-tugasnya saat ini** (progres yang sudah dikerjakan tidak ikut ter-reset).

### D. Sistem Tugas Khusus Senja & Larangan `Task Chunking`
1. **Karakter dengan Tugas Terbanyak & Kemunculan Berantai**:
   - Karena Senja dapat memundurkan babak berkali-kali, Senja dirancang sebagai **karakter dengan jumlah TUGAS TERBANYAK** di dalam game.
   - Tugas-tugas Senja **tidak terikat pada jadwal kemunculan babak/hari tertentu**, melainkan **muncul secara acak berurutan terus-menerus** setiap kali slot tugas selesai/tersedia (sekaligus mencegah bug jadwal akibat lompatan waktu).
2. **Blokir Mutlak Kartu `Task Chunking` (`TEK_02`)**:
   - Senja **tidak bisa dan tidak akan pernah** memiliki, men-*draw*, mendapatkan (dari *draft* maupun event), atau menggunakan kartu teknik **`Task Chunking`**.

### E. Efek Negatif Pasca-Kembali: Kondisi `"Ruminasi"`
- Karakter Senja sangat mudah stres dan cenderung terjebak di masa lalu.
- Setelah Senja kembali ke masa lalu menggunakan `"Nostalgia"`, ia akan terkena efek negatif khusus bernama **`Ruminasi`** yang **bertahan selama 1 Cycle penuh (4 Babak)**:
  - **Dampak `Ruminasi` (Draft Awal — Siap Di-tweak)**: Mengalami kelelahan mental pasca-lompatan waktu dan menjadi jauh lebih rentan terhadap Stres (misal: setiap babak/aksi memicu tambahan Stres ekstra dan pemulihan stamina tertahan).

### F. Area Tweak & Catatan Tambahan Senja (Untuk Diisi User)
- **Total Jumlah Tugas Senja dalam 1 Run**: `[Misal: 14 / 16 / 18 Tugas — Silakan isi...]`
- **Detail Angka Penalti Kondisi `Ruminasi` (1 Cycle)**: `[Silakan tulis penyesuaian di sini...]`
- **Tweak Kerentanan Stres Pasif Senja**: `[Silakan tulis penyesuaian di sini...]`

---

## 3. KARAKTER 15: RAMA (`CHR-15`)

### A. Profil & Identitas Karakter
| Atribut | Nilai / Deskripsi |
| :--- | :--- |
| **ID Karakter** | `CHR-15` |
| **Nama Lengkap / Sapaan** | **Rama** (Sapaan: *Ram* / *Ama*) |
| **Fakultas / Program Studi** | FIB / S1 Seni Teater & Dramaturgi |
| **Tipe Kepribadian (MBTI)** | `ESTP` / `ISTJ` (*The Seven-Faced Method Actor*) |
| **Beban SKS** | 23 SKS |
| **Stat Vitalitas Awal** | Energi: `9` \| Joy: `5` \| Stres: `2` |
| **Nama Trait Utama** | **Tujuh Topeng Dosa (*The Seven Deadly Sins Persona*)** |
| **Kemunculan Tugas Akhir** | Tugas akhir pementasan monolog agung muncul di antara hari ke-8 sampai ke-9 perkuliahan. |
| **Karakterisasi Singkat** | Aktor teater beraliran *method acting* ekstrem yang menyelami tujuh sisi gelap manusia (*Seven Deadly Sins*). Begitu ia mengenakan sebuah topeng dosa dari kartu yang dimainkannya, kepribadian dan gaya belajarnya berubah total mengikuti dosa tersebut sampai ia berganti ke topeng dosa lainnya. |

### B. Mekanik Utama: Cover Kartu *7 Deadly Sins* & Topeng Permanen
1. **Perubahan Cover Kartu (*Sin Card Cover Override*)**:
   - Memanfaatkan sistem desain kartu baru, kartu teknik yang ditarik ke tangan Rama memiliki **persentase peluang muncul (*Spawn Chance*)** untuk berubah menjadi **Kartu Topeng Dosa**.
   - Saat sebuah kartu terpilih menjadi Kartu Topeng, **bukan sekadar diberi ikon penanda kecil** (seperti not pada Gema), melainkan **Cover / Ilustrasi Kartu tersebut berubah langsung menjadi wujud 1 dari *7 Deadly Sins***.
2. **Aturan Pemakaian & Ketahanan Topeng Tanpa Batas**:
   - Rama **hanya berada di kondisi Tanpa Topeng pada awal permainan** (saat belum pernah memainkan kartu topeng apa pun).
   - Begitu Rama memainkan sebuah kartu ber-cover Topeng Dosa, **Rama langsung mengenakan Topeng Dosa tersebut dan efeknya bertahan terus-menerus TANPA BATAS WAKTU**.
   - Topeng aktif baru akan berganti apabila Rama memainkan kartu ber-cover Topeng Dosa yang lain.

### C. Tabel Kerja 7 Topeng *Deadly Sins* (Siap Di-tweak oleh User)
Berikut adalah kerangka 7 Topeng berdasarkan *7 Deadly Sins* beserta draf efek Positif (+) dan Negatif (-) awal untuk Anda sesuaikan langsung:

| No | Nama Topeng (*Sin*) | Peluang Muncul Cover | Efek Positif (+) *[Draft — Silakan Tweak]* | Efek Negatif (-) *[Draft — Silakan Tweak]* |
| :-: | :--- | :---: | :--- | :--- |
| **1** | **Wrath** (*Amarah*) | `[ % ]` | Progres pengerjaan tugas meningkat drastis (misal **+100% / 2x lipat**). | Tambahan Stres dari semua sumber berlipat ganda; dilarang mengambil Istirahat. |
| **2** | **Pride** (*Kesombongan*) | `[ % ]` | Jika hanya fokus pada **1 Tugas tunggal** di meja, Progres & Pemahaman melonjak besar. | Tidak sudi memakai *Reroll* (Cari Ide Lain) dan menolak kumpul nekat 85%; penalti Stres jika tugas di meja > 1. |
| **3** | **Greed** (*Ketamakan*) | `[ % ]` | Ukuran tangan bertambah (misal **4–5 kartu**) dan perolehan Poin Pemahaman digandakan. | Setiap kartu yang tersisa tidak dimainkan di tangan pada akhir babak menyedot Energi / menambah Stres. |
| **4** | **Sloth** (*Kemalasan*) | `[ % ]` | Biaya Energi seluruh kartu teknik dipangkas drastis (misal **diskon -2 / 0 Energi**) & Istirahat 2x lebih pulih. | Perolehan Progres Pengerjaan melambat drastis (misal **-50%**). |
| **5** | **Gluttony** (*Kerakusan*) | `[ % ]` | Saat memainkan kartu, ikut melahap/menyerap bonus stat dari kartu lain atau memulihkan Energi/Joy secara rakus. | Biaya Energi ekstra atau membakar kartu yang dilahap ke *Discard Pile*. |
| **6** | **Envy** (*Iri Hati*) | `[ % ]` | Memberikan lonjakan progres/pemahaman besar saat mengerjakan tugas/matkul yang nilainya paling tertinggal. | Efisiensi anjlok drastis dan mengurangi Joy jika mengerjakan tugas yang progresnya sudah paling tinggi. |
| **7** | **Lust** (*Hasrat / Obsesi*) | `[ % ]` | Mengonversi poin **Joy** menjadi pengali Progres & Pemahaman yang sangat besar (+ bonus Joy tiap main kartu). | Menguras Energi di akhir babak dan memberikan penalti Stres berat jika berpindah target tugas di meja. |

### D. Area Tweak & Catatan Tambahan Rama (Untuk Diisi User)
- **Persentase Total Kemunculan Cover Topeng di Tangan**: `[Misal: 30% / 40% per kartu yang ditarik — Silakan isi...]`
- **Apakah Kartu yang Sama dengan Topeng yang Sedang Dipakai Memiliki Efek Tambahan?**: `[Silakan tulis di sini...]`
- **Catatan Revisi Efek 7 Sins**: `[Silakan ubah langsung pada tabel di atas atau tulis di bawah ini...]`
