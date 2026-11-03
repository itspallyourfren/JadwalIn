# SPESIFIKASI ARSITEKTUR: EKSPANSI MODAL KATALOG IN-GAME
## Modul: Kompendium Ragam Istirahat & Dilema Event Kampus

**Status:** Proposed / Ready for Review  
**Role:** Principal Software Architect & Product Lead (`/architect`)  
**Target File Code Limit:** < 750 baris per file (Prinsip YAGNI & Arsitektur Kohesif)  
**Komponen Utama:** `DeckViewerModal.tsx`, `RestCatalogView.tsx`, `CampusEventCatalogView.tsx`  
**Sumber Kebenaran Data:** `src/data/istirahat.json` (12 Entri) & `src/data/event_kampus.json` (20 Entri)  

---

## 1. Executive Summary & Problem Statement

### 1.1 Latar Belakang
Pada gameplay *Jadwal-In!*, pemain (terutama mahasiswa non-gamer) sering menghadapi keputusan penting saat memilih aksi **Istirahat Sejenak** (`ACT_02`) dan ketika menghadapi **Dilema Event Kampus** (`EVT_01`–`EVT_20`).
- Saat ini, modal kartu in-game (`DeckViewerModal`, shortcut: `D`) hanya menampilkan kartu dek aktif (`Semua`, `Tumpukan`, `Tangan`, `Dipakai`, `Sekali Pakai`), katalog 35 teknik game, dan 33 teori dunia nyata.
- Pemain **tidak memiliki media in-game untuk meninjau opsi-opsi istirahat apa saja yang mungkin muncul** (mis. peluang `Power Nap` di Siang hari, risiko tidur kebablasan `IST_03`, efek `Doomscrolling`, bonus pemulihan `Tidur Nyenyak`).
- Pemain juga **tidak dapat meninjau katalog event kampus** beserta komparasi mendalam antara konsekuensi **Pilihan A** dan **Pilihan B** (stat delta Energi, Joy, Stres, Pemahaman, Progres Tugas, scope target, serta durasi Buff/Debuff).

### 1.2 Tujuan Proyek (Objectives)
1. **Transparansi Keputusan Akademik**: Menyediakan katalog ensiklopedia visual di dalam modal kartu in-game (`DeckViewerModal`) agar pemain dapat mempelajari seluruh 12 ragam istirahat dan 20 event kampus kapan saja (saat giliran berjalan maupun dari Menu Utama).
2. **Diferensiasi Kartu Teknik (Nyata vs Fiksi Karakter/Game)**: Membedakan secara tegas dan eksplisit antara **33 Kartu Teknik Ilmiah Nyata** (metode belajar & manajemen waktu berbasis sains) dan **5 Kartu Fiksi RPG / Eksklusif Karakter** (`TEK_23` Fabian, `TEK_24` SKS, `TEK_36` Bhumi, `TEK_37` Mahika, `TEK_38` Rendra), agar pemain tidak bingung dan tidak tercampur aduk.
3. **Komparasi Dilema Dual-Choice**: Memvisualisasikan perbandingan komparatif Pilihan A vs Pilihan B pada setiap event kampus dengan gaya lembaran memo binder/catatan mahasiswa (*student notebook aesthetic*), lengkap dengan pikiran batin (*thought*), dampak stat, dan buff/debuff.
4. **Zero Impact on Runtime Integrity**: Kompendium ini bersifat *pure informational / reference view* (read-only), tidak memutasi state aktif game saat dibuka/ditutup, dan menggunakan data JSON master tanpa modifikasi skema sheet.
5. **Kepatuhan Arsitektur & YAGNI**: Memisahkan antarmuka katalog menjadi komponen terpisah yang rapi (`TechniqueCatalogView.tsx`, `RestCatalogView.tsx`, dan `CampusEventCatalogView.tsx`) agar `DeckViewerModal.tsx` tetap ramping di kisaran ~250–350 baris (jauh di bawah batas *hard ceiling* 750 baris).

---

## 2. Kebutuhan Fungsional (Functional Requirements)

### 2.1 Tab Navigation pada Modal Kartu (`DeckViewerModal`)
1. **Perluasan Tipe Tab (`TabType`)**:
   ```ts
   export type TabType =
     | 'ALL'
     | 'DRAW'
     | 'HAND'
     | 'DISCARD'
     | 'EXHAUST'
     | 'CATALOG'
     | 'REST_CATALOG'    // TAB BARU: Ragam Istirahat
     | 'EVENT_CATALOG'   // TAB BARU: Dilema Event Kampus
     | 'REAL_WORLD';
   ```
