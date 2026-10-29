# SPEC — Fitur Chat Helper & Academic Companion Duta Kampus Anna

**Kode Modul**: `FEAT-ANNA-CHAT`  
**Peran Dokumen**: Spesifikasi Arsitektur Sistem, Kontrak Data, & Rencana Eksekusi  
**Standar Arsitektur**: Offline-First, Zero-API LLM, Deterministic Intent-Scoring Engine, School Utility Aesthetic  
**Status**: DRAFT ARCHITECTURE (Ready for Review)

---

## 1. Latar Belakang & Tujuan (Objective)

Sebagai game simulasi intervensi psikologis prokrastinasi akademik dengan target mayoritas **mahasiswa non-gamer (usia 17–25 tahun)**, Jadwal-In! membutuhkan jembatan pendamping yang ramah, personal, dan mudah dipahami tanpa membaca buku manual tebal.

Fitur **Chat Duta Kampus Anna** dirancang sebagai asisten interaktif dwifungsi:
1. **In-Game Academic Helper**: Menjawab pertanyaan seputar mekanik permainan, rekomendasi kartu, penjelasan kondisi debuff (*Sleep Debt*, *Task Freeze*), dan strategi mengumpulkan skripsi (*Aturan 85%*).
2. **Casual Student Companion**: Teman mengobrol santai, mendengarkan keluhan stres kuliah, bercanda (*easter eggs*), dan menyapa dalam berbagai bahasa (*multilingual ambassador*).

---

## 2. Batasan Arsitektur & Prinsip Anti-Overengineering (Konstitusi Proyek)

> [!IMPORTANT]
> **Larangan Keras API LLM / Layanan Cloud Eksternal:**
> - Fitur ini **TIDAK menggunakan OpenAI, Claude, Gemini API, atau model AI berbayar/cloud**.
> - **Alasan Teknis & Filosofis**:
>   1. **Zero Cost & Offline-First**: Pemain dapat memainkan game sepenuhnya offline tanpa koneksi internet dan tanpa biaya tagihan token per klik.
>   2. **Zero Hallucination**: Seluruh formula, aturan stat, dan angka balancing harus 100% akurat sesuai *Google Sheets* master, bukan karangan AI generatif.
>   3. **Latensi Instan (<10 ms)**: Jawaban muncul seketika tanpa *loading indicator* berputar atau risiko *rate limit*.
>   4. **Privasi & Keamanan**: Tidak ada data pemain yang dikirim ke server pihak ketiga.

---

## 3. Arsitektur Algoritma: Deterministic Intent-Scoring Engine

Sistem chat bekerja menggunakan mesin pencocokan pola (*Pattern Matching & Intent Classifier*) murni di layer TypeScript (`src/engine/annaChatEngine.ts`):

```
[Input Teks Pemain]
        │
        ▼
[1. Text Preprocessor] ──> Lowercase, trim, buang tanda baca, lematisasi slang mahasiswa
        │                  (e.g., "gmn ngurangin stres?" -> ["gimana", "mengurangi", "stres"])
        ▼
[2. Intent Matcher]    ──> Scoring bobot kata kunci (Exact Match > Stem Match > Fuzzy)
        │                  + Pengecekan State Game (Main Menu vs Meja Belajar In-Game)
        ▼
[3. Context Injector]  ──> Menyisipkan data dinamis pemain (Nilai Energi, Joy, Stres, Hari ke-N)
        │
        ▼
[Output Pesan Anna]    ──> Teks Balasan + Variasi Pose (`kaget`, `semangat`, dll.) + Efek Manga + Quick Chips
```

### A. Komponen Preprocessor (Kamus Slang Kampus)
Menerjemahkan singkatan khas pesan teks mahasiswa ke kata dasar kanonik:
- `gmn`, `gmana`, `gimana`, `cara` $\rightarrow$ `METODE_BAGAIMANA`
- `capek`, `cape`, `letih`, `lelah`, `ngantuk` $\rightarrow$ `KONDISI_LELAH`
- `ta`, `skripsi`, `tugas akhir` $\rightarrow$ `TUGAS_AKHIR`
- `85`, `85%`, `clutch`, `nekat` $\rightarrow$ `ATURAN_85`
- `krs`, `jadwal`, `kuliah`, `bolos` $\rightarrow$ `PRESENSI_KULIAH`

