# Balance Check Report: Sistem Tugas & Mata Kuliah V2 + Fase Penutup

## Data Sources Analyzed
- `game/src/data/constants.ts` (v2.4.0)
- `game/src/data/optionalTasksData.ts` (9 Tugas Opsional Universal: 4 Organisasi, 3 Penelitian, 2 Perlombaan)
- `game/src/data/closingPhaseCards.ts` (`TEK_59` `Homecoming Break`, `TEK_60` `Me Time`)
- `game/src/data/tugas_karakter.json` (255 tugas wajib pada 12 karakter, 0 pelanggaran matkul pasif)
- `game/src/engine/tasks.ts`, `game/src/engine/grade.ts`, `game/src/engine/technique.ts`, `game/src/engine/rest.ts`
- `npx tsx scripts/simulate.ts` (10-persona baseline run check)

## Health Summary: HEALTHY

Seluruh sistem (kemunculan tugas berjendela, nilai matkul pasif rata-rata aktif baik di KHS maupun proyeksi tengah-run, 3 jalur Tugas Opsional, serta dual-path Fase Penutup) beroperasi seimbang tanpa infinite loop, tanpa soft-lock, dan tanpa duplikasi SKS. Dua rekomendasi P2 telah diterapkan langsung:
1. **Filter & Fallback `Penelitian` (`tasks.ts`, `taskV2ActionsHelper.ts`)**: `rollOptionalTaskOffer` kini mengecualikan tawaran `Penelitian` saat `isClosingPhase === true` atau `hasActiveMandatoryTasks === false`, dan `applyOptionalTaskTurnIn` memberi fallback `+10` Pemahaman ke matkul aktif dengan pemahaman terendah bila tugas riset rampung setelah seluruh tugas wajib selesai.
2. **Bonus Penyelesaian `"Lanjut Mempelajari [Matkul]"` (`grade.ts`, `runResolution.ts`, `constants.ts`)**: Menyelesaikan tiap target `"Lanjut Mempelajari [Matkul]"` pada `120` Pemahaman memberikan `+500` skor (`CLOSING_STUDY_COMPLETION_SCORE_BONUS = 500`) di `calcFinalScore`, mengapresiasi pemain *completionist* Fase Penutup tanpa meniadakan nilai strategi *Early Finish* (`850/babak`).

---

## Outliers Detected
| Element / Variable | Expected Baseline | Actual Value | Impact & Severity |
|---|---|---|---|
| `EARLY_COMPLETION_PHASE_BONUS` (850 × sisa babak) | Sekitar `+3.000` s.d. `+8.000` poin kompensasi untuk *early clear* di Siklus 13–15 | `11 babak × 850 × 1.25 = +11.688` skor (Siklus 14 Pagi); `15 babak × 850 × 1.25 = +15.938` (Siklus 13 Pagi) | **Medium** — Secara *leaderboard score*, *Selesaikan Sekarang* hampir selalu unggul mutlak dibanding melanjutkan Fase Penutup, meski *Fase Penutup* lebih unggul untuk kejar IPK 4.00 & pemulihan *Stres/Joy*. |
| `Perlombaan` kumulatif 5 tingkat (`Universitas` → `Internasional`) | Bonus IPK progresif dengan investasi besar (`+0.03..+0.15` per tier) | Kumulatif 5 tier = `+0.40` IPK (`245` Pemahaman total + `350` Progres total), dengan `optionalUnderstanding` terpisah | **Low (Healthy Trade-off)** — Karena total target sangat tinggi (`245U / 350P`), mencapai tingkat `Internasional` dari nol membutuhkan ~8–12 aksi khusus, menjaga risiko-imbalan tetap wajar (tidak ada akses instan ke 4.00 tanpa pengorbanan aksi). |
| `Homecoming Break` (`TEK_59`) dalam Fase Penutup | Kartu *Life Quality* sekali pakai (*Exhaust*) untuk menutup run lebih santai | `+8 Energi, +5 Joy, -6 Stres`, hapus debuff sementara, lompati **8 babak** (2 siklus) bebas penalti bolos | **Low** — Kuat sebagai tombol "fast-forward sehat" saat IPK sudah aman, namun tidak bisa diulang (*permanent exhaust*) sehingga bebas dari infinite skip exploit. |
| `Penelitian` *Splash* vs `Organisasi` di Fase Penutup | Keduanya tetap bernilai meski seluruh tugas wajib tuntas | `Organisasi` (`25–35P`) -> `Joy +2, Stres -2`; `Penelitian` (`35–40P`) -> `0` hasil jika tugas wajib aktif sudah `0` | **Low** — Di Fase Penutup murni (0 tugas wajib aktif), tawaran `Penelitian` tidak punya target *splash*, sehingga pemain rasional hanya mengambil `Organisasi` atau `Perlombaan`. |

