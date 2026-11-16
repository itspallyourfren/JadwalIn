# Plan: Balance Tweak V1 (FINAL)

Spec: `docs/SPEC_BALANCE_TWEAK_V1.md`. Branch: `prototype`. Setiap task diakhiri `cd game; npm test -- --run` dan `npm run build`, lalu commit atomik (`git add <file spesifik>`).

## Dependensi

```mermaid
flowchart TD
  T0 --> T1 --> T2
  T0 --> T4
  T1 --> T4 --> T5
  T0 --> T6
  T0 --> T7
  T0 --> T8
  T0 --> T9a["T9a Pia engine"] --> T9b["T9b Simulasi Pia"]
  T10 --> T11
  T2 --> T12
  T5 --> T12
  T6 --> T12
  T7 --> T12
  T8 --> T12
  T9b --> T12
  T11 --> T12 --> T13
```

## Tasks

| ID | Task | File utama | Verifikasi |
|---|---|---|---|
| T0 | Audit read-only: lokasi efek TEK_01–38, pemilih istirahat, mekanisme "1× per Chapter", frekuensi `rollCampusEvent`, perhitungan Zone/Calm Noon/Task Freeze, urutan multiplier | (catatan di tasks/) | Daftar file:baris lengkap |
| T1 | Kartu §2 (data + efek + rename Rule of 85, Prime Time `untilChapter`, Side Hustle 1×/Chapter) | `teknik.json`, `cardEffects.ts`, `deck.ts`, `gameTutorial.ts` | `cardEffects.test.ts`, `deck.test.ts`, `cardV2Integration.test.ts`, `gameTutorial.test.ts` |
| T2 | i18n kartu + docs | 5 `data_*.json`, `i18nActionLog.ts`, `docs/SPEC_KARTU_TEKNIK_V2.md` | `i18nAudit.test.ts` |
| T4 | Glossary + `getCardLockBadges` + `cardLockMode` (versi persist + migrate) | `02-naming-glossary.md`, `engine/*`, `store/*` | Tes: pakai di Cycle 6 → 3; Cycle 9 → hilang; permanent tanpa angka; Spaced Echo tertunda |
| T5 | `CardLockBadges.tsx` + key `ui_*.ts` ×6 | `components/`, `data/locales/ui_*.ts` | Render test, cek 0.667×, tanpa kode ID, tanpa tabrakan |
| T6 | Karakter §5 (Fabian, Nirmala, Divan, Celyn, Sheva, Raden) | `karakter.json`, `constants.ts`, engine terkait, overlay | Tes distribusi Raden (seeded), tes tiap karakter |
| T7 | Nilai §7: split band, `min(U,120)`, `OVERCAP_SCORE_PER_10` | `grade.ts`, `constants.ts` | `grade.test.ts` + tes Rendra cap 200 + `ending.test.ts` |
| T8 | Kondisi dan istirahat §8 | `kondisi.json`, `istirahat.json`, engine, `*ConditionLocales.ts` | `conditionTray.test.tsx`, `gameStore.test.ts` |
| T9a | Pia §6 (angka 10 reaksi + teks 6 locale + `PiaReagentModal`) | `expertMechanics.ts`, overlay, `kondisi.json` | `expertMechanics.test.ts` |
| T9b | Skrip simulasi seeded 1.000 run per reaksi | `scripts/` (bukan `src/`) | Semua reaksi dalam ±10% median; jika tidak, kembali ke T9a |
| T10 | Perbaikan EVT_04/09/12 | `event_kampus.json`, overlay | `campusEvent.test.ts` |
| T11 | Event baru EVT_13–20 + engine (status, perpanjangan tenggat, cabang acak, syarat matkul) | `event_kampus.json`, `eventConditionTranslations.ts`, engine event | Tes tiap event; EVT_20 deterministik per seed; Float Badge muncul |
| T12 | Warta 6 locale (P.01 + P.02), naikkan versi | `warta_*.ts`, `ui_*.ts`, `package.json` | `patchNotesData.test.ts`, seluruh suite, `vite build` |
| T13 | Tabel selisih untuk update Google Sheets | `docs/balance_v1_sheet_diff.md` | Disetujui pengguna |

## Urutan Eksekusi

T0 → T1/T2 → T4/T5 → T6 → T7 → T8 → T9a/T9b → T10 → T11 → T12 → T13.
