# SPEC: SISTEM EKSPANSI NARATIF & DIALOG 6 KARAKTER EXPERT (CHR-07 s.d. CHR-12)
## VISUAL NOVEL & RPG MAHASISWA "JADWAL-IN!"

> **Status:** APPROVED ARCHITECTURAL SPECIFICATION (`/architect`)  
> **Modul:** Narrative Engine, Visual Novel Branching, & State-Aware Story Dialogues  
> **Target Karakter:** Bhumi (`CHR-07`), Mahika (`CHR-08`), Rendra (`CHR-09`), Rasheed (`CHR-10`), Nindya (`CHR-11`), Pia (`CHR-12`)  
> **Acuan Arsitektur:** `GEMINI.md`, `01-architecture.md`, `02-naming-glossary.md`, `src/engine/story.ts`, `docs/LORE_DAN_DIALOG_6_KARAKTER_EXPERT_CHR07_CHR12.md`

---

## 1. RINGKASAN EKSEKUTIF & KEBUTUHAN SISTEM

Pemain membutuhkan sistem cerita visual novel yang mendalam untuk 6 karakter *Expert / Hard-Mode*, dengan standar arsitektur dan fleksibilitas varian yang setara atau melampaui 6 karakter dasar sebelumnya.

### Kebutuhan Utama (Mandatory Constraints):
1. **Multi-Varian Naratif (Minimal 2 Varian per Momen):** Setiap alur cerita tidak boleh kaku/statis. Jika pemain mengulang run (*replayability*), mereka disajikan dialog dan perspektif berbeda melalui resolusi RNG deterministik (`Varian A` dan `Varian B`).
2. **Transisi Chapter Berbasis 3 Kondisi Psikologis:** Transisi antarbabak (Ch 1→2, Ch 2→3, Ch 3→4) beradaptasi dinamis mengikuti 3 status kesehatan mental/akademik pemain:
   - **`Produktif`** (Energi tinggi, pemahaman/progres optimal, stres rendah).
   - **`Stabil`** (Keseimbangan ritme normal).
   - **`Kewalahan`** (Stres $\ge 8$ atau Beban Mental $\ge 6$).
   Setiap kondisi memiliki minimal 2 varian (`A` dan `B`).
3. **Epilog Ending Lengkap (10 Ending × 2 Varian):** Setiap pencapaian ending (`END_01` s.d. `END_10`) memiliki adegan narasi penutup personal untuk masing-masing karakter dengan minimal 2 varian dialog (`A` dan `B`).

---

## 2. VOLUME MATRIKS ADEGAN CERITA

| Kategori Adegan | Parameter & Percabangan | Total Adegan per Karakter | Total untuk 6 Karakter |
|---|---|---|---|
| **Prologue** | Awal Semester (Chapter 1) × 2 Varian (`A`, `B`) | 2 Adegan | **12 Adegan** |
| **Chapter Transition** | 3 Titik Transisi (Ch 1→2, 2→3, 3→4) × 3 Kondisi (`Produktif`, `Stabil`, `Kewalahan`) × 2 Varian (`A`, `B`) | 18 Adegan | **108 Adegan** |
| **Ending Epilogue** | 10 Ending (`END_01` s.d. `END_10`) × 2 Varian (`A`, `B`) | 20 Adegan | **120 Adegan** |
| **TOTAL KESELURUHAN** | — | **40 Adegan** | **240 Adegan** |

---

## 3. KONTRAK DATA & SKEMA DATABASE DIALOG

Skema database tersimpan di `copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv`, disinkronkan ke master Excel `COPYWRITING_MASTER_JADWALIN.xlsx`, dan diekstraksi ke runtime JSON `game/src/data/storyDialogue.json` (dan `storyDialogueExpert.json`).