---

## Degenerate & Dominant Strategies
- **Early-Clear Speedrun Score Maximization**: Memprioritaskan penyelesaian seluruh tugas wajib secepat mungkin di Siklus 12–13 lalu memilih *Selesaikan Sekarang* menghasilkan lonjakan skor efisiensi `+11.688` s.d. `+15.938` poin pasca-multiplier `1.25×` Victory — hampir dua kali lipat total skor normal rata-rata di `simulate.ts` (`3.495–15.075`). Sebaliknya, memilih *Lanjutkan Bermain* baru menguntungkan bila pemain mengejar batas IPK tertentu (mis. 3.80 -> 4.00 lewat *Lanjut Mempelajari* + `Perlombaan`) atau butuh memulihkan *Joy/Stres* untuk menghindari *Ending* non-optimal.
- **No Infinite Resource Loop on `TEK_59` & `TEK_60`**: Baik `Homecoming Break` (`TEK_59`) maupun `Me Time` (`TEK_60`) memiliki `exhaustMode: 'permanent'` serta hanya disuntikkan 1 salinan ke deck ketika pemain memilih *Lanjutkan Bermain*. Tidak ada jalur pengulangan energi/reroll tak terbatas.

---

## Progression & Economy Curve Health
- **Early Phase (Siklus 1–4)**: Tugas awal hanya muncul di mata kuliah aktif (`totalActiveSessions > 0`), bebas tugas hantu di matkul pasif, dan `OPTIONAL_TASK_POOL` baru membuka tawaran mulai Siklus 2 dengan peluang `24%` per pergantian hari sehingga fokus pemain tetap terjaga di tugas kuliah wajib.
- **Mid Phase (Siklus 5–12)**: *Soft cap* `4` tugas wajib aktif menjaga beban mental terkendali (`MENTAL_BURDEN_THRESHOLD = 6`), sementara beat wajib yang melewati `appearanceWindow.endCycle` tetap menembus *soft cap* agar narasi dan Tugas Akhir tidak pernah macet. Tawaran `Organisasi` (`Joy +2, Stres -2`) dan `Penelitian` (`+20U/+15P`) bertindak sebagai katup pemulihan vitalitas maupun akselerator progres.
- **Late & Closing Phase (Siklus 13–16)**: Non-guaranteed mandatory task membeku mulai Siklus 14 sehingga tidak ada tugas dadakan menjelang akhir semester. Jika seluruh kewajiban tuntas sebelum Siklus 16 Malam, pemain memilih antara skor efisiensi `850/babak` atau Fase Penutup (`Energi ×0.5`, `Pemahaman ×0.7`, bebas istirahat negatif, 0 beban mental dari `"Lanjut Mempelajari [Matkul]"`).

---

## Prioritized Tuning Recommendations
| Priority | Parameter / Mechanic | Current State | Recommended Adjustment | Intended Impact |
|---|---|---|---|---|
| **P2** | Filter Tawaran `Penelitian` saat `allMandatoryTasksCompleted === true` | `rollOptionalTaskOffer` masih dapat menawarkan `Penelitian` di Fase Penutup walau target tugas wajib aktif sudah `0` | Kecualikan kategori `'Penelitian'` ketika tidak ada tugas wajib `ACTIVE`/`QUEUED` (atau fallback +10 Pemahaman matkul terendah jika selesai di Fase Penutup) | Mencegah tawaran tugas opsional "kosong hadiah" selama Fase Penutup |
| **P2** | Penyetaraan Daya Tarik Skor `Continue` vs `Early Finish` (`850/babak`) | `Early Finish` unggul jauh secara poin mentah (`~11k–16k`), sementara `Continue` unggul secara IPK & *Joy/Stres* | Pertahankan `850` sesuai desain saat ini, dan pantau metrik leaderboard pasca-playtest apakah bonus skor `500` per `"Lanjut Mempelajari"` yang mencapai `120` Pemahaman diperlukan untuk menyeimbangkan skor *completionist* | Menjadikan dua opsi Fase Penutup seimbang baik bagi pemburu IPK maupun pemburu skor |