### B. Algoritma Pembobotan (*Scoring Function*)
Setiap intent memiliki daftar kata kunci primer (bobot 3.0), kata kunci sekunder (bobot 1.5), dan pola regex wajib (bobot 5.0). Skor intent dihitung secara deterministik:
$$\text{Score}(I) = \sum_{w \in \text{Tokens}} \text{Weight}(w, I) + \text{Bonus}(\text{In-Game State})$$
Jika skor tertinggi melampaui ambang batas minimum ($\ge 3.0$), intent tersebut terpilih. Jika tidak ada yang cocok, sistem mengalir ke *Fallback Chit-Chat* yang ramah.

### C. Respons Kontekstual (*State-Aware Injection*)
Anna mengenali kondisi nyata pemain saat fitur chat dibuka di tengah permainan:
- Jika `stres >= 8`: Anna langsung menyarankan istirahat atau menggunakan kartu *Mindfulness*.
- Jika `energi <= 2`: Anna mengingatkan bahaya *begadang*.
- Jika sedang di Main Menu: Anna menawarkan panduan memulai semester baru.

---

## 4. Skema Kontrak Data (`src/data/annaChatCorpus.json`)

Data percakapan dipisahkan sepenuhnya ke dalam berkas JSON terstruktur sehingga mudah ditambahkan atau disinkronkan ke Google Sheets:

```json
{
  "intents": [
    {
      "intentId": "ASK_LOWER_STRESS",
      "category": "ACADEMIC_HELP",
      "primaryKeywords": ["stres", "stress", "panik", "burnout"],
      "secondaryKeywords": ["turun", "ngurangin", "banyak", "tinggi", "obatin"],
      "requiredContext": "ANY",
      "responses": [
        {
          "text": "Stresmu lagi tinggi ya? Coba ambil aksi Istirahat Sejenak atau mainkan kartu relaksasi seperti TEK_08 (Mindfulness). Jangan biarkan Stres tembus angka 10 selama 3 babak berturut-turut, bisa Drop Out lho!",
          "pose": "berpikir",
          "fx": "sweatdrop",
          "suggestedChips": ["Cara tidur nyenyak", "Apa itu Burnout?"]
        }
      ]
    },
    {
      "intentId": "ASK_85_RULE",
      "category": "GAME_MECHANIC",
      "primaryKeywords": ["85%", "85", "nekat", "kumpul"],
      "secondaryKeywords": ["skripsi", "tugas akhir", "aturan", "submit"],
      "responses": [
        {
          "text": "Aturan 85% itu penyelamat skripsi! Kalau progres Tugas Akhirmu sudah mencapai minimal 85% dan pemahaman mata kuliah sudah 100%, kamu bisa langsung mengumpulkannya tanpa harus menunggu progres 100%. Sangat ampuh pas deadline mepet!",
          "pose": "semangat",
          "fx": "sparkle",
          "suggestedChips": ["Syarat Tugas Akhir", "Kartu Clutch"]
        }
      ]
    },
    {
      "intentId": "CHIT_CHAT_LOVE",
      "category": "CASUAL",
      "primaryKeywords": ["pacar", "sayang", "suka", "cantik", "jodoh"],
      "responses": [
        {
          "text": "E-eh?! Fokus ke skripsimu dulu dong! Aku ini Duta Kampus yang ditugaskan membantumu lulus tepat waktu, bukan buat digombalin!",
          "pose": "marah lucu",
          "fx": "exclamation",
          "suggestedChips": ["Tips konsentrasi", "Maaf deh, lanjut belajar"]
        }
      ]
    }
  ],
  "fallbacks": [
    {
      "text": "Hmm, aku belum terlalu paham maksudmu nih. Tapi kalau kamu bingung soal kartu, stres, atau cara lulus skripsi, tanyakan saja ya!",
      "pose": "berpikir",
      "fx": "question",
      "suggestedChips": ["Gimana cara ngurangin stres?", "Jelaskan Aturan 85%", "Kartu terbaik apa?"]
    }
  ]
}
```

