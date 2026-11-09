# SPEC — Mode Cerita Visual Novel Mahasiswa (Story Mode) Jadwal-In!
## *5 Mahasiswa Terpilih, Golden Pacing (50:30:20), Tugas Kuliah, 3 Slot VIA & Multi-Ending*

**Versi:** 2.3.0 (Penguncian Ruang Lingkup 5 Mahasiswa Terpilih & Pengarsipan Desain)  
**Status:** ARCHIVED & READY FOR FUTURE IMPLEMENTATION  
**Role:** The Architect (Principal Software Architect & Technical Product Lead)  
**Prinsip Desain:** Visual Novel Interaktif Murni, Golden Pacing (50% Cerita, 30% Pilihan Dialog, 20% Gameplay), Student Notebook Aesthetic, Ramah Non-Gamer.

---

## 1. Executive Summary & Ruang Lingkup Terkunci (5 Mahasiswa Terpilih)

Mode Cerita Mahasiswa tidak diterapkan ke seluruh 12 karakter, melainkan **difokuskan secara mendalam pada 5 Mahasiswa Terpilih** yang memiliki arketipe psikologis prokrastinasi paling kontras, dramatis, dan mewakili spektrum bidang keilmuan:

```mermaid
flowchart TD
    subgraph Regular["2 Mahasiswa Reguler"]
        C01["<b>1. Raden (CHR-01)</b><br/><i>S1 Hubungan Masyarakat</i><br/>Arketipe: People Pleaser & Organisasi Overload"]
        C02["<b>2. Nirmala (CHR-02)</b><br/><i>S1 Sastra Indonesia</i><br/>Arketipe: Perfeksionisme Cemas & Takut Dinilai"]
    end

    subgraph Expert["3 Mahasiswa Expert"]
        C08["<b>3. Mahika (CHR-08)</b><br/><i>S1 Pendidikan Dokter</i><br/>Arketipe: Kelelahan Fisik Ekstrem (Sleep Debt) & Beban Klinis"]
        C09["<b>4. Rendra (CHR-09)</b><br/><i>S1 Ilmu Hukum</i><br/>Arketipe: Overthinking Logika Tanpa Celah (Peradilan Semu)"]
        C12["<b>5. Pia (CHR-12)</b><br/><i>S1 Kimia Murni</i><br/>Arketipe: Frustrasi Kegagalan Eksperimen Lab & Keraguan Diri"]
    end
```

### Mengapa 5 Karakter Ini?
1. **Raden (`CHR-01`)**: Mewakili dinamika relasi sosial—takut menolak titipan teman/kepanitiaan hingga tugas sendiri terbengkalai.
2. **Nirmala (`CHR-02`)**: Mewakili kelumpuhan halaman kosong (*blank page syndrome*)—menghapus draf berulang kali karena menuntut kesempurnaan.
3. **Mahika (`CHR-08`)**: Mewakili krisis fisik dan mental dokter muda—jaga malam tanpa tidur, tekanan ujian blok, dan rasa panik menghadapi kegagalan klinis.
4. **Rendra (`CHR-09`)**: Mewakili kekakuan standar hukum—terjebak perdebatan logika dan rasa takut membuat kekeliruan argumen di depan dosen pembimbing.
5. **Pia (`CHR-12`)**: Mewakili trauma kegagalan sains—ketakutan mengulang titrasi zat laboratorium yang gagal dan menunda penyusunan laporan riset.

---

## 2. Rasio Pacing Emas (Golden Ratio 50 : 30 : 20)

Pemain menikmati alur visual novel yang mengalir proporsional tanpa terbebani rumus roguelike:

```mermaid
pie title Distribusi Pengalaman Bermain Mode Cerita (Golden Pacing)
    "50% Eksplorasi Cerita & Karakter" : 50
    "30% Pilihan Sikap & Dialog Percabangan" : 30
    "20% Gameplay Tugas Meja & Metakognisi" : 20
```

1. **50% — Eksplorasi Cerita & Karakter (Story & Emotional Immersion)**:
   - Menyelami monolog batin, dinamika obrolan kos, ekspektasi keluarga, dan atmosfer kampus yang tenang dengan alunan musik *lo-fi study*.
2. **30% — Menentukan Pilihan & Percabangan Dialog (Player Agency & Branching)**:
   - Memilih respons ucapan dan sikap karakter saat menghadapi krisis $\rightarrow$ Memanifestasikan 16 VIA Strengths dan mengisi **3 Slot Lentera Karakter**.
3. **20% — Gameplay Tugas Meja & Metakognisi Belajar (The "Something" Game Beats)**:
   - Karakter menerima kartu tugas kuliah konkret di meja belajar, lalu pemain mengevaluasi teknik yang tepat (*Memahami Konsep/Belajar*, *Mengeksekusi Progres/Nugas*, atau *Pemulihan Mental/Rehat*).

---

## 3. Sistem Tugas Kuliah Khusus 5 Karakter (Porsi 20% Game)

Masing-masing dari ke-5 karakter memiliki tantangan tugas kuliah yang unik:

| Mahasiswa | Tugas Kuliah Khas di Meja Belajar | Kebutuhan Utama | Teknik Tepat Sasaran |
|---|---|---|---|
| **Raden** (`CHR-01`) | *Makalah Studi Kasus Krisis Humas PT* | Eksekusi Nugas & Batas Sosial | *Task Chunking* & *Komunikasi Asertif* |
| **Nirmala** (`CHR-02`) | *Draf Naskah Cerpen Sastra 5 Halaman* | Keberanian Menulis Draf Kotor | *Aturan 85% (Tulis Draf Kotor)* & *Timeboxing* |
| **Mahika** (`CHR-08`) | *Logbook Rotasi Klinis & Materi OSCE* | Pemulihan Mental & Belajar Konsep | *Power Nap 20 Menit* & *Active Recall Ringkas* |
| **Rendra** (`CHR-09`) | *Berkas Eksepsi Peradilan Semu Pidana* | Pemilahan Prioritas & Keberanian | *Eisenhower Matrix* & *Batas Waktu Revisi* |
| **Pia** (`CHR-12`) | *Laporan Sintesis Zat Senyawa Organik* | Regulasi Frustrasi & Belajar Bertahap | *Reset Mental Memaafkan Diri* & *Feynman Technique* |

---

## 4. Master 16 VIA Academic Strengths & 3 Slot Lentera

Pilihan dialog (30%) dan teknik tugas (20%) memanifestasikan 16 Kekuatan Karakter VIA yang mengunci **3 Slot Lentera Karakter** di header panggung:

```
┌─────────────────────────────────────────────────────────────┐
│  BUKU CATATAN KISAH: RENDRA WIRAYUDA (CHR-09)               │
│  Lentera Karakter: [ Berpikir Kritis ] [ Keberanian ] [ ? ]  │
└─────────────────────────────────────────────────────────────┘
```

1. **Klaster Kebijaksanaan**: `Kreativitas` (`VIA_01`), `Rasa Ingin Tahu` (`VIA_02`), `Berpikir Kritis` (`VIA_03`), `Cinta Belajar` (`VIA_04`).
2. **Klaster Keberanian**: `Ketekunan (Grit)` (`VIA_05`), `Keberanian` (`VIA_06`), `Kejujuran Diri` (`VIA_07`), `Vitalitas Semangat` (`VIA_08`).
3. **Klaster Ketenangan**: `Regulasi Diri` (`VIA_09`), `Kehati-hatian` (`VIA_10`), `Kerendahan Hati` (`VIA_11`), `Pengampunan Diri` (`VIA_12`).
4. **Klaster Relasi & Harapan**: `Kecerdasan Sosial` (`VIA_13`), `Kebaikan Hati` (`VIA_14`), `Semangat Kolaborasi` (`VIA_15`), `Harapan & Optimisme` (`VIA_16`).

---

## 5. Taksonomi 6 Varian Multi-Ending (Untuk 5 Karakter)

Setiap karakter dari ke-5 mahasiswa ini memiliki total **6 cabang Ending** di Buku Rekor Ending Karakter:

```mermaid
flowchart TD
    Run["Pilihan Cerita (30%) + Tugas Meja (20%)"] --> Eval{"Evaluasi 3 Slot VIA & Ketepatan Teknik"}
    
    Eval -->|"3 Slot VIA Selaras Akar Masalah"| TrueEnd["★ TRUE ENDING<br/><b>Pertumbuhan Otentik & Transformasi Diri</b><br/><i>Akar masalah prokrastinasi terselesaikan tuntas</i>"]
    
    Eval -->|"Dominan VIA Konstruktif Positif"| GoodEnd{"VARIASI GOOD ENDING"}
    GoodEnd --> GE1["Good A: Unggul Prestasi Akademik (Karya Terbaik & Nilai Prima)"]
    GoodEnd --> GE2["Good B: Harmoni Persahabatan (Support System Sehat & Erat)"]
    GoodEnd --> GE3["Good C: Kedamaian Batin (Keseimbangan Hidup & Kebugaran Mental)"]
    
    Eval -->|"Salah Strategi Berulang / Impulsif"| BadEnd{"VARIASI BAD ENDING"}
    BadEnd --> BE1["Bad A: Tumbang Burnout (Kelelahan Fisik Ekstrem H-1)"]
    BadEnd --> BE2["Bad B: Apatis Total (Menyerah & Menghilang dari Kuliah)"]
    BadEnd --> BE3["Bad C: Hubungan Renggang (Konflik Kelompok & Menyalahkan Teman)"]
    
    Eval -->|"Pilihan Bimbang / VIA Saling Bertolak Belakang"| OpenEnd["○ OPEN ENDING<br/><b>Akhir Menggantung Reflektif</b><br/><i>Menatap jendela kos saat gerimis: Esok hari ada di tangannya</i>"]
```

---

## 6. Arsitektur Teknis & Pengarsipan

1. **State Persistence (`useGameStore.ts`)**:
   - Field terisolasi: `storyModeProgress: Record<'CHR-01'|'CHR-02'|'CHR-08'|'CHR-09'|'CHR-12', CharacterStoryProgress>`.
   - Aman dan independen dari run aktif semester meja belajar.
2. **Kepatuhan Modularitas (< 1.000 Baris)**:
   - `StoryModeScreen.tsx`: Menampilkan rak 5 binder buku catatan mahasiswa (Raden, Nirmala, Mahika, Rendra, Pia).
   - `StoryTaskDeskModal.tsx`: Pop-up meja tugas kuliah & pemilihan teknik metakognitif (porsi 20% game).
   - `StoryViaTriadWidget.tsx`: Widget header 3 slot lentera karakter.
   - `StoryBreathingModal.tsx`: Latihan napas somatik saat panik kritis.
   - `src/engine/storyMode.ts`: Fungsi murni evaluasi ending & metakognisi.
3. **Status Desain**:
   - Berstatus **TERARSIP RAPI & SIAP DIEKSEKUSI DI MASA DEPAN** di repositori. Rincian tugas kerja vertikal tersimpan di [`tasks/plan_story_mode.md`](file:///d:/JadwalIn/tasks/plan_story_mode.md).