2. **Struktur Tab Bar yang Ergonomis**:
   - Tab dek pemain (`Semua`, `Tumpukan`, `Tangan`, `Dipakai`, `Sekali Pakai`) tetap berada di sisi kiri (hanya muncul jika memiliki dek aktif di in-game).
   - Tab kompendium/ensiklopedia:
     - `Katalog 35 Teknik`
     - `☕ Ragam Istirahat (12)`
     - `🏛️ Dilema Kampus (20)`
     - `🔬 Sains & Teori (33)`
   - Tab selector mendukung *horizontal swipe/scroll* halus (`overflow-x-auto`) dengan badge jumlah entri yang jelas.

### 2.2 Komponen `RestCatalogView.tsx` (Katalog Ragam Istirahat)
1. **Sumber Data**: `src/data/istirahat.json` (12 entri `IST_01` s.d. `IST_12`, tipe `RestData`).
2. **Filter & Sortir**:
   - Filter Kategori Probabilitas / Rarity: `Semua` | `Tinggi` (35%) | `Sedang` (20%) | `Rendah` (10%).
   - Indikator Sinergi Waktu: Tag khusus untuk aksi yang memiliki efek sinergi waktu (`Waktu Siang` untuk `IST_01`, `Waktu Malam` untuk `IST_02` & `IST_07`, dsb.).
3. **Master-Detail Layout (Desktop 16:9)**:
   - **Kolom Kiri (Master Grid)**: Grid kartu/memo interaktif 12 aksi istirahat. Setiap memo menampilkan:
     - Nama Aksi Istirahat (mis. `Power Nap`, `Tidur Nyenyak`, `Doomscrolling`).
     - Badge Rarity solid tanpa glow.
     - Ringkasan cepat delta stat vital (⚡ Energi, 😊 Joy, 💥 Stres, 📖 Pemahaman).
     - State terpilih (*active card border*).
   - **Kolom Kanan (Detail Sheet Inspection)**:
     - Header memo dengan nomor indeks dan nama aksi.
     - Penjelasan santai (*flavor description* dari JSON).
     - **Tabel / Grid Stat Vital Berwarna Standar**:
       - ⚡ Energi (`+` / `-`)
       - 😊 Joy (`+` / `-`)
       - 💥 Stres (`+` / `-`)
       - 📖 Pemahaman materi (`+`)
     - **Kotak Efek Khusus & Kondisi Waktu**:
       - Rincian mekanik khusus (misal "Jika terjadi pada babak Siang...", "Karakter terbangun dalam keadaan panik; melewati 1 babak...").
     - **Catatan Peluang & Strategi**: Rekomendasi ramah mahasiswa kapan waktu terbaik mengambil istirahat tersebut.

### 2.3 Komponen `CampusEventCatalogView.tsx` (Katalog Dilema Event Kampus)
1. **Sumber Data**: `src/data/event_kampus.json` (20 entri `EVT_01` s.d. `EVT_20`, tipe `CampusEventData`).
2. **Filter & Navigasi**:
   - Filter Chapter: `Semua Chapter` | `Chapter 1` | `Chapter 2` | `Chapter 3` | `Chapter 4`.
   - Filter Waktu Pemicu: `Semua Waktu` | `Bebas` | `Pagi` | `Siang` | `Sore` | `Malam`.
   - Search bar sederhana berdasarkan judul event atau topik dilema.