### 3.1 Field Schema `StoryDialogueLine`
```ts
type StoryDialogueLine = {
  Story_Id: string        // ID Unik Adegan Varian (format: STR_xxx)
  Kategori: 'Prologue' | 'Chapter_Transition' | 'Ending_Epilogue'
  Character_Id: CharacterId // 'CHR-07' s.d. 'CHR-12' (atau 'ALL')
  Chapter: string         // '1', '2', '3', '4'
  Kondisi_Pemicu: string  // 'Awal' | 'Produktif' | 'Stabil' | 'Kewalahan' | 'END_01'...'END_10'
  Urutan_Dialog: number   // 1, 2, 3...
  Nama_Pembicara: string  // Nama tokoh (mis. 'Bhumi', 'Raden', 'Narator')
  Posisi_Sprite: 'Left' | 'Center' | 'Right' | 'None'
  Ekspresi_Sprite: string // Nama ekspresi sprite resmi
  Teks_Dialog: string     // Kalimat mahasiswa natural ramah non-gamer
  Catatan_Konteks: string // Petunjuk suasana & beat emosional
}
```

### 3.2 Aturan Penamaan ID Adegan (`Story_Id` Convention)
- **Prologue:** `STR_PRO_{charNum}_A` & `STR_PRO_{charNum}_B` (mis. `STR_PRO_07_A`).
- **Chapter Transition:** `STR_CH{ch}_{charNum}_{KOND}_{VAR}`
  - Contoh: `STR_CH1_07_PROD_A`, `STR_CH1_07_KEWAL_B`, `STR_CH2_09_STABIL_A`.
  - Format kode kondisi: `PROD` (Produktif), `STABIL` (Stabil), `KEWAL` (Kewalahan).
- **Ending Epilogue:** `STR_END_{endNum}_EPI_CHR{charNum}_{VAR}`
  - Contoh: `STR_END_01_EPI_CHR07_A`, `STR_END_07_EPI_CHR09_B`.

### 3.3 Batasan Ekspresi & Aset Karakter
- **Karakter Expert (`CHR-07` s.d. `CHR-12`):**
  Menggunakan 5 ekspresi standar (`Biasa`, `Fokus`, `Lelah`, `Panik`, `Senang`) + 1 ekspresi khas:
  - Bhumi: `Getir`
  - Mahika: `Code_Blue`
  - Rendra: `Sinis`
  - Rasheed: `Bangga`
  - Nindya: `Tertekan`
  - Pia: `Malu`
- **Karakter Lawan Bicara (Teman Lama `CHR-01` s.d. `CHR-06` & NPC):**
  Hanya menggunakan ekspresi yang sudah tersedia (Raden, Nirmala, Fabian, Divan, Sheva, Celyn), tanpa menambah dependensi aset baru.

---

## 4. MATRIKS ARSITEKTUR NARATIF PER KARAKTER

Setiap karakter dirancang memiliki benang merah psikologis yang konsisten dari awal perkuliahan hingga epilog:

### 4.1 CHR-07: Bhumi Pradipta (Fakultas Psikologi)
*Tema Inti: Luka Perundungan Masa Kecil, Topeng Senyum Palsu, Represi Emosi, & Kerentanan.*  
*Mitra Cerita Kunci: Raden (`CHR-01`) & Dimas (Teman).*

