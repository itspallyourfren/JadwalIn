---
trigger: always_on
---

# 05 — Protokol Multi-Bahasa (i18n) & Persiapan Lokalisasi (L10n)

Aturan ini mengikat seluruh pengembangan fitur, kartu, karakter, mekanik, dan penambahan bahasa baru pada proyek **Jadwal-In!**.

---

## 1. Prinsip Arsitektur (Immutable State vs Display Layer)

1. **Pemisahan Mutlak State vs Presentasi:**
   - Seluruh *state* internal (`Phase`: `'Pagi' | 'Siang' | 'Sore' | 'Malam'`, `TaskScale`: `'Kecil' | 'Sedang' | 'Besar' | 'Tugas Akhir'`, `CourseName`, ID entitas `TEK_nn` / `FAL_nn` / `CHR-nn` / `TSK-cctt` / `IST_nn` / `EVT_nn` / `END_nn` / `ACH_nnn`, serta string log dasar di `gameTurn.ts` / `cardEffects.ts`) **WAJIB tetap menggunakan nilai kanonik Bahasa Indonesia/Sheet**.
   - Translasi dilakukan murni di lapisan tampilan melalui accessor `src/engine/i18n.ts` dan `src/engine/i18nActionLog.ts` sehingga pemain dapat mengganti bahasa kapan saja di tengah semester tanpa merusak *save-state* (`jadwalin-run`) atau logika engine.
2. **Enam Locale Aktif (`LocaleId` di `src/data/locales/types.ts`):**
   - `'id'` (Default / Sumber Kebenaran), `'en'` (English Formal), `'en-slang'` (Campus Slang), `'zh'` (简体中文), `'ja'` (日本語), `'es-MX'` (Español México).