3. **Master-Detail Layout (Split Screen)**:
   - **Sisi Kiri (Event List / Cards)**:
     - Daftar 20 event kampus dengan kartu memo binder bernomor urut ramah awam (`Event 1` s.d. `Event 20`).
     - Judul event (mis. *"Jurus Kilat Prompt AI vs Riset Mandiri"*, *"Turu Nyenyak vs Kebut Semalam"*).
     - Badge waktu pemicu dan chapter.
     - Klik untuk memilih event aktif.
   - **Sisi Kanan (Deep Dilemma Dossier & Comparator)**:
     - **Header**: Judul event, badge ketersediaan chapter, dan waktu pemicu.
     - **Narasi Situasi Kampus**: Blok kutipan situasi cerita yang menguji manajemen waktu mahasiswa.
     - **Komparator Pilihan A vs Pilihan B (Side-by-Side Dual Notebook)**:
       - Mengadopsi visual memo seperti `CampusEventModal` (Aksen Kopi/Amber Tan untuk A, Slate Cedar Tan untuk B, aksen washi tape & klip).
       - **Rincian Opsi A**:
         - Label/Nama Pilihan: `choiceA.label`
         - Suara Hati / Pertimbangan: `choiceA.thought`
         - Matriks Dampak Stat:
           - ⚡ Energi: `choiceA.energy`
           - 😊 Joy: `choiceA.joy`
           - 💥 Stres: `choiceA.stress`
           - 📖 Pemahaman: `choiceA.understanding`
           - 📈 Progres Tugas: `choiceA.progress`
         - Sasaran Tugas: `choiceA.targetScope` (mis. "Khusus Tugas Besar", "Acak (Semua Tugas Aktif)")
         - Kondisi Khusus / Status: `choiceA.specialStatus` (diformat dalam card khusus dengan penekanan durasi babak).
       - **Rincian Opsi B**:
         - Label/Nama Pilihan: `choiceB.label`
         - Suara Hati / Pertimbangan: `choiceB.thought`
         - Matriks Dampak Stat: ⚡ Energi, 😊 Joy, 💥 Stres, 📖 Pemahaman, 📈 Progres Tugas
         - Sasaran Tugas: `choiceB.targetScope`
         - Kondisi Khusus / Status: `choiceB.specialStatus`

### 2.4 Pemisahan & Diferensiasi Kartu Teknik (TechniqueCatalogView.tsx)
1. **Masalah & Solusi**:
   - Sebelumnya, seluruh 38 kartu teknik di tab CATALOG tercampur baur tanpa pembeda yang jelas apakah kartu tersebut merupakan metode manajemen waktu ilmiah di dunia nyata atau kartu fiksi khusus mekanik RPG game.
   - Solusi: Sediakan filter kategori dan visual badging pembeda yang tegas dan tidak membingungkan.
2. **Kategori Segmentasi Kartu**:
   - **Kelompok A: 33 Kartu Teknik Ilmiah Nyata** (`TEK_01`–`TEK_22`, `TEK_25`–`TEK_35`):
     - Basis: Riset kognitif empiris, psikologi, dan manajemen waktu ilmiah (tercantum di `teknik_realita.json`).
     - Badge Kartu: `📘 TEKNIK NYATA` / `🔬 ILMIAH` (Border & aksen: `#2D6A4F` Hijau Hutan Akademik).
     - Rincian Sheet: Menyertakan nama tokoh pencetus (*creator*) dan shortcut tombol *"Lihat Teori Sains Lengkap ↗"*.
   - **Kelompok B: 5 Kartu Fiksi Karakter & Mekanik Khusus Permainan** (`EXCLUSIVE_TECHNIQUE_IDS`):
     - `TEK_23`: *Side Hustle* (Eksklusif Karakter Fabian `CHR-04` — Jualan & Usaha Mahasiswa)
     - `TEK_24`: *Sistem Kebut Semalam / SKS* (Mekanik Darurat Game Mahasiswa — Babak Akhir)
     - `TEK_36`: *Adapt* (Eksklusif Karakter Bhumi `CHR-07` — Skenario Darurat Arsitektur)
     - `TEK_37`: *Revival* (Eksklusif Karakter Mahika `CHR-08` — Resusitasi Kritis Keperawatan)
     - `TEK_38`: *The Devil Himself* (Eksklusif Karakter Rendra `CHR-09` — Taruhan Sidang Semu The Court)
     - Badge Kartu: `🎭 KARTU FIKSI GAME` / `★ EKSKLUSIF KARAKTER` (Border & aksen: `#B45309` Amber Kopi / `#6B21A8` Ungu Karakter).
     - Rincian Sheet: Menyertakan catatan konteks: *"Kartu fiksi khusus mekanik/karakter game Jadwal-In!, bukan merupakan teknik ilmiah nyata."*
3. **Filter Tab & Sectioning**:
   - Filter chips interaktif di atas grid katalog kartu:
     - `Semua (38)`
     - `🔬 Teknik Ilmiah Nyata (33)`
     - `🎭 Kartu Fiksi Karakter & Game (5)`
   - Jika filter `Semua (38)` aktif, grid menampilkan pemisah section judul yang elegan:
     - *Bagian 1: 33 Teknik Belajar Ilmiah & Manajemen Waktu Nyata*
     - *Bagian 2: 5 Kartu Fiksi Karakter & Mekanik Permainan*
   - Memastikan kompatibilitas 100% terhadap pengujian `EMP-DISGUISE-03` pada `docketAndDisguise.challenger.test.tsx` (kartu `TEK_38` tetap tampil transparan dan dapat diinspeksi).