```
[Prologue A: Duduk di bawah beringin & merapikan berkas konseling bersama Raden]
[Prologue B: Sendirian menyeduh kopi saset dingin, mengamati mahasiswa baru dari kejauhan]

--- Transisi Chapter 1 (Selesai Hari ke-4) ---
- Produktif (A: Analisis jurnal lancar; B: Menjadi pendengar suportif kelompok)
- Stabil (A: Ritme harian teratur; B: Membaca buku terapi kognitif di perpustakaan)
- Kewalahan (A: Tremor di balik senyum saat dimintai tolong; B: Mengabaikan pesan grup karena sesak)

--- Transisi Chapter 2 (Selesai Hari ke-8) ---
- Produktif (A: Menemukan teknik regulasi emosi baru; B: Membantu Raden mengurai kepanikan kepanitiaan)
- Stabil (A: Belajar mandiri di sudut kosan; B: Berjalan sore di taman rektorat menenangkan pikiran)
- Kewalahan (A: Flashback perundungan SMP saat ditagih tugas; B: Menahan air mata di toilet kampus)

--- Transisi Chapter 3 (Selesai Hari ke-12) ---
- Produktif (A: Draft skripsi mengalir dalam flow state; B: Diskusi tajam bersama dosen pembimbing)
- Stabil (A: Mengunci jadwal revisi terakhir; B: Merapikan data sampel psikometrika)
- Kewalahan (A: Breakdown akumulasi beban; Raden datang memaksa Bhumi istirahat; B: Topeng tenang runtuh di selasar)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Lulus Cum Laude & tersenyum lepas tanpa beban masa lalu; B: Merayakan kelulusan bersama Raden dengan hati tulus)
- END_02 (A: Nilai sempurna tapi hampa, menyadari pembuktian ke orang tua tak ada ujungnya; B: Menatap ijazah dengan sepi)
- END_03 (A: Harmoni seimbang, berani berkata "tidak" pada tuntutan yang melampaui batas; B: Ngopi santai bersama Raden)
- END_04 (A: Lulus standar, menerima bahwa dirinya manusia biasa yang boleh lelah; B: Menutup semester dengan tenang)
- END_05 (A: Kumpul nekat 85%, berani merelakan ketidaksempurnaan; B: Melepaskan draf tugas dengan helaan napas lega)
- END_06 (A: Lulus tertatih, bersyukur masih bisa bangkit kembali; B: Tersenyum getir menatap transkrip)
- END_07 (A: Tumbang di bangsal RS karena menolak istirahat; Raden menunggu cemas; B: Tubuh menyerah pada represi mental)
- END_08 (A: Mati rasa total, mengurung diri di kamar kos gelap; B: Menatap dinding kamar tanpa motivasi)
- END_09 (A: Terjegal presensi karena ketakutan bertemu orang; B: Surat peringatan drop-out di meja belajar)
- END_10 (A: Draf skripsi terbengkalai, semester berakhir tanpa penyelesaian; B: Duduk termangu di depan laptop mati)
```

---

### 4.2 CHR-08: Mahika Danastri (Pendidikan Dokter)
*Tema Inti: Kerapuhan Fisik Bawaan, Kecemasan Somatik, Rotasi Bangsal RS, & Ruang Aman.*  
*Mitra Cerita Kunci: Nirmala (`CHR-02`), Raden (`CHR-01`), & Dokter Jaga.*

```
[Prologue A: Terhuyung di lorong RS Pendidikan, dibantu Raden mengambil dispensasi]
[Prologue B: Hening selasar FIB minum teh melati hangat bersama Nirmala tanpa tuntutan]

--- Transisi Chapter 1 ---
- Produktif (A: Hafalan anatomi lancar; B: Berhasil menyusun laporan praktikum biokimia)
- Stabil (A: Rutinitas minum obat tepat waktu; B: Belajar mandiri di perpustakaan ber-AC)
- Kewalahan (A: Tremor jari tangan memegang pinset bedah; B: Mual karena kelelahan membaca kadaver)

--- Transisi Chapter 2 ---
- Produktif (A: Diagnosa simulasi OSCE tepat sasaran; B: Nirmala memuji ketelitian klinisnya)
- Stabil (A: Membagi porsi istirahat dan jaga bangsal; B: Membaca buku pedoman terapi)
- Kewalahan (A: Serangan panik di ruang loker stase bangsal; B: Relaps kecemasan malam hari)

--- Transisi Chapter 3 ---
- Produktif (A: Memimpin simulasi triage kegawatdaruratan; B: Mendapat apresiasi dokter spesialis)
- Stabil (A: Mempersiapkan lembar ujian keterampilan klinis; B: Istirahat teratur bersama Nirmala)
- Kewalahan (A: Alarm Code Blue berbunyi kencang, membeku dalam disosiasi; B: Tremor hebat memegang stetoskop)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Lulus OSCE klinis sempurna, membuktikan kelemahan fisik bisa diatasi; B: Pelukan haru Nirmala & Raden)
- END_02 (A: Lulus nilai tertinggi namun tubuh ambruk di ruang jaga; B: Mengorbankan kesehatan demi predikat)
- END_03 (A: Keseimbangan hidup tercapai, mengenali sinyal tubuh sebelum kolaps; B: Menikmati secangkir teh bersama Nirmala)
- END_04 (A: Lolos evaluasi dokter muda secara realistis; B: Bersyukur bisa menyelesaikan rotasi)
- END_05 (A: Submit laporan stase menit-menit akhir dengan tangan gemetar; B: Lolos batas minimal nekat)
- END_06 (A: Lulus pas-pasan setelah berulang kali sakit; B: Tersenyum haru memakai snelli putih)
- END_07 (A: Kolaps di bangsal darurat, dilarikan ke ICU; B: Batas biologis tubuh jebol total)
- END_08 (A: Depresi klinis berat, menarik diri dari pergaulan kampus; B: Mengabaikan panggilan pembimbing)
- END_09 (A: Kehabisan kuota izin sakit, terpaksa cuti akademik; B: Menangis di ruang administrasi FK)
- END_10 (A: Portofolio kasus klinis tidak terkejar tenggat; B: Menatap jas dokter yang tergantung lesu)
```

