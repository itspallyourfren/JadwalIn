# Plan: Card Balance & Paripurna Rework V2

1. [ ] Update `game/src/data/teknik.json` (`TEK_39`, `TEK_33`, `TEK_58`, `TEK_30`, `TEK_21`, `TEK_52`).
2. [ ] Update engine logic:
   - `game/src/engine/deck.ts` (`TEK_58` threshold `< 60`).
   - `game/src/engine/cardEffects.ts` (`TEK_39` universal purify, stats, no stress penalty, `TEK_58` new output & `jam_terbang`).
   - `game/src/engine/technique.ts` (`buff_sleep_clarity`, `buff_prime_focus`, `jam_terbang`, `TEK_33` 4-phase rework, `TEK_30` `4*N`).
   - `game/src/engine/techniqueStats.ts` (parity WYSIWYG untuk semua perubahan di atas).
3. [ ] Update & jalankan unit tests engine (`technique.test.ts`, `technique_balancing.test.ts`, `cardEffects.test.ts`, `cardV2Integration.test.ts`, `v2BalanceParity.test.ts`).
4. [ ] Update i18n 6 bahasa (`conditionLocales.ts`, `data_*.json`, `i18nActionLog.ts`) & Warta Kampus (`warta_*.ts`).
5. [ ] Verifikasi akhir: `npm test -- --run` dan `npm run build`.