---

## 3. Kebutuhan Non-Fungsional & Guardrails

### 3.1 Batas Ukuran File (Rule 01-architecture.md)
- `DeckViewerModal.tsx`: Maksimal ~250–350 baris (hanya mengelola tab header, delegasi view, dan kartu dek aktif pemain).
- `TechniqueCatalogView.tsx`: Diperkirakan 200–250 baris.
- `RestCatalogView.tsx`: Diperkirakan 180–220 baris.
- `CampusEventCatalogView.tsx`: Diperkirakan 230–280 baris.
- **Hasil:** Seluruh file berada jauh di bawah *hard ceiling* 750 baris kode (bahkan di bawah 350 baris).

### 3.2 Visual & Aesthetic Guardrails (Rule 03-game-ui.md)
- **Tema Visual**: *Modern Anime Game UI (School Utility & Student Notebook)*.
- **Palet Warna Master**:
  - Panel & Kertas: `#FAF6EE` (Paper Cream), `#F5EFE6` (Paper Warm), `#EADBCE` (Paper Desk).
  - Garis Tepi: `#D4C3A3`, `#CBB59D`.
  - Tinta Teks: `#3D2614` (Ink Dark), `#5C3D28` (Ink Umber), `#8C6D53` (Ink Muted).
  - Stat Vital Standar:
    - ⚡ Energi: `#1D4ED8` / `#5170FF` (Biru)
    - 😊 Joy: `#B45309` / `#F0E714` (Kuning-Oranye)
    - 💥 Stres: `#B91C1C` / `#FF3600` (Merah)
    - 📖 Pemahaman: `#2D6A4F` / `#FF976A` (Hijau/Salmón)
    - 📈 Progres: `#A21CAF` / `#FF73FE` (Pink Magenta)
- **DILARANG KERAS**: `backdrop-blur`, neon glow shadows, gradasi CSS (`bg-gradient-*`), tabel HTML mentah, SaaS dashboard layout.

### 3.3 Penamaan & Copywriting Ramah Non-Gamer (Rule 02 & Rule 12-13)
- Dilarang memunculkan kode teknis mentah seperti `EVT_01` atau `IST_01` sebagai judul utama pemain.
- Gunakan penomoran ramah awam: `Aksi Istirahat 1` s.d. `12`, `Dilema Kampus 1` s.d. `20`.
- Istilah in-game menggunakan bahasa nyata kampus: `Istirahat Sejenak`, `Dilema Kampus`, `Pilihan A vs Pilihan B`, `Dampak Vitalitas`.

---

## 4. Diagram Arsitektur & Interaksi

### 4.1 Hubungan Komponen (Component Hierarchy)

```mermaid
flowchart TD
    subgraph UI_Triggers [Pemicu UI]
        DockBtn["Tombol Dock KARTU (D)"] --> OpenDeckAction
        MenuBtn["Tombol Katalog Menu Utama"] --> OpenDeckAction
    end

    subgraph Modal_Container [src/components/DeckViewerModal.tsx]
        OpenDeckAction --> DeckModal["DeckViewerModal (State: activeTab)"]
        DeckModal --> TabBar["Tab Navigation Bar (Horizontal Scroll)"]
        
        TabBar -.->|activeTab === 'ALL' .. 'EXHAUST'| DeckGrid["Kartu Dek Aktif Pemain"]
        TabBar -.->|activeTab === 'CATALOG'| CatalogGrid["Katalog 35 Kartu Teknik"]
        TabBar -.->|activeTab === 'REST_CATALOG'| RestComp["RestCatalogView.tsx"]
        TabBar -.->|activeTab === 'EVENT_CATALOG'| EventComp["CampusEventCatalogView.tsx"]
        TabBar -.->|activeTab === 'REAL_WORLD'| RealWorldComp["Ensiklopedia 33 Teori Sains"]
    end

    subgraph Sub_Views [Komponen Kompendium]
        RestComp --> RestDataSrc["src/data/istirahat.json"]
        EventComp --> EventDataSrc["src/data/event_kampus.json"]
    end
```

### 4.2 Sequence Interaksi Pengguna (User Flow)