---

### 4.3 CHR-09: Rendra Mahesa (Ilmu Hukum)
*Tema Inti: Kemunafikan Kekuasaan, Uang Haram Keluarga, Taruhan Berbahaya, & Rivalitas.*  
*Mitra Cerita Kunci: Fabian (`CHR-04`) & Dosen Penguji Peradilan.*

```
[Prologue A: Berdebat sengit di kantin FH saling menyindir integritas bersama Fabian]
[Prologue B: Berdiri di balkon lantai atas menatap kampus, membalik koin perak taruhan]

--- Transisi Chapter 1 ---
- Produktif (A: Menguasai berkas yurisprudensi perdata; B: Memenangkan latihan debat kelas)
- Stabil (A: Menyusun telaah pasal hukum pidana; B: Membaca berkas sengketa konstitusi)
- Kewalahan (A: Tekanan telepon keluarga pejabat korup; B: Mulai bertaruh nekat di sela tugas)

--- Transisi Chapter 2 ---
- Produktif (A: Menemukan celah taktis dalam dakwaan hukum; B: Fabian terpaksa mengakui kecerdasan Rendra)
- Stabil (A: Latihan orasi moot court bersama rekan tim; B: Merapikan bukti dan berkas saksi)
- Kewalahan (A: Dikejar tenggat sidang semu di tengah malam; B: Keraguan moral atas privilese kotor keluarga)

--- Transisi Chapter 3 ---
- Produktif (A: Puncak performa retorika di ruang sidang; B: Mengunci argumen lawan tanpa cela)
- Stabil (A: Finalisasi replik dan duplik peradilan; B: Mengatur strategi bersama tim hukum)
- Kewalahan (A: Malam The Court yang berbahaya; Fabian menantang Rendra bertanding jujur; B: Hampir terjebak taktik kotor)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Memenangkan moot court dengan integritas murni tanpa suap; Fabian tersenyum respek; B: Membuktikan dirinya bisa bersih)
- END_02 (A: Menang mutlak namun dengan jalan pintas manipulatif; Fabian memandang kecewa; B: Kehampaan moral di puncak)
- END_03 (A: Menemukan makna keadilan yang manusiawi; B: Berjabat tangan hangat dengan Fabian di gerbang FH)
- END_04 (A: Lulus sebagai praktisi hukum realistis; B: Memilih jalan profesional tanpa drama)
- END_05 (A: Membalikkan keadaan di menit terakhir lewat bukti darurat; B: Kemenangan nekat di hadapan majelis)
- END_06 (A: Putusan lulus yang pas-pasan; B: Merenungi kesalahan taktik di ruang sidang)
- END_07 (A: Tumbang stres karena permainan risiko tinggi malam hari; B: Kartu taruhannya runtuh membebani mental)
- END_08 (A: Muak pada sistem hukum, kehilangan keyakinan moral; B: Menatap buku undang-undang dengan sinis)
- END_09 (A: Didiskualifikasi karena bolos sidang wajib; B: Nama tercoret dari daftar perkara)
- END_10 (A: Berkas pembelaan tidak selesai dirumuskan; B: Sidang ditutup tanpa kehadiran berkas perkara)
```