3. **Batas Baris File Produksi (Hukum #2):**
   - Jangan menumpuk kamus terjemahan di `src/engine/i18n.ts` atau `src/engine/i18nActionLog.ts` hingga mendekati/melewati 1.000 baris. Pisahkan kamus besar ke `src/data/locales/` dan gunakan tabel lookup ringkas.

---

## 2. Larangan Mutlak (Hard Guardrails)

1. **Larangan Hardcode & Ternary Bahasa di UI:**
   - **Dilarang keras** menulis teks UI statis berbahasa Indonesia/Inggris atau pola `locale === 'id' ? ... : ...` di dalam komponen `src/screens/` maupun `src/components/`. Selalu gunakan `t('section.key', params, locale)` atau helper resmi (`tPhase`, `tCourse`, `tScale`, `tTier`, `localizeTechnique`, `localizeRest`, `localizeTask`, `formatActionLogEffect`, dll.).
2. **Larangan Teks Mentah pada Pop-up, Log, & Float Badge:**
   - Setiap string dinamis baru yang dihasilkan oleh `src/engine/` atau `src/store/` untuk `FloatingNumbersFx`, `ActionLogEntry` (`title`, `description`, `specialEffects`), `RestOutcomeModal.specialEffects`, `ConditionTray`, atau `CampusEventModal` **wajib** memiliki terjemahan penuh di `src/engine/i18nActionLog.ts` atau `src/data/locales/*ConditionLocales.ts`.
   - Komponen modal hasil (seperti `RestOutcomeModal.tsx` dan `ActionLogModal.tsx`) wajib melewatkan setiap baris efek melalui `formatActionLogEffect(eff, locale)`.
3. **Aturan Nama Kartu & Deskripsi Kartu Fisik (Hukum #13 & #16):**
   - **Nama Kartu Teknik & Logical Fallacy** wajib memakai **nama Inggris kanonik** di seluruh bahasa (tanpa terjemahan kurung seperti `(Menelan Otoritas Mentah)` dan tanpa embel-embel `(Kartu Eksklusif ...)` pada judul/deskripsi kartu).
   - `description` pada kartu fisik (`FigmaCardView`) wajib **maksimal 1 kalimat bebas rumus** di seluruh 6 bahasa. Rincian angka, syarat, dan formula hanya dicantumkan pada `specialEffect` (`CardInspectorPanel`).
4. **Driver.js Tutorial Target Guardrail (Hukum #15):**
   - Saat merombak atau melokalisasi komponen HUD/modal yang disorot oleh `TutorialGuide.tsx` (`#tutorial-turnin-button`, `#tutorial-execute-button`, `#tutorial-rest-outcome-card`, `#tutorial-confirm-turnin`, `#tutorial-card-TEK_01`, dll.), **dilarang menghapus atau mengganti `id` target maupun `pointer-events-auto`**.
5. **Pengecualian Modul Pelatihan (Hukum #17):**
   - Modul arsip pelatihan (`trainingCode.ts`, `researchSync.ts`, LK-01/LK-02, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx`) dikecualikan dari lokalisasi.

---

## 3. SOP Wajib Saat Menambah Konten / Fitur Baru

### A. Fitur, Layar, atau Modal UI Baru
1. Tambahkan key baru di `src/data/locales/ui_id.ts` terlebih dahulu.
2. Sinkronkan key yang sama persis ke **5 file lainnya**: `ui_en.ts`, `ui_en_slang.ts`, `ui_zh.ts`, `ui_ja.ts`, dan `ui_es_mx.ts`.
3. Panggil `t('section.key', undefined, locale)` di komponen (pastikan tidak ada raw key seperti `common.free` yang tampil karena key hilang).

### B. Kartu Teknik (`TEK_nn`) atau Fallacy (`FAL_nn`) Baru
1. Daftarkan data master di `src/data/teknik.json` / `src/data/fallacyCards.ts` (nama Inggris kanonik, `description` 1 kalimat bebas rumus, `specialEffect` teknis).
2. Tambahkan overlay terjemahan (`description`, `specialEffect`, dan `choice` jika interaktif) ke **5 file** `src/data/locales/data_<locale>.json` (`data_en.json`, `data_en_slang.json`, `data_zh.json`, `data_ja.json`, `data_es_mx.json`).
3. Tambahkan penjelasan ilmiah dunia nyata ke `src/data/teknik_realita.json` serta **4 file** `src/data/locales/real_world_*.json` (`real_world_en.json`, `real_world_es.json`, `real_world_ja.json`, `real_world_zh.json`).
4. Jika kartu menghasilkan *floating badge* atau pesan log baru di `cardEffects.ts` / `gameTurn.ts`, daftarkan polanya di `src/engine/i18nActionLog.ts` dan tambahkan uji ke `src/engine/i18nAudit.test.ts`.

### C. Karakter Baru (`CHR-nn`)
1. Lengkapi data master di `karakter.json` / `expertCharacters.ts`, tugas di `tugas_karakter.json`, briefing di `characterBriefingData.ts`, serta naskah VN di `storyDialogue*.json`.
2. Tambahkan terjemahan bio, trait, tugas (`TSK-cctt`), ending, dan achievement karakter ke **5 file** `src/data/locales/data_<locale>.json`.
3. Tambahkan terjemahan kondisi pasif/spesial ke `conditionLocales.ts` / `dynamicConditionLocales.ts` / `expertConditionLocales.ts`, serta terjemahan efek istirahat/aksi karakter ke `src/engine/i18nActionLog.ts`.
4. Tambahkan terjemahan dialog VN karakter ke `src/data/locales/story_dialogues.json`.

### D. Kondisi, Event Kampus, Istirahat, Ending, & Achievement Baru
- **Kondisi (`ConditionKey` / dinamis):** `src/data/locales/conditionLocales.ts`, `dynamicConditionLocales.ts`, `expertConditionLocales.ts`.
- **Event Kampus (`EVT_nn`):** `data_<locale>.json` + jika memicu badge/log baru → `i18nActionLog.ts`.
- **Istirahat (`IST_nn`):** `data_<locale>.json` + jika menambah entri `restEffects` di `gameTurn.ts` → `REST_EFFECT_TRANSLATIONS` di `i18nActionLog.ts`.
- **Ending (`END_nn`) & Achievement (`ACH_nnn`):** `data_<locale>.json` (+ `achievementCategories.ts` jika menambah kategori baru).
- **Warta Kampus (`CampusBulletinModal`):** ikuti SOP penuh di `.agents/rules/04-warta-update-notes.md` (perbarui ke-6 file `warta_*.ts`).

---

## 4. Persiapan & Catatan L10n (Localization)

### A. Menambah Bahasa Baru (Locale ke-7+)
Jika proyek menambah bahasa baru (mis. `ko`, `fr`, `pt-BR`):
1. Tambahkan kode locale ke union `LocaleId` di `src/data/locales/types.ts` dan daftarkan di `src/engine/i18n.ts` serta pemilih bahasa di `AudioSettingsModal.tsx` & `MainMenuScreen.tsx`.
2. Buat/lengkapi seluruh aset kamus untuk bahasa baru tersebut:
   - `src/data/locales/ui_<loc>.ts` & `warta_<loc>.ts`
   - `src/data/locales/data_<loc>.json` & `real_world_<loc>.json`
   - Blok bahasa baru di `story_dialogues.json`, `conditionLocales.ts`, `dynamicConditionLocales.ts`, `expertConditionLocales.ts`, `achievementCategories.ts`, `tutorialGuideData.ts`
   - Cabang bahasa baru pada seluruh tabel `pick()` di `src/engine/i18nActionLog.ts`.
3. Perbarui regex highlight kata kunci stat di `AnnaFloatingCompanion.tsx` dan tambahkan locale baru ke array `ALL_LOCALES` / `NON_ID_LOCALES` di `src/engine/i18nAudit.test.ts`.

### B. Guardrail Budaya, Tipografi, & Tata Letak L10n
1. **Antisipasi Ekspansi Teks (`es-MX`, `en`, `fr`, dll.):** Kalimat Spanyol dan Inggris formal rata-rata **20–40% lebih panjang** daripada Bahasa Indonesia. Hindari `truncate` pada deskripsi efek penting (gunakan `leading-snug` dengan ruang baris fleksibel) dan selalu uji pada skala laptop `~0.667x` (`03-game-ui.md`) agar tombol dan pill tidak terpotong atau bertabrakan.
2. **Tipografi CJK (`zh`, `ja`, `ko`):** Pertahankan rantai fallback font sistem CJK pada `--font-body` di `src/index.css` dan hindari `tracking-widest` yang membuat glif Hanzi/Kanji melebar tidak wajar.
3. **Konsistensi Persona & Istilah Stat per Locale:**
   - `id`: Energi / Joy / Stres / Pemahaman / Progres
   - `en`: Energy / Joy / Stress / Understanding / Progress
   - `en-slang`: Stamina / Vibe / Panic / Brain Juice / Grind Meter
   - `zh`: 体力 / 愉悦 / 压力 / 理解度 / 进度
   - `ja`: 体力 / メンタル / ストレス / 理解度 / 進捗
   - `es-MX`: Pilas / Ánimo / Estrés / Entendimiento / Avance
   Jangan mencampur istilah antar register dalam satu locale yang sama.

---

## 5. Verifikasi Wajib (Definition of Done i18n)

Setiap perubahan terkait teks, kartu, fitur, atau lokalisasi **wajib** lulus:
1. `cd game; npm test -- --run` — termasuk `src/engine/i18n.test.ts` dan `src/engine/i18nAudit.test.ts`.
2. `cd game; npm run build` (`tsc -b && vite build`) — memastikan kelengkapan tipe `UiDictionary` di semua 6 file `ui_*.ts` dan `warta_*.ts` tanpa error kompilasi.