```mermaid
sequenceDiagram
    autonumber
    actor Player as Pemain (Mahasiswa)
    participant Dock as CrystalEdgeDock
    participant Modal as DeckViewerModal
    participant RestView as RestCatalogView
    participant EventView as CampusEventCatalogView

    Player->>Dock: Klik tombol KARTU (atau tekan 'D')
    Dock->>Modal: Buka DeckViewerModal(isOpen=true)
    Modal-->>Player: Tampilkan Dek Aktif (Tab 'ALL')
    
    Player->>Modal: Klik Tab "☕ Ragam Istirahat (12)"
    Modal->>RestView: Render RestCatalogView()
    RestView-->>Player: Tampilkan 12 Pilihan Istirahat & Filter Rarity
    Player->>RestView: Klik kartu "Power Nap"
    RestView-->>Player: Tampilkan detail bonus Siang (+4 Energi, -2 Stres)
    
    Player->>Modal: Klik Tab "🏛️ Dilema Kampus (20)"
    Modal->>EventView: Render CampusEventCatalogView()
    EventView-->>Player: Tampilkan 20 Daftar Event Kampus & Filter Waktu
    Player->>EventView: Klik "EVT_01: Jurus Kilat Prompt AI vs Riset Mandiri"
    EventView-->>Player: Tampilkan Narasi + Komparasi Side-by-Side Pilihan A vs B
    
    Player->>Modal: Klik tombol X (atau tekan Escape)
    Modal-->>Player: Modal tertutup, kembali ke meja belajar tanpa efek samping
```

---

## 5. Analisis Risiko & Mitigasi (Pre-Mortem Risk Analysis)

| Risiko Teridentifikasi | Tingkat Risiko | Dampak | Strategi Mitigasi Arsitektur |
|---|---|---|---|
| **Kepadatan UI pada Layar 16:9** | Sedang | Komparasi Opsi A & B pada Event Kampus memiliki teks panjang, berisiko terpotong atau overflow vertikal. | Gunakan layout 2-kolom responsif internal dengan scroll memo bergaya binder (`overflow-y-auto pr-2`) dan batas `max-h-[62vh]`. |
| **Batas Baris File Kode > 750** | Rendah | Menggabungkan logika Rest dan Event ke `DeckViewerModal.tsx` dapat melanggar Batas Aturan 2. | Pisahkan tampilan secara eksplisit ke dalam `RestCatalogView.tsx` dan `CampusEventCatalogView.tsx`. `DeckViewerModal.tsx` hanya bertindak sebagai orchestrator. |
| **Mutasi State yang Tidak Disengaja** | Sangat Rendah | Komponen katalog tanpa sengaja memanggil `resolveCampusEvent` atau `takeQuickRest`. | Komponen `RestCatalogView` dan `CampusEventCatalogView` adalah komponen murni (*pure presentation components*), tidak menerima aksi eksekusi game run. |
| **Duplikasi Definisi Tipe Data** | Rendah | Membuat interface baru yang tidak sinkron dengan tipe sheet. | Gunakan langsung `RestData`, `CampusEventData`, dan `CampusEventChoice` dari `src/data/types.ts`. |
| **Performa Rendering Daftar Event** | Rendah | Merender 20 event sekaligus dengan DOM kompleks berpotensi lambat di low-end laptop. | Gunakan arsitektur Master-Detail: hanya event yang sedang dipilih yang merender detail komparasi mendalam Opsi A dan B. |

---

## 6. Rencana Verifikasi & Definition of Done (DoD)

1. **TypeScript Check**: `npx tsc --noEmit` wajib bersih tanpa error dan tanpa `any`.
2. **Lint & Code Boundary Check**:
   - `DeckViewerModal.tsx` < 500 baris.
   - `RestCatalogView.tsx` < 300 baris.
   - `CampusEventCatalogView.tsx` < 350 baris.
3. **Data Parity Check**:
   - Tepat 12 entri istirahat ditampilkan lengkap dari `istirahat.json`.
   - Tepat 20 entri event kampus ditampilkan lengkap dari `event_kampus.json` dengan komparasi Pilihan A dan Pilihan B.
4. **Visual & Accessibility Test**:
   - Kontras warna teks memenuhi standar WCAG AA terhadap panel kertas `#FAF6EE`.
   - Tidak ada elemen dengan `backdrop-blur`, gradasi CSS, atau glow neon.
   - Shortcut Escape menutup modal dengan mulus.
5. **Vitest Engine Run**: Seluruh pengujian engine yang ada tetap 100% *pass*.