---

### 4.4 CHR-10: Rasheed Al-Haq (Robotika & Kecerdasan Buatan)
*Tema Inti: Kesepian Anak Panti Asuhan, Kepercayaan pada Algoritma, Sahabat Robot "Rascal", & Kemanusiaan.*  
*Mitra Cerita Kunci: Divan (`CHR-05`) & Robot Rascal.*

```
[Prologue A: Menguji motor servo Rascal di lab FTI, disapa hangat dan dibawakan bekal oleh Divan]
[Prologue B: Kenangan malam sunyi di panti asuhan membongkar CPU bekas demi mencari teman bicara]

--- Transisi Chapter 1 ---
- Produktif (A: Kompilasi kode AI berjalan 0 error; B: Rascal merespons perintah suara dengan akurat)
- Stabil (A: Kalibrasi sensor ultrasonik di meja kerja; B: Divan mampir mengecek asupan makanan Rasheed)
- Kewalahan (A: Server lokal overheat; B: Pusing begadang 36 jam membaca dokumentasi neural network)

--- Transisi Chapter 2 ---
- Produktif (A: Navigasi otonom Rascal berhasil melewati rintangan; B: Divan ikut bersorak gembira)
- Stabil (A: Optimasi efisiensi memori robot; B: Mengganti kabel servo yang aus)
- Kewalahan (A: Korsleting mikrokontroler memicu kepanikan; B: Khawatir Rascal rusak permanen)

--- Transisi Chapter 3 ---
- Produktif (A: Model deteksi objek AI bekerja instan; B: Rascal mengikuti langkah kaki Rasheed)
- Stabil (A: Uji coba kelayakan prototipe di lapangan kampus; B: Membimbing adik tingkat di lab)
- Kewalahan (A: Catastrophic crash sistem saat simulasi akhir; Divan menenangkan Rasheed; B: Menangis memeluk Rascal)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Demonstrasi robotika sukses spektakuler; Rascal melompat gembira di samping Divan; B: Merasakan kehangatan keluarga sejati)
- END_02 (A: Robot sempurna namun tubuh Rasheed ambruk kelelahan; B: Prestasi sains yang dibayar mahal dengan isolasi)
- END_03 (A: Menyeimbangkan coding dan sosialisasi; Rascal akrab bermain dengan Divan; B: Menikmati sore di taman kampus)
- END_04 (A: Prototipe lulus uji coba standar; B: Puas dengan pencapaian yang realistis)
- END_05 (A: Patch darurat detik-detik sebelum juri menilai; Rascal menyala tepat waktu; B: Sensasi kemenangan teknis nekat)
- END_06 (A: Robot bergerak tertatih namun berhasil menyelesaikan rute; B: Bersyukur lolos batas minimum)
- END_07 (A: Komputasi berlebihan memicu korsleting total dan fisik tumbang; B: Terkapar di meja solder lab)
- END_08 (A: Menyerah pada error kode, menarik diri ke kamar gelap; B: Rascal menatap majikannya yang termenung)
- END_09 (A: Terjegal presensi karena lupa waktu di ruang server; B: Peringatan akademik di akun mahasiswa)
- END_10 (A: Prototipe gagal dirakit tepat waktu di hari ke-16; B: Komponen robot terbengkalai di meja bengkel)
```

---

### 4.5 CHR-11: Nindya Pramesti (Arsitektur)
*Tema Inti: Pembuktian Terhadap Keluarga Besar STEM, Ekspektasi Tinggi, Ketahanan Studio, & Kerapuhan Batin.*  
*Mitra Cerita Kunci: Nirmala (`CHR-02`), Dosen Pengampu Studio, & Teman Studio.*

