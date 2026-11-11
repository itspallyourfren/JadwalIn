# Spesifikasi: Paket QoL & Fitur v2.3 (Anna Advisor · Proyeksi Nilai · Gaya Main · Koleksi Meja)

- **Status**: DRAFT — menunggu persetujuan (lihat §7 Keputusan Terbuka)
- **Arsitektur**: Vertical Slice (`data` ← `engine` ← `store` ← `screens/components`), semua logika berupa fungsi murni di `src/engine/`
- **Urutan eksekusi**: Slice A (Proyeksi) → B (Anna) → C (Gaya Main) → D (Koleksi Meja). Seni aset D bisa dikerjakan paralel.
- **Prinsip lintas-fitur**: tidak mengubah skema payload `researchSync.ts`/MAPS-15; tidak menambah dependency; tidak ada kode internal (`TEK_`, `END_`, `ACH_`, `CHR-`) di teks pemain; teks ≥ `text-xs` (komponen baru ≥ matriks 03); tanpa blur/gradasi.

---

## 0. Temuan Audit (dasar rencana)

| Temuan | Dampak ke rencana |
|---|---|
| [`AcademicSidebar.tsx`](file:///d:/JadwalIn/game/src/screens/AcademicSidebar.tsx#L93-L105) **sudah** menampilkan nilai proyeksi per matkul lewat `getProjectedGrade` (nilai berbobot terbesar). | #3 bukan fitur baru, tapi **peningkatan**: IPK sementara, kisaran nilai jujur, dan "kurang berapa poin untuk naik". |
| Nilai akhir adalah **undian berbobot** (`rollGrade`: Joy>7 reroll, Stres≥8 turun 25%, clutch turun 1 tingkat). | Proyeksi harus ditampilkan sebagai **kisaran**, bukan angka pasti, agar tidak menyesatkan. |
| Sprite Anna (13 pose) + tipe `AnnaPose` hanya hidup **lokal di `MainMenuScreen.tsx`**. | Ekstrak ke data bersama sebelum dipakai di meja belajar (edit > buat baru). |
| `GameplayScreen.tsx` = **866 baris**, `useGameStore.ts` = 935, `gameTurn.ts` = 936. | Semua logika baru wajib di file terpisah; `GameplayScreen` hanya boleh bertambah ±10 baris (mount komponen). |
| Arketipe MAPS-15 (4 tipe), `topCards`, `categoryCounts` **sudah ada** tetapi hanya tampil di tab *Cermin Regulasi Diri* (mode pelatihan) dan bersifat alat riset. | #5 harus **terpisah, game-based, dan tidak menyentuh MAPS-15**; hindari dua "tipe kepribadian" yang membingungkan peserta pelatihan. |
| `RunSummary` menyimpan `actionHistory`, `finalDeck`, `courseGrades`, `absenceCount`, dll. | #5 & #7 bisa **diturunkan (derive) dari arsip** tanpa field baru. |
| `archive` sudah punya `unlockedEndings`, `unlockedAchievements`, `completedRuns`. | #7: status buka item **tidak disimpan**, selalu dihitung dari arsip (satu sumber kebenaran). |
| ⚠ Copy Warta v2.2 menulis tier Perunggu 38 / Perak 52 / Emas 44 / Paripurna 24, tetapi `achievements.json` berisi **31 / 74 / 38 / 15** (total sama-sama 158). | Perlu diverifikasi & dikoreksi (Slice 0). Terlihat langsung oleh pemain. |
| Meja belajar = **satu gambar latar datar** (`tabletop_game.webp`) + varian per karakter Expert. | Item meja harus berupa **overlay sprite** pada titik jangkar tetap, bukan edit latar. |

---

## 1. Slice 0 — Persiapan Kecil

1. Ekstrak `AnnaPose` + `ANNA_SPRITES` dari `MainMenuScreen.tsx` ke `src/data/annaSprites.ts` (MainMenu mengimpor kembali; perilaku sama).
2. Verifikasi jumlah tier piagam (hitung dari `achievements.json`), lalu koreksi `ACHIEVEMENT_BULLETIN_HIGHLIGHTS` dan teks di `BulletinPageV22` bila memang salah.

**Verifikasi**: `tsc -b`, `vitest run`, tampilan Menu Utama identik.

---

## 2. Slice A — Proyeksi Nilai & IPK Sementara (peningkatan #3)

**Tujuan**: pemain tahu "posisiku sekarang" dan "apa yang menaikkan nilaiku", tanpa jargon dan tanpa janji palsu.

**Engine** (`src/engine/gradeProjection.ts`, murni, **tidak memakai RNG**):
- `getGradeRange(understanding, ctx)` → `{ likely: Grade, low: Grade, high: Grade }` dari `GRADE_TABLE` (ambil nilai berbobot ≥ ambang peluang; `likely` = bobot terbesar, konsisten dengan `getProjectedGrade`).
- `getPointsToNextGrade(understanding, ctx)` → `{ nextGrade, pointsNeeded } | null`.
- `getProjectedGpa(run)` → `{ expected, low, high }` memakai kurikulum karakter, nilai tugas parsial (`calcPartialGrade`), dan bobot SKS; matkul pasif mengikuti logika interpolasi yang sudah ada.
- Aturan: untuk nilai `likely` hasilnya **harus sama** dengan `getProjectedGrade`; fungsi bersifat monoton terhadap pemahaman.

**UI** (komponen baru kecil, dipasang di laci `AcademicSidebar`):
- Header laci: stempel **"Perkiraan IPK 3,2 (kisaran 2,9–3,5)"**.
- Per matkul: nilai utama + keterangan kecil "bisa juga A-" dan "kurang 6 poin lagi untuk naik ke A-".
- Label wajib berbunyi **perkiraan** (nilai asli diundi saat semester ditutup). Tanpa rumus.
- Opsional (ditunda sampai Slice A lolos uji layout): chip IPK mini di header `PinnedTasksDocket`.

**Pengujian**: konsistensi dengan `getProjectedGrade`, monoton, tidak mengonsumsi RNG, kasus matkul pasif/tanpa tugas, tugas parsial, IPK ∈ [0, 4].

**Catatan penelitian**: informasi ini adalah umpan balik bagi pemain; di sesi pelatihan tidak mengubah payload telemetri.

---

## 3. Slice B — Memo Anna (Mini-Advisor di Meja) (#1)

**Tujuan**: pemain non-gamer tidak merasa sendirian saat dilema; saran singkat, kontekstual, berbasis keadaan nyata permainan.

**Data** (`src/data/annaAdviceData.ts`): daftar aturan berprioritas, tiap aturan punya `id`, kondisi, 2–3 varian teks (1 kalimat, santai), `pose: AnnaPose`.

**Engine** (`src/engine/annaAdvice.ts`, murni): `pickAnnaAdvice(run, memory) → { id, text, pose } | null`.
- Pemicu awal (semua dari state yang sudah ada): Stres ≥ `HIGH_STRESS_THRESHOLD`; Energi ≤ 2; Joy ≤ 2 (cegah rantai apatis); tenggat tugas ≤ 2 babak; Tugas Akhir baru turun; beban pikiran mendekati ambang; **presensi bolos sudah 1× (peringatan, tanpa kata "Ending")**; kartu Kesesatan Logika di tangan; peluang Aturan 85%; awal Malam (tidur vs begadang); transisi bab.
- Anti-spam: maksimal 1 saran per babak, jeda per `id` (mis. 4 babak), prioritas keselamatan (burnout/presensi) menang atas tips.
- Variasi teks memakai `createRng` berbenih (kosmetik, tetap deterministik).

**UI** (`AnnaAdvisorMemo.tsx`): stiker memo kecil berisi avatar Anna; titik penanda saat ada saran baru; klik membuka balon 1 kalimat; menutup sendiri. Tidak menahan alur, tidak memakan babak, bukan modal.
- Posisi jangkar ditentukan lewat uji tabrakan pada 1920×1080 dan skala 0,667× (hindari `PinnedTasksDocket`, `CardFan`, `CardInspectorPanel`, `GameplayBottomControls`).
- Toggle `isAnnaAdviceEnabled` (default aktif) di `useSettingsStore` (bump `version` + `migrate`).
- **Nonaktif otomatis** di mode tutorial (agar tidak bentrok dengan Driver.js).
- Mounting di `GameplayScreen` ≤ 10 baris.

**Pengujian**: tabel kondisi → saran, prioritas, jeda, tidak ada kode internal/kata terlarang di semua teks (tes pemindai teks), determinisme.

---

## 4. Slice C — Rapor Gaya Main (#5)

**Tujuan**: hasil bermain diterjemahkan jadi cerita tentang *gaya belajar pemain di game*, berbasis teori tetapi luwes — tidak ada gaya "salah", semuanya punya kekuatan + satu saran naik level.

**Posisi terhadap MAPS-15**: berdiri sendiri. Tidak membaca/menulis payload riset, tidak mengganti arketipe MAPS. Diturunkan dari `actionHistory`, kategori kartu (`TechniqueCategory`), `finalDeck`, `absenceCount`, nilai & tugas tuntas.

**Lima sumbu (0–100, ambang lunak)** — nama ramah awam, teori hanya sebagai catatan kecil:

| Sumbu | Dibaca dari | Dasar teori (catatan kecil) |
|---|---|---|
| **Ritme** | sebaran progres antar-siklus (mencicil vs menumpuk) | efek jeda belajar (spacing) |
| **Metode** | proporsi & variasi kategori *Metode Belajar Kognitif* | retrieval practice, interleaving |
| **Eksekusi** | kartu *Strategi Eksekusi & Fokus*, mulai dini relatif tenggat | implementation intentions |
| **Pemulihan** | kartu *Kesehatan & Pemulihan*, istirahat vs Stres | pemulihan & regulasi emosi pada prokrastinasi |
| **Teman Belajar** | kartu *Belajar Bersama & Bantuan*, kehadiran kuliah | dukungan sosial/akuntabilitas |

**Keluaran** (satu kartu "Gaya Main" di layar akhir):
1. **Gelar utama** + 2 lencana kecil, dipilih dari sumbu dominan dan **perilaku khas**: mis. *Si Pencicil Teratur*, *Pejuang Detik Terakhir* (turn-in dekat tenggat/Aturan 85%), *Si Penyelam Fokus*, *Pemulih Bijak*, *Kolektor Metode*, *Si Nekat Begadang*, *Serba Seimbang* (cadangan).
2. **3 Kartu Andalan** + satu kalimat "ilmu di baliknya" dari data realita yang sudah ada.
3. **Satu saran naik level** dari sumbu terlemah, ditulis sebagai kebiasaan dunia nyata (menjembatani ke transfer-skill).
4. Bahasa selalu apresiatif; tidak ada skor "buruk".

**Engine** (`src/engine/playStyle.ts`, murni): `evaluatePlayStyle(runSummary) → PlayStyleProfile | { insufficientData: true }` (arsip lama tanpa `actionHistory` menampilkan "data belum cukup").

**UI**: bagian/tab baru di `EndingScreen` Tahap 2 (untuk semua mode). Tata letak ramah tangkapan layar (tanpa dependency ekspor gambar).

**Pengujian**: fixture per gelar, kasus batas (run sangat pendek, ending kalah), determinisme, tidak ada teks berkode.

---

## 5. Slice D — Koleksi Meja (Gantungan Kunci & Pajangan) (#7)

**Tujuan**: kemajuan jangka panjang terasa nyata di meja belajar; kegagalan pun diberi penghargaan (pembingkaian *growth mindset*).

**Prinsip**: status buka **diturunkan dari arsip** (`getUnlockedDeskItems(archive)` murni, tanpa state baru). Satu-satunya state baru: pilihan item yang dipajang (`equippedDeskItems`) di `useSettingsStore` (persist, bump `version`).

**Taksonomi (usulan)**

| Jenis | Jumlah | Syarat buka |
|---|---|---|
| **Gantungan Kunci Karakter** | 12 | selesaikan 1 run dengan karakter itu (apa pun hasilnya) |
| **Stempel/Stiker Ending** | 10 | capai ending tersebut; ending kalah dibingkai positif (mis. plester "istirahat itu penting", jam weker, buku setengah jadi) |
| **Pajangan Pencapaian Penting** | ±11 | piagam **Paripurna** terpilih (lihat bawah) |

Pajangan (usulan, dari 15 piagam Paripurna): IPK 4,00 → *Piala Mini*; Wisudawan Teladan → *Toga Mini*; 12 Karakter → *Foto Angkatan*; 10 Ending → *Kompas Perjalanan*; 39 Teknik → *Tumpukan Buku Catatan*; Mahasiswa Legendaris → *Bingkai Legendaris*; Master Regulasi Diri → *Cermin Kecil*; Streak 5 Tier S → *Lencana Dinasti*; Presensi Paripurna → *Jam Absen Emas*; Ensiklopedia Kesesatan → *Kaca Pembesar*; 58 Kartu → *Kotak Kartu*. Daftar final dibahas dengan pemain/peneliti (apa yang "terasa penting").

**Penempatan**: 3 jenis slot di meja (gantungan 1–2, stempel/stiker 2, pajangan 2). **Gantungan karakter yang sedang dimainkan otomatis terpasang**; sisanya dipilih di modal *Koleksi Meja* (entri dari Menu Utama atau tab di Galeri Arsip). Koordinat jangkar disimpan sebagai konstanta dan diuji tidak bertabrakan dengan HUD.

**Momen reveal**: di `EndingScreen`, item baru muncul sebagai "Item Meja Baru!" (memakai pola toast piagam; bukan perubahan state gameplay).

**Anggaran aset (wajib)**: ±33 sprite WebP transparan, ≤ 30 KB/buah (total ≤ 1,5 MB), hanya item terpasang yang dimuat (lazy). Tidak boleh memperburuk bobot `public/` yang sudah 236 MB.

**Performa**: gambar statis, animasi ayun hanya CSS ringan dan mati pada `prefers-reduced-motion`.

**Pengujian**: tabel arsip → item terbuka, penguncian slot, migrasi store, semua item punya aset yang ada (tes keberadaan file), tidak ada kode internal di nama item.

---

## 6. Risiko & Mitigasi

| Risiko | Mitigasi |
|---|---|
| Saran Anna **membiaskan data riset** (mengubah perilaku yang sedang diukur MAPS-15) | Keputusan terbuka #1: nonaktif di run pelatihan, atau minimal di Run 1 (baseline) |
| Dua "tipe pemain" (MAPS vs Gaya Main) membingungkan | Nama & bingkai berbeda ("Gaya Main di game ini" vs "Cermin Regulasi Diri"); keputusan terbuka #2 |
| Proyeksi dianggap janji nilai | Selalu bertanda "perkiraan" + kisaran |
| Overlay meja menabrak HUD | Spike visual 0,667× sebelum implementasi D |
| `GameplayScreen` menembus 1.000 baris | Semua logika di file baru; mount ≤ 10 baris |
| Aset membengkak | Anggaran 1,5 MB + lazy load |
| Nama baru melanggar Hukum #3 | Daftarkan ke glossary lebih dulu (lihat §8) |

---

## 7. Keputusan Terbuka

1. **Anna Advisor di sesi pelatihan**: nonaktif seluruhnya / nonaktif hanya Run 1 / pilihan fasilitator?
2. **Gaya Main di sesi pelatihan**: tampil juga, atau hanya mode reguler?
3. **Gantungan karakter**: syarat buka = selesaikan run apa pun, atau harus menang?
4. **Sumber aset seni** (±33 sprite): digambar sendiri atau dibuat dengan generator gambar agar gaya seragam?
5. Daftar final Pajangan Pencapaian (apakah ada piagam non-Paripurna yang "terasa penting"?).

---

## 8. Nama Baru untuk Glossary (didaftarkan sebelum kode)

`annaAdvice` · `pickAnnaAdvice` · `isAnnaAdviceEnabled` · `getGradeRange` · `getPointsToNextGrade` · `getProjectedGpa` · `PlayStyleAxisKey` · `PlayStyleProfile` · `evaluatePlayStyle` · `DeskItemId` · `DeskItem` · `getUnlockedDeskItems` · `equippedDeskItems` · komponen `AnnaAdvisorMemo` · `DeskCollectionModal` · `PlayStyleCard`.

---

## 9. Definition of Done (per slice)

`npx tsc -b` bersih · `npx vitest run` 100% · `npm run build` bersih · semua file < 1.000 baris · pemeriksaan visual skala 0,667× tanpa tabrakan/teks terpotong · tidak ada perubahan pada `researchSync.ts` · satu commit atomik per slice di branch `prototype`.
