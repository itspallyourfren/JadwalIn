# Jadwal-In! — Spesifikasi Arsitektur Multi-Bahasa V2 (SPEC_MULTI_LANGUAGE.md)

**Status:** Audited & Upgraded (v2.0 — Senior Architect & Ponytail Audit)  
**Target Proyek:** Jadwal-In! (Deckbuilding · Roguelike · Visual Novel · RPG Mahasiswa)  
**Prinsip Utama:** Zero New NPM Dependencies · Pure TypeScript Engine · Immutable Internal State IDs · 100% Coverage ("Every Single Word") · Zero File-Limit Breach (< 1.000 Baris).

---

## 1. Hasil Audit Arsitektur atas Rencana V1 (12 Celah Kritis yang Diperbaiki)

Berdasarkan audit kode sumber menyeluruh terhadap repositori `d:\JadwalIn\game\src`, rencana V1 sebelumnya memiliki **12 celah fatal** yang kini telah diperbaiki di spesifikasi V2 ini:

| # | Temuan Audit pada Rencana V1 | Bukti Kode (`file:line`) | Perbaikan Arsitektural di V2 |
|---|---|---|---|
| **1** | **Pelanggaran Folder & Barrel File (`index.ts`)**: V1 merencanakan `src/engine/i18n/index.ts`. | `.agents/rules/01-architecture.md:57` melarang barrel file `index.ts` dan subfolder liar. | Menggunakan modul datar `src/engine/i18n.ts` (+ `src/engine/i18n.test.ts`) dan kamus di `src/data/locales/`. |
| **2** | **Korupsi State jika `Phase`, `TaskScale`, dan `CourseName` Diterjemahkan di State**: V1 berencana menerjemahkan nama matkul & babak di data JSON utama. | `src/data/types.ts:2,6,210`, `src/store/gameTurn.ts:30,84` memakai `'Pagi'`, `'Kecil'`, dan nama matkul sebagai *key lookup* di `courseUnderstanding` & `jadwal_kuliah.json`. | **Pemisahan Mutlak State vs Display**: State internal wajib tetap memakai string kanonik Bahasa Indonesia (`'Pagi'`, `'Komunikasi Massa'`, `'Tugas Akhir'`). Translasi dilakukan murni di lapisan presentasi (`tPhase()`, `tCourse()`, `tScale()`). Ganti bahasa di tengah semester 100% aman! |
| **3** | **> 40% Teks Berada di Dalam `engine/` & `store/` (Bukan Hanya di TSX/JSON)**: V1 mengira teks hanya ada di JSON & komponen React. | `src/store/gameTurn.ts:454-538`, `src/engine/cardEffects.ts:180-995`, `src/engine/techniqueChoice.ts:15-156`, `src/engine/expertMechanics.ts:43-50,206-235,346-354`. | Seluruh generator teks di `gameTurn.ts`, `cardEffects.ts`, `techniqueChoice.ts`, `expertMechanics.ts`, `mapsReflection.ts`, `playStyle.ts`, dan `annaCompanion.ts` masuk ke dalam cakupan lokalisasi. |
| **4** | **Pensiun & Pengarsipan Modul Pelatihan (`trainingCode.ts`, `researchSync.ts`, LK-01/LK-02)**: V1 berencana menerjemahkan kuesioner/lembar kerja pelatihan. | `CharacterSelectScreen.tsx`, `EndingScreen.tsx`, `MainMenuScreen.tsx`, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx`. | **Resmi Dicabut & Diarsipkan**: Fitur input Kode Sesi Pelatihan (`JI-01-1`), kunci karakter kelompok, fasilitator unlock, restore Run 1 (`JI-R1`), pengiriman webhook `researchSync.ts`, serta tab pelatihan `MapsReflectionPanel` / `MapsCommitmentPage3` (LK-01 & LK-02) telah dicabut dari alur UI aktif, dokumennya dipindahkan ke `docs/archive_pelatihan/`, dan **100% dikecualikan dari lokalisasi multi-bahasa**. Sebagai gantinya, Rapor Gaya Main (`PlayStyleCard.tsx`) dipasang penuh di `EndingDecisionTimingPanel.tsx`. |
| **5** | **Regex Highlighting Stat di `AnnaFloatingCompanion.tsx` & Deteksi Clutch di `playStyle.ts`** | `src/components/AnnaFloatingCompanion.tsx:24`, `src/engine/playStyle.ts:42`. | Regex `renderHighlightedMessage` diperluas mendukung kata kunci stat 6 bahasa (`stress/stres/estrés/ストレス/压力`, dll.), dan deteksi clutch di `playStyle.ts` dibuat bebas ketergantungan string bahasa tertentu. |
| **6** | **6 Modal & Mekanik Karakter Expert (`CHR-07`..`CHR-12`) Terlewat**: V1 tidak mencakup UI karakter Expert. | `PiaReagentModal.tsx`, `CourtModal.tsx`, `SudokuDebugModal.tsx`, `LecturerAssistanceModal.tsx`, `CriticalConditionNoticeModal.tsx`, `ConditionTray.tsx`. | Dimasukkan secara eksplisit ke dalam Domain 4 & Domain 5 (termasuk 10 reaksi kimia Pia, 7 Tarot Court Rendra, 28 Devil Effects, gacha Adapt Bhumi, Triase Mahika, dan AI Drift Rasheed). |
| **7** | **Warta Kampus (`CampusBulletinModal`) & 5 Halaman Bulletin Terlewat** | `src/components/CampusBulletinModal.tsx`, `src/components/bulletin/BulletinPage*.tsx`, `src/data/patchNotesData.ts`. | Dimasukkan secara penuh ke Domain 8 (Bulletin & Warta Kampus). |
| **8** | **Komponen Rapor Gaya Main (`PlayStyleCard`), Katalog, & Detail Arsip Terlewat** | `PlayStyleCard.tsx`, `ArchiveRunDetailModal.tsx`, `TechniqueCatalogView.tsx`, `RestCatalogView.tsx`, `CampusEventCatalogView.tsx`, `EndingCatalogView.tsx`, `AchievementGalleryView.tsx`. | Seluruh layar katalog, ensiklopedia, dan detail riwayat run dimasukkan ke matriks wiring UI. |
| **9** | **Risiko *Flash of Untranslated Content (FOUC)* akibat Over-Chunking (Ponytail Audit)** | V1 memecah kamus kecil menjadi 8 chunk async per bahasa. | Disederhanakan: **1 Core Bundle per Locale** (mencakup UI + Kartu + Tugas + Kondisi + Event + Capaian, ~35KB gzipped, akses sinkron instan setelah bahasa dipilih) + **1 Lazy Bundle khusus Visual Novel Story** (~930KB, di-load saat cerita diputar). |
| **10** | **Ancaman Pelanggaran Batas 1.000 Baris (Hukum #2)** | `cardEffects.ts` (995 brs), `ConditionTray.tsx` (987 brs), `gameTurn.ts` (936 brs), `expertMechanics.ts` (894 brs), `types.ts` (891 brs). | Dilarang menambah baris ke file yang hampir penuh. Sebaliknya, pindahkan tabel teks statis dari file-file tersebut ke modul lokalisasi sehingga ukuran baris file produksi justru menyusut. |
| **11** | **Aturan Nama Karakter & Kartu Fisik (`02-naming-glossary.md` Bagian 7)** | `FigmaCardView.tsx:27-56` & `02-naming-glossary.md`. | Nama 12 karakter (`Raden` s.d. `Pia`) tetap kanonik (dengan dukungan transliterasi Katakana/Hanzi opsional pada dialog `ja`/`zh`). Teks deskripsi kartu fisik (`FigmaCardView`) wajib **maksimal 1 kalimat bebas rumus** di semua bahasa (Hukum #16). |
| **12** | **Tidak Ada Strategi Lokalisasi Riwayat Log (`ActionLogEntry`) Saat Ganti Bahasa Mid-Run** | `src/data/types.ts:108-121` menyimpan `title`, `description`, `specialEffects` sebagai string di `actionHistory`. | `ActionLogModal` dan `ArchiveRunActionLog` dilengkapi *smart log translator / key-based renderer* agar entri log dapat diterjemahkan secara dinamis baik untuk aksi baru maupun riwayat aksi yang sudah tercatat. |

---

## 2. Matriks 6 Bahasa & Standar Tone/Register

| Kode Locale | Nama Tampilan | Register & Persona Linguistik | Sapaan / Ekspresi Khas | Gaya Terjemahan UI & Narasi |
|---|---|---|---|---|
| **`id`** *(Default)* | **Bahasa Indonesia** | Mahasiswa Indonesia santai, akrab, bebas jargon gamer & bebas aljabar. | *"Halo!", "Semangat!", "Waduh, tugas numpuk..."* | Standar kanonik proyek saat ini (Sumber Kebenaran Dasar). |
| **`en`** | **English (Formal / Standard)** | *Proper Academic English* — agak kaku, baku, sopan, terstruktur seperti pengumuman resmi fakultas atau buku teks. | *"Greetings.", "Hello there.", "Attention: Your stamina is depleted."* | Kalimat lengkap tanpa kontraksi kasual (*"Do not skip lectures"*, *"Commence New Semester"*, *"Take a Brief Rest"*). |
| **`en-slang`** | **English (Campus Slang / Street)** | *Gen-Z College Banter & Urban Slang* — ekspresif, ceplas-ceplos, menggunakan slang kampus modern dan diperbolehkan sisipan umpatan/kata kasar ringan yang relevan dengan kepanikan mahasiswa (*hell, damn, shit, dumbass, cooked, deadass, no cap, lock in*). | *"Ey yo!", "What's good?", "Bro I'm deadass cooked...", "Lock the fuck in!"* | Santai, tajam, berenergi tinggi (*"Lock In (New Semester)"*, *"Touch Grass / Chill"*, *"Ditch Class"*, *"Brainrot Alert"*). **Catatan:** Tetap dilarang memuat simbol kode internal (`TEK_01`, dll.) sesuai Hukum #13. |
| **`zh`** | **简体中文 (Simplified Chinese)** | *Modern Chinese University Life (当代大学生精神状态)* — menggunakan istilah populer kampus Tiongkok (*早八, 赶Due/DDL, 刷绩点, 摸鱼, 破防, 脆皮大学生, 卷王*). | *"嗨！", "早八人集合！", "彻底破防了…", "这学期稳了！"* | Ringkas, padat, natural bagi mahasiswa berbahasa Mandarin (*"开启新学期"*, *"摸鱼小憩"*, *"换个思路 [R]"*, *"死线冲刺"*). |
| **`ja`** | **日本語 (Japanese)** | *Anime / Light Novel Campus RPG (学園ラノベ・青春RPG調)* — ekspresif, memakai kosakata kampus Jepang asli (*単位, 履修, 徹夜, 課題, 締切, ゼミ, 先輩, ヤバい*). | *"やっほー！", "お疲れさま！", "課題がヤバい…", "単位落としたかも！"* | Natural layaknya game simulasi/VN Jepang (*"新学期をはじめる"*, *"ちょっと一息"*, *"ひらめき直す [R]"*, *"レポート提出！"*). |
| **`es-MX`** | **Español (México)** | *Mexican University Slang (Modismos Estudiantiles Mexicanos)* — hangat, ekspresif, kaya ungkapan khas mahasiswa Meksiko (*¡Órale!, ¿Qué onda, wey?, chamba, echarle ganas, desmadre, no manches, darse un rol, profe*). | *"¡Órale!", "¿Qué onda, wey?", "¡No manches, ya me cargó el payaso!", "¡A darle!"* | Mengalir dengan warna lokal Meksiko yang kental (*"Arrancar Semestre"*, *"Echar la flojera / Descansar"*, *"Buscar otra idea [R]"*, *"Entregar Chamba"*). |

---

## 3. Cakupan Eksak "EVERY SINGLE WORD" (Inventaris Kode Sumber)

Agar tidak ada satu kata pun yang terlewat, seluruh teks di repositori dipetakan ke dalam **9 Kelompok Modul Kode**:

### Kelompok A — Data Master JSON & TS (`src/data/`)
1. **`karakter.json` & `expertCharacters.ts`**: Bio, fakultas, jurusan, nama trait, deskripsi pasif positif/negatif, dan quotes untuk 12 karakter (`CHR-01` s.d. `CHR-12`).
2. **`characterBriefingData.ts`**: Seluruh teks 3 tab dossier briefing karakter (Latar Belakang, Panduan Mekanik Unik, Tips Strategi & Bagan Alur).
3. **`tugas_karakter.json`, `jadwal_kuliah.json`, `skala_tugas.json`**: Nama mata kuliah (ditampilkan lewat mapper `tCourse()`), 96+ judul tugas kuliah, skala tugas (`tScale()`), dan teks rentang siklus.
4. **`teknik.json`, `teknik_realita.json`, `fallacyCards.ts`**:
   - 58 Kartu Teknik + 5 Kartu Kesesatan Logika (`FAL_01`..`FAL_05`).
   - `description`: **Maksimal 1 kalimat** narasi fisik bebas rumus untuk `FigmaCardView` (Hukum #16).
   - `specialEffect`: Penjelasan mekanik & angka di `CardInspectorPanel`.
   - `teknik_realita.json`: Definisi ilmiah, mekanisme kognitif, aplikasi praktis, dan konteks permainan di `RealWorldDetailModal`.
5. **`istirahat.json`**: 12 aktivitas istirahat (`IST_01`..`IST_12`), nama, deskripsi, dan efek khusus.
6. **`kondisi.json` & `ConditionTray.tsx`**: Seluruh kondisi buff/debuff/mekanik khusus di baki status (The Zone, Adrenaline Rush, Calm Noon, Kelelahan Akut, Sleep Debt, Task Freeze, Over-Cap Mastery, In A Mood, Doomscrolling, ditambah seluruh status karakter Expert: Energize, Conscious/Subconscious, Overwhelmed, Triage, Veni Vidi Vici, Code Blue, Devil Stacks, Carpe Diem, Judgement, AI Autonomous Slot, AI Drift, Scale Lock, Studio Charrette, Studio Hangover, dan 10 Reaksi Kimia Pia).
7. **`event_kampus.json` & `campusEvent.ts`**: 10 event kampus (`EVT_01`..`EVT_10`), judul, narasi dilema, Opsi A & B (label, monolog batin, teks hasil, dan status khusus).
8. **`ending.json`**: 10 Ending (`Ending 1` s.d. `Ending 10`), judul, syarat, narasi epilog panjang, dan pesan refleksi.
9. **`achievements.json`**: 120 Capaian Prestasi Mahasiswa (`ACH_001`..`ACH_120`), nama piagam, kategori, sub-kategori, deskripsi syarat, dan petunjuk (*hint*).
10. **`annaCompanionData.ts`**: Seluruh dialog pendamping Anna, sapaan kontekstual, dan saran belajar.
11. **`patchNotesData.ts` & `src/components/bulletin/*`**: Warta Kampus dan catatan pembaruan versi.

### Kelompok B — Narasi Visual Novel (`src/data/storyDialogue*.json`)
12. **`storyDialogue.json` (650 KB) & `storyDialogueExpert.json` (284 KB)**:
    - Seluruh baris `Teks_Dialog` dan `Nama_Pembicara` (mis. `"Dosen Pembimbing"`, `"Teman Sekelas"`, `"Ibu Raden"`, dll.) untuk Prolog, Transisi Babak 1–4, Ending Universal, dan Epilog 12 karakter.

### Kelompok C — Teks Dinamis di Dalam `src/engine/` & `src/store/`
13. **`src/engine/techniqueChoice.ts`**: Judul, prompt, label opsi, dan deskripsi risiko pada pop-up interaktif kartu V2 (`TEK_47` Practice Test, `TEK_48` Judgment of Learning, `TEK_49` If-Then Plan, `TEK_55` Desirable Difficulty, `TEK_57` Elaborative Interrogation).
14. **`src/engine/cardEffects.ts`**: Seluruh `logMessage` dan teks `pendingFloatingAlerts` (termasuk notifikasi *Delayed Phase Payouts*, *Safety Net*, hasil undian *Study Group*, *Power Nap*, *Incubation Walk*, dll.).
15. **`src/engine/expertMechanics.ts` & `src/store/expertActionsHelper.ts`**:
    - Label dadu gacha Adapt Bhumi (`AdaptRollDetail.label`).
    - Label tingkat Triase Mahika (`Stabil`, `Prioritas`, `Gawat Darurat`).
    - 28 deskripsi `DEVIL_EFFECTS_SPEC` dan 7 `COURT_VARIANT_INFO` Rendra.
    - Pesan validasi slot AI, laporan *AI Drift / Hallucination / Out of Context / Crash* Rasheed.
    - 10 nama reaksi, rumus, deskripsi buff & debuff di `REACTION_DEFINITIONS` Pia.
16. **`src/store/gameTurn.ts` & `src/store/gameNight.ts` & `src/store/runResolution.ts`**:
    - Seluruh string `specialEffects[]`, `ActionLogEntry.title`, `ActionLogEntry.description`, dan `pendingFloatingAlerts` (termasuk peringatan masuknya kartu *Logical Fallacy* di malam hari).
17. **`src/engine/mapsReflection.ts` & `src/engine/playStyle.ts`**:
    - Teks `primaryFact`, `secondaryFact`, label regulasi (`Kuat`, `Berkembang`, `Perlu Dilatih`), `tempoLabel`, dan 4 `ProcrastinationArchetype` untuk tab Arsip Regulasi Diri di `ArchiveRunDetailModal.tsx`, serta 5 profil `evaluatePlayStyle` dan 4 dimensi rapor gaya main di `PlayStyleCard.tsx` (`EndingDecisionTimingPanel.tsx`).
    - **Dikecualikan (Arsip Pelatihan)**: `trainingCode.ts`, `researchSync.ts`, `MapsReflectionPanel.tsx`, dan `MapsCommitmentPage3.tsx` (LK-01 & LK-02) telah dipensiunkan menjadi arsip pasif dan tidak ikut dilokalisasi.

### Kelompok D — Seluruh Layar (`src/screens/`) & Komponen (`src/components/`)
18. **12 Screen Utama**: `MainMenuScreen`, `CharacterSelectScreen` (tanpa box kode sesi pelatihan), `CharacterBriefingScreen`, `GameplayScreen`, `AcademicSidebar` (termasuk Proyeksi Nilai & IPK `gradeProjection.ts`), `CardDraftModal`, `DeckThinningModal`, `CampusEventModal`, `LectureBanner`, `AudioSettingsModal`, `PauseMenu`, `EndingScreen`.
19. **43+ Komponen Modal, HUD, Katalog, & Tutorial Aktif**:
    - HUD & Meja: `GameplayTopBar`, `GameplayBottomControls`, `GameplayActionBar`, `StatGauge`, `PinnedTasksDocket`, `TaskSidebarItem`, `TaskScaleBadge`, `CardFan`, `CardInspectorPanel`, `FigmaCardView`, `LectureSlot`, `ConditionTray`, `FloatingNumbersFx`, `AnnaFloatingCompanion` (dengan multi-locale regex highlighter), `InitialPreloader`.
    - Modal Gameplay: `RestOutcomeModal`, `QuickRestModal`, `TurnInModal`, `TaskArrivalModal`, `TaskReadyPopup`, `PinReplaceModal`, `TaskTargetSelectorModal`, `TechniqueChoiceModal`, `CardDetailTouchModal`, `RealWorldDetailModal`, `ActionLogModal`, `DeckViewerModal`.
    - Modal Expert: `PiaReagentModal`, `CourtModal`, `SudokuDebugModal`, `LecturerAssistanceModal`, `CriticalConditionNoticeModal`.
    - Evaluasi, Galeri & Arsip: `ArchiveGalleryModal`, `ArchiveRunDetailModal`, `ArchiveRunActionLog`, `EndingGalleryModal`, `EndingCatalogView`, `TechniqueCatalogView`, `RestCatalogView`, `CampusEventCatalogView`, `AchievementGalleryView`, `AchievementToast`, `AcademicTranscriptPanel`, `EndingDecisionTimingPanel`, `EndingFinalDeckPanel`, `PlayStyleCard`.
    - Tutorial Interaktif: `TutorialGuide.tsx` (18 step Driver.js), `TutorialModal.tsx`, `TutorialChoiceModal.tsx`, `TutorialCompletionModal.tsx`, `GameplayHelpTour.ts`.

---

## 4. Arsitektur Teknis (Ponytail YAGNI & Zero-Breakage)

### 4.1 Struktur File Baru (Mematuhi `01-architecture.md`)
Tanpa membuat folder top-level ilegal dan **tanpa barrel file (`index.ts`)**:

```
game/src/
├─ engine/
│  ├─ i18n.ts                    # Pure TS localization engine (< 250 baris)
│  └─ i18n.test.ts               # Unit tests Vitest untuk resolusi key, interpolasi & fallback
├─ data/
│  └─ locales/
│     ├─ types.ts                # Kontrak tipe SupportedLocale & struktur kamus
│     ├─ ui_id.ts                # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (ID)
│     ├─ ui_en.ts                # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (EN Formal)
│     ├─ ui_en_slang.ts          # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (EN Slang)
│     ├─ ui_zh.ts                # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (ZH)
│     ├─ ui_ja.ts                # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (JA)
│     ├─ ui_es_mx.ts             # Kamus UI, HUD, Modal, Tutorial, & Engine Messages (ES-MX)
│     ├─ data_en.json            # Overlay data (teknik, tugas, istirahat, kondisi, event, ending, achievement, karakter)
│     ├─ data_en_slang.json
│     ├─ data_zh.json
│     ├─ data_ja.json
│     ├─ data_es_mx.json
│     ├─ story_en.json           # Lazy-loaded dialog VN reguler & expert
│     ├─ story_en_slang.json
│     ├─ story_zh.json
│     ├─ story_ja.json
│     └─ story_es_mx.json
```

### 4.2 Mengapa Pola "Overlay Dictionary by Entity ID" Adalah Desain Terbaik?
Untuk data game (`teknik.json`, `tugas_karakter.json`, `istirahat.json`, `kondisi.json`, `event_kampus.json`, `ending.json`, `achievements.json`, `karakter.json`):
- **Bahasa Indonesia (`id`)** sudah ada di file JSON master (`src/data/*.json`). Kita **TIDAK PERLU menduplikasi** file JSON Bahasa Indonesia! Saat `locale === 'id'`, engine langsung mengembalikan data asli dari JSON master (0 overhead memori!).
- Saat pemain memilih bahasa lain (`en`, `en-slang`, `zh`, `ja`, `es-MX`), fungsi accessor seperti `getLocalizedTechnique(card, locale)` atau `getLocalizedTask(task, locale)` melakukan **ID-based overlay merge** (`TEK_01`, `TSK-0101`, `IST_01`, `EVT_01`, `END_01`, `ACH_001`, `CHR-01`) terhadap field teks (`name`, `description`, `specialEffect`, dll.) sambil **mempertahankan 100% angka stat, rumus, dan enum internal** dari JSON master!
- **Keuntungan Masif**:
  1. **Single Source of Truth Balancing**: Jika angka energi/progres kartu di `teknik.json` diubah saat balancing, kelima bahasa lain otomatis mengikuti angka baru tanpa risiko desinkronisasi data!
  2. **Zero Save-State Corruption**: Data yang tersimpan di `useGameStore` (`jadwalin-run`) tetap murni ID dan enum kanonik.

### 4.3 Integrasi Store (`useSettingsStore.ts`)
- Menambahkan field `locale: SupportedLocale` (default: `'id'`) dan action `setLocale: (locale: SupportedLocale) => void` pada `useSettingsStore` (`persist` key `jadwalin-settings`, menaikkan `version` dari `3` ke `4` dengan fungsi `migrate` aman).
- Saat `setLocale` dipanggil:
  1. Memicu pre-load kamus `data_{locale}.json` ke memori (jika belum ter-cache).
  2. Mengubah state `locale` di `useSettingsStore` sehingga seluruh komponen React yang menggunakan hook `useI18n()` otomatis me-render ulang dalam bahasa baru tanpa reload halaman.

### 4.4 Dukungan Font CJK & Karakter Aksen (`src/index.css`)
Memperbarui `--font-body` dan `--font-mono` di `src/index.css` agar karakter Kanji/Kana (`ja`) dan Hanzi (`zh`) dirender dengan tajam menggunakan font sistem CJK berkualitas tinggi setelah `Plus Jakarta Sans`:
```css
--font-body: 'Plus Jakarta Sans', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', 'Meiryo', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans CJK JP', 'Noto Sans CJK SC', sans-serif;
```

---

## 5. Urutan Eksekusi Vertikal (7 Slice Terukur)

1. **Slice 1 — Core i18n Engine, Settings Store & Language Switcher UI**:
   - Bangun `src/engine/i18n.ts` + `src/engine/i18n.test.ts`.
   - Tambahkan `locale` & `setLocale` di `useSettingsStore.ts` (+ test di `settingsStore.test.ts`).
   - Pasang pemilih 6 bahasa di `AudioSettingsModal.tsx` dan tombol pintas bahasa di `MainMenuScreen.tsx`.
2. **Slice 2 — Kamus UI Shell, HUD, & Seluruh Modal Sistem (6 Bahasa)**:
   - Buat kamus `ui_{locale}.ts` untuk 6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).
   - Hubungkan `MainMenuScreen`, `CharacterSelectScreen`, `CharacterBriefingScreen`, `GameplayTopBar`, `GameplayBottomControls`, `StatGauge`, `PinnedTasksDocket`, `AcademicSidebar`, `PauseMenu`, `AudioSettingsModal`, dan `EndingScreen`.
3. **Slice 3 — Overlay Data Master: Kartu, Tugas, Matkul, Istirahat, Kondisi, & Event (6 Bahasa)**:
   - Buat overlay `data_{locale}.json` untuk `TEK_01`..`TEK_58`, `FAL_01`..`FAL_05`, `TSK-0101`..`TSK-1208`, `IST_01`..`IST_12`, `EVT_01`..`EVT_10`, dan nama mata kuliah.
   - Hubungkan `FigmaCardView`, `CardInspectorPanel`, `RealWorldDetailModal`, `ConditionTray`, `CampusEventModal`, `CardDraftModal`, `DeckThinningModal`, dan `TurnInModal`.
4. **Slice 4 — Engine Dynamic Messages, Pop-up Kartu V2, & Mekanik Karakter Expert (6 Bahasa)**:
   - Lokalisasi `techniqueChoice.ts`, `cardEffects.ts`, `expertMechanics.ts`, `gameTurn.ts`, `PiaReagentModal`, `CourtModal`, `SudokuDebugModal`, `LecturerAssistanceModal`, `CriticalConditionNoticeModal`, dan `ActionLogModal`.
5. **Slice 5 — Ending, 120 Capaian, Rapor Gaya Main, Anna & Warta Kampus (6 Bahasa)**:
   - Lokalisasi 10 Ending, 120 Achievements, `PlayStyleCard.tsx` (`playStyle.ts`), ringkasan regulasi diri di `ArchiveRunDetailModal.tsx` (`mapsReflection.ts`), `annaCompanionData.ts` (beserta multi-locale regex highlighter di `AnnaFloatingCompanion.tsx`), `CampusBulletinModal`, dan seluruh `CatalogView`. (Modul pelatihan `trainingCode.ts`, `researchSync.ts`, `MapsReflectionPanel.tsx`, dan `MapsCommitmentPage3.tsx` resmi diarsipkan & dikecualikan).
6. **Slice 6 — Tutorial Interaktif Driver.js & Narasi Cerita Visual Novel (6 Bahasa)**:
   - Lokalisasi 18 langkah `TutorialGuide.tsx` + `TutorialModal.tsx`.
   - Buat lazy-loaded `story_{locale}.json` untuk `StoryDialoguePlayer.tsx`.
7. **Slice 7 — Audit Skala Laptop (~0.667x), Tipografi CJK, & Quality Gates**:
   - Uji ketahanan tata letak terhadap ekspansi teks `es-MX` & `en-slang` serta kepadatan glif `zh` & `ja`.
   - Pastikan `npm test -- --run` lulus 100% dan `npm run build` bersih 0 error.

---

## 6. Implementasi Aktual & Protokol Lanjutan (L10n Readiness)

Seluruh 7 slice di atas telah selesai diimplementasikan pada branch `prototype` dengan tambahan modul hasil audit lapangan:
- **Engine & Audit Terintegrasi:** `src/engine/i18n.ts`, `src/engine/i18nActionLog.ts` (penerjemah dinamis log aksi, *floating badge*, dan `REST_EFFECT_TRANSLATIONS`), `src/engine/i18n.test.ts`, dan `src/engine/i18nAudit.test.ts`.
- **Kamus & Data Terlokalisasi (`src/data/locales/`):** `ui_*.ts` (6 bahasa), `warta_*.ts` + `wartaTypes.ts` (6 bahasa), `data_*.json` (5 overlay), `real_world_*.json` (`en`, `es`, `ja`, `zh`), `story_dialogues.json`, `conditionLocales.ts`, `dynamicConditionLocales.ts`, `expertConditionLocales.ts`, `achievementCategories.ts`, dan `tutorialGuideData.ts`.
- **SOP Pengembangan & L10n Masa Depan:**
  - Aturan operasional penambahan fitur, kartu, karakter, dan bahasa ke-7+ diatur mengikat di [05-i18n-l10n-protocol.md](file:///d:/JadwalIn/.agents/rules/05-i18n-l10n-protocol.md) dan Hukum #19 di [GEMINI.md](file:///d:/JadwalIn/GEMINI.md).
  - Aturan pembaruan dan lokalisasi Warta Kampus diatur di [04-warta-update-notes.md](file:///d:/JadwalIn/.agents/rules/04-warta-update-notes.md).