```
[Prologue A: Memotong balsa di studio arsitektur sampai larut, berdebat tentang presisi struktur]
[Prologue B: Menerima telepon keluarga besar yang dingin meremehkan jurusan seni arsitektur]

--- Transisi Chapter 1 ---
- Produktif (A: Konsep denah tapak disetujui dosen; B: Tangan cekatan merakit modul awal)
- Stabil (A: Rutinitas drafting skala A0; B: Membagi waktu antara mata kuliah teori dan studio)
- Kewalahan (A: Penggaris T patah karena stres; B: Mata panda kelelahan begadang di studio)

--- Transisi Chapter 2 ---
- Produktif (A: Maket massa bangunan berdiri kokoh; B: Dosen memuji integritas strukturalnya)
- Stabil (A: Menghitung beban struktur dan pencahayaan alami; B: Diskusi teknis bersama asisten dosen)
- Kewalahan (A: Lembaran asistensi dicoret merah dosen; B: Menahan air mata harga diri di depan teman studio)

--- Transisi Chapter 3 ---
- Produktif (A: Perakitan maket akrilik akhir berjalan mulus; B: Nirmala membawakan bekal makan malam ke studio)
- Stabil (A: Memasang lampu LED mini pada maket; B: Menata lembar presentasi arsitektur)
- Kewalahan (A: Maket retak terbentur sesaat sebelum asistensi; Nirmala memeluk dan menenangkannya; B: Tekanan keluarga memuncak)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Pameran maket terbaik, keluarga besar terdiam mengakui prestasinya; Nirmala bertepuk tangan bangga; B: Kemenangan pembuktian diri)
- END_02 (A: Meraih nilai tertinggi namun tangan kapalan dan batin hancur; B: Pujian dosen yang terasa dingin)
- END_03 (A: Maket selesai dengan seimbang tanpa merusak kesehatan; ngobrol santai bersama Nirmala; B: Menikmati udara segar luar studio)
- END_04 (A: Desain fungsional lulus uji kelayakan; B: Menerima kenyataan tanpa harus menyiksa diri)
- END_05 (A: Lem balsa masih basah saat dinilai, nekat mengumpulkan di detik akhir; B: Kelegaan ekstrem setelah ketegangan)
- END_06 (A: Maket selesai seadanya namun tetap lulus sidang; B: Menghela napas panjang di depan panel dosen)
- END_07 (A: Tumbang di lantai studio di tengah serpihan kayu balsa; B: Tubuh kaku akibat begadang 4 hari berturut-turut)
- END_08 (A: Menghancurkan draf gambar karena merasa tak pernah cukup baik; B: Meninggalkan studio dengan langkah hampa)
- END_09 (A: Dicoret dari mata kuliah studio karena gagal memenuhi syarat presensi; B: Menatap pintu studio yang terkunci)
- END_10 (A: Maket tidak selesai tepat waktu, semester harus diulang; B: Duduk termenung memegang cutter tumpul)
```

---

### 4.6 CHR-12: Pia / Olivia Maharani (Kimia Murni)
*Tema Inti: Keceriaan Anak Bungsu, Eksplorasi Reagen Lab, Menolak Dianggap Remeh, & Romansa Manis FMIPA.*  
*Mitra Cerita Kunci: Sheva (`CHR-06`), Celyn (`CHR-03`), & Teman Lab.*

