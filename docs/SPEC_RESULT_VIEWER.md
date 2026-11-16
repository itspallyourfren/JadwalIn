# Spesifikasi Sistem: Local Gameplay Result Viewer (`docs/SPEC_RESULT_VIEWER.md`)

**Status:** Draft Arsitektur (Menunggu Persetujuan)  
**Target:** Peneliti & Developer (Lokal / Dev Mode via `?preview=viewer`)  
**Tujuan:** Menyediakan alat baca lokal di dalam aplikasi *Jadwal-In!* untuk men-*decode* kode hasil gameplay (`replayBundleBase64` maupun JSON mentah dari Tab `Full_Gameplay_Record` Google Sheets) menjadi tampilan inspeksi riwayat permainan lengkap secara instan, deterministik, dan bebas ketergantungan server.

---

## 1. Tujuan & Kriteria Keberhasilan
1. **Satu Langkah Baca (*Paste & Inspect*)**: Peneliti cukup menyalin kode `replayBundleBase64` dari Google Sheets, menempelkannya (*paste*) di Result Viewer lokal, dan langsung melihat seluruh riwayat permainan (KHS, Deck Akhir, Top 3 Kartu, Gaya Bermain, dan Log Aksi per babak).
2. **Selalu Bisa Dibaca (*Version-Resilient*)**: Format decoder (`v: 3` dan fallback) memvalidasi skema secara aman, mendukung UTF-8 penuh (`TextDecoder`), dan tetap menampilkan data parsial atau pesan error diagnostik yang jelas apabila kode terpotong/rusak.
3. **Zero UI Duplication (Ponytail YAGNI)**: Mereuse penuh komponen inspeksi produksi yang sudah teruji (`ArchiveRunDetailModal`, `ArchiveRunActionLog`, `PlayStyleCard`, `evaluateMaps15`).
4. **Zero Impact ke Pemain Publik**: Layar viewer berada di `src/prototype/ResultViewerScreen.tsx` dan di-*lazy-load* melalui `?preview=viewer` (serta pintasan dev-only saat `import.meta.env.DEV`), sehingga tidak mengganggu alur pemain normal.

---

## 2. Arsitektur (Vertical Slice)

```
[Google Sheets: Full_Gameplay_Record]
   └─ kolom `replayBundleBase64` (atau `actionHistoryJson`)
          │  (Copy-Paste lokal)
          ▼
[src/prototype/ResultViewerScreen.tsx]   <-- Akses via ?preview=viewer
   ├─ Input Kode + Validasi + Riwayat Lokal (session/localStorage)
   ├─ Memanggil pure engine: parseGameplayResultCode(rawInput)
   │      │
   │      ▼
   │  [src/engine/replayDecoder.ts]      <-- Fungsi murni (tanpa React/DOM)
   │      ├─ decodeUtf8Base64()
   │      ├─ Validasi skema bundle (v3)
   │      ├─ Hidrasi RunSummary lengkap
   │      └─ Hitung ulang evaluateMaps15() jika belum ada
   │
   └─ Render langsung [src/components/ArchiveRunDetailModal.tsx]
          ├─ Tab DECK (Deck Akhir, Top 3 Kartu, Latensi Keputusan)
          ├─ Tab TRANSCRIPT (IPK, Nilai Matkul, Daftar Tugas)
          ├─ Tab PLAY_STYLE (PlayStyleCard & Arketipe)
          └─ Tab ACTION_LOG (ArchiveRunActionLog kronologis per babak)
```

---

## 3. Kontrak Data & Engine (`src/engine/replayDecoder.ts`)

### Input yang Didukung
1. **Kode `replayBundleBase64`**: String Base64 UTF-8 yang dihasilkan `researchSync.ts` (`eyJ2Ijoz...`), otomatis dibersihkan dari spasi/tanda kutip pembungkus hasil copy-paste Google Sheets.
2. **JSON Mentah (Opsional/Fallback)**: Objek JSON langsung hasil decode bundle (`{"v":3,"runId":...}`), untuk mempermudah inspeksi file JSON lokal.

### Output (`ReplayDecodeResult`)
```ts
export type ReplayDecodeResult =
  | {
      ok: true
      run: RunSummary
      meta: {
        version: number
        seed: number
        characterId: CharacterId
        endingId: EndingId
      }
    }
  | {
      ok: false
      error: string
    }
```

### Pemetaan ke `RunSummary`
- `runId`, `characterId`, `endingId` (`finalEndingId`), `finalGpa`, `finalScore`
- `finalStress`, `finalEnergy`, `finalJoy` dari `bundle.stats`
- `finalDeck` dari `bundle.deck`
- `courseGrades`, `courseUnderstanding` dari bundle
- `activeTasks` dipetakan ke `TaskRunState[]` dengan fallback aman untuk field opsional (`remainingBabak`, `lifespanBabak`, `progressHistory`)
- `actionHistory` dipetakan ke `ActionLogEntry[]`
- `completedTasksCount` dihitung dari tugas berstatus `'COMPLETED'`
- `finalCycle` diturunkan dari `actionHistory`
- `maps15` dihitung ulang secara deterministik melalui `evaluateMaps15()` bila tidak tersedia di bundle.

---

## 4. Batasan (*Out of Scope*)
- Tidak membangun server backend atau integrasi Google Sheets API langsung (tetap 100% lokal copy-paste demi kesederhanaan dan privasi).
- Tidak memodifikasi komponen `ArchiveRunDetailModal.tsx` maupun format payload `researchSync.ts` yang sudah berjalan di production.
- Tidak menambah dependency npm baru.

---

## 5. Rencana Verifikasi
1. **Unit Test (`src/engine/replayDecoder.test.ts`)**:
   - Round-trip test: `buildOpenResearchPayload(...)` → ambil `replayBundleBase64` → `parseGameplayResultCode(...)` harus menghasilkan `ok: true` dengan `RunSummary` yang identik (termasuk karakter UTF-8, `courseGrades`, `tasks`, `actionHistory`, dan `maps15`).
   - Negative test: string kosong, Base64 rusak/terpotong, JSON bukan bundle replay → harus mengembalikan `ok: false` dengan pesan error informatif tanpa melempar exception.
2. **Build & Full Test Suite**: `npm run build` (`tsc -b && vite build`) dan `npm test -- --run` lulus 100%.