---

## 5. UI/UX Design: Student Notebook Chat Messenger

Menjaga konsistensi estetika **School Utility & Student Notebook** (`03-game-ui.md`):

```
┌─────────────────────────────────────────────────────────────┐
│ 📒 CATATAN KONSULTASI MAHASISWA — DUTA KAMPUS ANNA      [✕] │
├─────────────────────────────────────────────────────────────┤
│ [Sprite Mini Anna]                                          │
│ "Ada materi kuliah atau strategi KRS yang bikin bingung?"   │
│                                                             │
│   (Pemain) "Gimana cara ngurangin stres?"                   │
│                                                             │
│ [Sprite Mini Anna — Pose Berpikir]                          │
│ "Stresmu lagi tinggi ya? Coba ambil Istirahat Sejenak atau │
│  pakai teknik Mindfulness. Jangan biarkan tembus 10 ya!"   │
├─────────────────────────────────────────────────────────────┤
│ Rekomendasi Pertanyaan:                                     │
│ [💡 Aturan 85%]  [☕ Cara Rehat Efektif]  [📚 Rekomendasi Kartu]│
├─────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────┐ [KIRIM ↵] │
│ │ Ketik pertanyaanmu di sini...                │           │
│ └──────────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

### Karakteristik UI:
- **Material Kertas Binder Solid**: Latar dialog warna `#FAF6EE` dengan batas jahitan buku catatan cokelat tua solid `#8C6D53`.
- **Avatar Dinamis Anna**: Avatar kecil di sudut chat otomatis berganti ekspresi (`menyapa`, `kaget`, `marah lucu`, `percaya diri`, `ngantuk`) sesuai isi pesan yang sedang dikirim.
- **Quick-Chips Interaktif**: Tombol pintas pertanyaan instan untuk pemain yang malas mengetik di keyboard (ramah untuk non-gamer dan pengguna mobile/tablet).
- **Aksesibilitas Dua Arah**:
  - Di **Main Menu**: Tombol memo kecil di dekat Anna atau navbar.
  - Di **Meja Belajar (In-Game)**: Tombol *Buku Catatan Saku / Tanya Anna* di sudut meja tanpa mengganggu alur babak.

---

## 6. Rencana Tahapan Eksekusi Bertahap (Roadmap)

> **Catatan Pelaksanaan**: Dokumen ini dirancang sebagai acuan arsitektur. Eksekusi pengkodean akan dimulai hanya saat ada instruksi persetujuan spesifik.

1. **Tahap 1: Kurasi Corpus & Leksikon Pertanyaan (JSON)**
   - Menyusun 60–80 intent komprehensif mencakup:
     - 35 Kartu Teknik (kegunaan & riset nyatanya).
     - Mekanik Game (Energi, Joy, Stres, Beban Mental, Bolos, IPK, 10 Ending).
     - Obrolan Santai & Easter Eggs (gombalan, keluhan lelah, salam multibahasa).
2. **Tahap 2: Engine Matcher TS Murni (`src/engine/annaChatEngine.ts`)**
   - Implementasi tokenisasi, lematisasi kata kunci, dan scoring deterministik.
   - Vitest suite lengkap memastikan akurasi pencocokan intent $\ge 95\%$.
3. **Tahap 3: Komponen UI Messenger Kertas (`AnnaChatDrawer.tsx`)**
   - Komponen responsif 16:9 dengan *virtualized message list*, *quick chips*, dan transisi avatar ekspresi.
4. **Tahap 4: Integrasi Dua Titik (Main Menu & Meja Belajar)**
   - Menghubungkan state `useGameStore` agar chat tahu konteks stat saat pemain sedang aktif bermain.