```
[Prologue A: Percobaan lab meletup busa warna-warni; Celyn heboh dan Sheva menyindir dingin dari pojok lab]
[Prologue B: Minum boba santai bareng Celyn, curhat ingin diakui sebagai peneliti dewasa dan membicarakan Sheva]

--- Transisi Chapter 1 ---
- Produktif (A: Reaksi titrasi menghasilkan warna ungu sempurna; B: Celyn memuji ketelitian estetik Pia)
- Stabil (A: Menimbang kristal reagen dengan neraca analitik; B: Menyusun laporan praktikum kimia anorganik)
- Kewalahan (A: Tabung reaksi pecah karena terburu-buru; B: Pusing menghitung stoikiometri larutan)

--- Transisi Chapter 2 ---
- Produktif (A: Menemukan rasio katalis yang mempercepat laju reaksi; B: Sheva diam-diam melirik kagum di depan layar komputasi)
- Stabil (A: Memanaskan larutan di atas penangas air; B: Membersihkan buret dan pipet volume bersama teman)
- Kewalahan (A: Reagen tidak kunjung bereaksi, merasa dianggap anak kecil yang tak mampu; B: Cemas menjelang ujian responsi lab)

--- Transisi Chapter 3 ---
- Produktif (A: Sintesis senyawa kimia berhasil kristalisasi; B: Sheva membagikan catatan algoritma bantuannya)
- Stabil (A: Spektrofotometri menunjukkan absorbansi ideal; B: Mengeringkan endapan dalam desikator)
- Kewalahan (A: Eksperimen gagal di larut malam; Sheva menemaninya lembur dan Pia tersipu malu; B: Bimbang antara tertawa atau menangis)

--- Epilog Ending (END_01 s.d. END_10) ---
- END_01 (A: Hasil riset kimia memukau dosen; Sheva tersenyum tulus dan Celyn memeluknya girang; B: Reaksi cinta & akademik tuntas gemilang)
- END_02 (A: Penelitian selesai dengan nilai sempurna namun kelelahan mencium aroma asam lab; B: Mengorbankan keceriaan demi reputasi)
- END_03 (A: Menikmati perkuliahan kimia dengan tawa bersama sahabat; ngobrol akrab bersama Sheva; B: Harmoni persahabatan kampus yang manis)
- END_04 (A: Lulus praktikum dan ujian teori secara stabil; B: Puas dengan proses belajar yang wajar)
- END_05 (A: Reagen bereaksi di detik terakhir sebelum bel praktikum berbunyi; B: Tawa heboh merayakan keberuntungan nekat)
- END_06 (A: Nilai pas-pasan setelah beberapa kali remedial larutan; B: Tetap ceria tersenyum memegang jas lab)
- END_07 (A: Terpapar uap kimia karena kelelahan ekstrim, dilarikan ke poliklinik; B: Tubuh ambruk akibat memaksakan diri di lab)
- END_08 (A: Kehilangan binar mata, laboratorium terasa kelabu dan sunyi; B: Duduk murung menatap erlenmeyer kosong)
- END_09 (A: Tidak boleh ikut ujian akhir karena terlambat absen praktikum; B: Menatap papan pengumuman dengan mata berkaca-kaca)
- END_10 (A: Sampel penelitian rusak dan tidak sempat disintesis ulang; B: Semester berakhir tanpa laporan praktikum tuntas)
```

---

## 5. RENCANA IMPLEMENTASI STEP-BY-STEP (`tasks/plan.md`)

Karena volume penulisan mencapai **240 adegan (ratusan baris teks cerita)**, implementasi akan dieksekusi secara modular bertahap (vertical slice) agar data terstruktur rapi dan tidak merusak integritas database yang sudah ada:

- **Fase 1 (Arsitektur & Template):** Pembentukan format tabel `copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv` dan pembaruan `types.ts` jika diperlukan.
- **Fase 2 (Drafting Dialog Prologue & Transisi Chapter):**
  - Batch 2A: CHR-07 Bhumi & CHR-08 Mahika (Prologue + 18 Transisi).
  - Batch 2B: CHR-09 Rendra & CHR-10 Rasheed (Prologue + 18 Transisi).
  - Batch 2C: CHR-11 Nindya & CHR-12 Pia (Prologue + 18 Transisi).
- **Fase 3 (Drafting Dialog Ending Epilogue):**
  - Batch 3A: 20 Adegan Epilog untuk CHR-07 & CHR-08.
  - Batch 3B: 20 Adegan Epilog untuk CHR-09 & CHR-10.
  - Batch 3C: 20 Adegan Epilog untuk CHR-11 & CHR-12.
- **Fase 4 (Sinkronisasi Database & Engine):** Ekstraksi CSV ke `storyDialogueExpert.json`, penggabungan ke `storyDialogue.json`, dan update master Excel/Google Sheets.
- **Fase 5 (Verifikasi & Pengujian Engine):** Eksekusi unit test `story.test.ts` (memastikan semua Story_Id baru ter-resolve secara deterministik oleh RNG dan tidak menghasilkan array kosong).

---
*Dokumen ini siap ditindaklanjuti untuk penulisan naskah dialog lengkap pada file spreadsheet dan CSV.*
