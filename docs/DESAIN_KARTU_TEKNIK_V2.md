# DESAIN LENGKAP — Kartu Teknik V2 (stat, efek khusus, risiko)

> Pelengkap `SPEC_KARTU_TEKNIK_V2.md` (mekanik & arsitektur). Dokumen ini = **isi kartu** yang siap dipindah ke Google Sheets (kolom sama dengan `teknik.json`).
> ⚠️ **Revisi:** efek yang mengubah tangan/tumpukan (TEK_41, 42, 45, 46, 48, 51, 54) di §4 **digantikan** oleh `SPEC_KARTU_V2_TANGAN.md` §7, karena memainkan kartu menghabiskan babak dan harus berlaku di babak berikutnya.
> Status: **DRAFT balancing awal**. Angka final divalidasi oleh `simulation.test.ts` + `technique_balancing.test.ts` setelah masuk Sheet.

## 1. Kalibrasi dari Kartu yang Sudah Ada (audit `teknik.json`, 32 kartu reguler)

Rumus ukur sederhana (bukan rumus di game): `Nilai = Pemahaman + 0,6 × Progres`, `Biaya = −Energi + 0,8 × Stres − 0,8 × Joy`.

| Rarity | Rata-rata Nilai | Rata-rata Biaya | Rasio Nilai/Biaya |
|---|---|---|---|
| Tinggi | 8,7 | 6,6 | ≈ 1,3 |
| Sedang | 10,5 | 6,9 | ≈ 1,5 |
| Rendah | 9,2 | 7,0 | ≈ 1,3 |
| Sangat Rendah (non-eksklusif, `TEK_24`) | — | — | Progres 39 sekali pakai |

Temuan: **rarity hampir tidak menaikkan nilai dasar**; kekuatan kartu langka datang dari `specialEffect`. Jadi V2 memakai anggaran berikut:

| Profil Risiko | Target Rasio Nilai/Biaya (Expected Value) | Varians |
|---|---|---|
| 🟢 **Aman** | 1,3 – 1,5 | Tidak ada acak |
| 🟡 **Seimbang** | 1,5 – 1,8 | Acak ringan atau syarat kombo |
| 🔴 **Taruhan** (high risk, high reward) | **1,7 – 2,2** (EV), hasil sukses sampai ~3,0 | Tinggi; gagal tetap dapat hiburan kecil |
| 🟣 **Paripurna** | ≥ 2,5 | Syarat berat + sekali pakai / exhaust |

Batas keras agar tidak merusak game: Pemahaman satu kartu ≤ 22, Progres satu kartu ≤ 30 (SKS = 39 tetap puncak), efek baru tidak boleh melewati `multiplier` maks 3,0 yang sudah ada di `calculateTechniqueEffect`.

## 2. Aturan Global Baru

| Aturan | Isi | Dasar |
|---|---|---|
| **Jaring Pengaman** | Jika 2 kartu Taruhan berturut-turut gagal, acakan ketiga **dijamin berhasil**. Hitung lewat `riskFailStreak` (tersimpan di run) | Mencegah frustrasi non-gamer; *learned helplessness* (Seligman, 1972) |
| **Gagal ≠ Rugi Total** | Semua kartu Taruhan memberi hasil minimum >0 pada gagal (*hypercorrection*) | Butterfield & Metcalfe (2001) |
| **Peluang tampil kualitatif** | Tooltip memakai "Hampir Pasti / Cukup Mungkin / Untung-untungan", bukan persentase mentah | Hukum #12 (tanpa formula mentah) |
| **Lencana Berisiko** | Kartu 🔴 diberi lencana `BERISIKO` (`text-xs font-black`) | Transparansi risiko |
| **Stres Tinggi mengganggu** | Stres ≥ 8 menurunkan peluang semua roll kartu Taruhan satu tingkat | Stres menurunkan fungsi eksekutif (Arnsten, 2009) |
| **Seeded RNG** | Semua roll lewat `createRng` (`engine/cardEffects.ts`) | Hukum #9 |

> Nama baru untuk glossary (butuh izin): `riskFailStreak`, `pendingEffects`, `longTermMemoryPile`, `echoStage`, `TechniqueCategory`, `CardEffect`.

## 3. Tabel Kartu Lengkap

Kolom stat = nilai dasar sebelum pengali (sama dengan `teknik.json`). `E` = Energi, `J` = Joy, `S` = Stres. Positif pada E/J = pulih; positif pada S = bertambah.

| ID | Nama | Waktu | Rarity | Risiko | Pemahaman | Progres | E | J | S |
|---|---|---|---|---|---|---|---|---|---|
| TEK_39 | Sleep Consolidation | Malam | Sangat Rendah | 🟣 | 0 (lihat tertunda) | 0 | +3 | +1 | −3 |
| TEK_40 | Power Nap (NSDR) | Siang | Sedang | 🟡 | 2 | 0 | +4 | 0 | −2 |
| TEK_41 | Exercise Snack | Bebas | Tinggi | 🟢 | 1 | 0 | −1 | +2 | −3 |
| TEK_42 | Nature Break | Bebas | Tinggi | 🟢 | 0 | 0 | +1 | +3 | −3 |
| TEK_43 | Peer Teaching | Bebas | Rendah | 🔴 | 12 | 5 | −5 | +2 | +2 |
| TEK_44 | Study Group | Bebas | Rendah | 🔴 | 7 | 12 | −4 | +3 | −1 |
| TEK_45 | Office Hours | Siang | Sedang | 🟡 | 5 | 6 | −3 | +1 | −2 |
| TEK_46 | Error Log | Bebas | Sedang | 🟢 | 4 | 3 | −3 | −1 | 0 |
| TEK_47 | Practice Test | Bebas | Rendah | 🔴 | lihat tingkat | lihat tingkat | −5 | −2 | +2 |
| TEK_48 | Judgment of Learning | Bebas | Rendah | 🟡 | 10 / 4 | 6 / 0 | −3 | +2 / 0 | +1 |
| TEK_49 | If-Then Plan | Pagi | Rendah | 🟡 | 0 | 4 | −2 | 0 | −1 |
| TEK_50 | Environment Design | Bebas | Rendah | 🟢 | 0 | 0 | −2 | +1 | −1 |
| TEK_51 | Cornell Notes | Bebas | Sedang | 🟢 | 7 | 8 | −4 | −1 | +1 |
| TEK_52 | Freewriting Sprint | Bebas | Tinggi | 🟢 | 0 | 14 | −4 | +1 | −2 |
| TEK_53 | Self-Compassion Break | Bebas | Rendah | 🟢 | 0 | 0 | +1 | +2 | −5 |
| TEK_54 | Spaced Echo | Bebas | Rendah | 🟡 | 9 | 3 | −3 | −1 | +1 |
| TEK_55 | Desirable Difficulty | Bebas | Rendah | 🔴 | lihat zona | 2 | −6 | −3 | +3 |
| TEK_56 | Incubation Walk | Sore | Rendah | 🔴 | 2 / 6 | 4 / 25 | −2 | +2 | −2 |
| TEK_57 | Elaborative Interrogation | Bebas | Sedang | 🟡 | 7 – 14 | 0 | −4 | −2 | +2 |
| TEK_58 | Deliberate Practice | Bebas | Sangat Rendah | 🟣 | 22 | 10 | −8 | −4 | +4 |

## 4. Efek Khusus per Kartu (teks UI siap salin + logika engine)

Format: **Teks UI** (Bahasa Indonesia santai, padat) → *Logika*. Dasar teori ada di SPEC §3.

### 🟣 Paripurna

**TEK_39 Sleep Consolidation** — *Malam · Sekali per Bab (masuk Memori Jangka Panjang)*
- **Teks UI**: "Tidur nyenyak setelah belajar bikin ingatan menempel. Pagi besok kamu dapat Pemahaman (6 + 4 untuk tiap sesi belajar hari ini, maks 18) di matkul yang paling kamu pelajari hari ini. Kartu ini istirahat panjang dan baru balik di awal Bab berikutnya. Kalau Stres ≥ 8 saat tidur, hasilnya cuma separuh."
- *Logika*: `delayed(nextPagi)`; `payload.understanding = min(18, 6 + 4 × studyActionsToday)`; target = matkul terbanyak dipelajari hari ini; Stres ≥ 8 → ×0,5; `exhaust: untilChapter`; menghapus `Sleep Debt` jika aktif.
- **Risiko/Imbalan**: hari tanpa belajar = bonus 6 (kecil); hari padat 3 sesi = 18 (setara kartu langka tertinggi). Memaksa pemain merencanakan "belajar dulu, tidur kemudian".

**TEK_58 Deliberate Practice** — *Syarat: Pemahaman matkul target ≥ 60% · Sekali pakai per semester (Hangus)*
- **Teks UI**: "Latihan terarah di batas kemampuanmu. Hanya bisa dipakai kalau kamu sudah menguasai minimal 60% materi. Kalau dalam 1 Cycle terakhir kamu sempat Konsultasi Dosen (Office Hours), hasilnya ×1,5 dan kamu dapat kondisi Jam Terbang: +10% Pemahaman dari semua aksi sampai akhir semester. Kartu ini hangus setelah dipakai."
- *Logika*: `requires(pool ≥ 60%)`; `exhaust: permanent`; `if lastCycleHasOfficeHours: U×1.5, P×1.5 + condition 'jamTerbang' (durationTurns −1)`.
- **Risiko/Imbalan**: Energi −8 (butuh Energi ≥ 8) + Stres +4; jika dipaksakan saat Stres ≥ 8, Burnout menunggu. Imbalan sampai U 33 dan buff permanen.

### 🔴 Taruhan (High Risk, High Reward)

**TEK_47 Practice Test** — *Bebas*
- **Teks UI**: "Uji diri sendiri lewat soal latihan. Pilih tingkat soalnya: **Mudah** (hampir pasti lulus) · **Sedang** (cukup mungkin) · **Sulit** (untung-untungan, tapi hadiahnya besar). Salah itu bagus, karena kamu jadi ingat jawabannya."
- *Logika (popupDifficulty → rollRetrieval)*:

| Tingkat | Peluang lulus dasar | Lulus | Gagal | EV (Nilai) |
|---|---|---|---|---|
| Mudah | 85% | U 8, P 4 | U 3 | ≈ 12,0 |
| Sedang | 60% | U 14, P 6 | U 6 | ≈ 14,4 |
| Sulit | 35% | U 22, P 8, J +1 | U 8, S +2 | ≈ 14,2 |

  Modifier peluang: +1 titik per 10% Pemahaman matkul (maks +10), Stres ≥ 8 → −15, `Jaring Pengaman` berlaku. Gagal di Sulit tetap U 8.
- **Mengapa menarik**: memilih "Sulit" berisiko tapi U sukses (22) hampir 2× kartu Feynman (10). Pemain jago/yakin ambil Sulit; yang lelah pilih Mudah.

**TEK_43 Peer Teaching** — *Bebas*
- **Teks UI**: "Mengajari teman = belajar dua kali. Kalau tadi kamu **sudah belajar matkul yang sama**, Pemahaman ×1,5 (jadi 18). Kalau belum siap, kamu baru sadar banyak yang belum kamu paham: Pemahaman setengahnya, Stres +2, tapi kamu dapat 'Tahu Celah' (Pemahaman belajar berikutnya +25%)."
- *Logika*: `previousActionStudy && lastStudiedCourse === course` → U×1,5; else U×0,5, S+2, condition `tahuCelah` (1 aksi, ×1,25 U).
- **Risiko/Imbalan**: tidak ada RNG, tapi **kamu yang menentukan urutan**. Kemenangan butuh perencanaan, kegagalan tetap ada hikmahnya (Rozenblit & Keil, 2002).

**TEK_44 Study Group** — *Bebas*
- **Teks UI**: "Belajar bareng itu seru, tapi ada risiko jadi ngobrol doang. Kalau lancar: tugas yang kamu pilih **dan** satu tugas aktif matkul lain sama-sama maju. Kalau ngobrol doang: Progres 0, tapi Joy +3."
- *Logika*: `roll`; peluang "Ngobrol Doang" = 20% (tugas Kecil/Sedang), 35% (Besar/Tugas Akhir). Lancar: P 12 ke target + P 6 ke 1 tugas berbeda matkul + U +4 pada matkul kedua; Ngobrol: P 0, J +3 tambahan, U 4.
- **Dasar**: kerja sama efektif (Kyndt et al., 2013) tetapi ada *social loafing* (Karau & Williams, 1993).

**TEK_55 Desirable Difficulty** — *Bebas*
- **Teks UI**: "Belajar yang agak sulit lebih nempel, tapi kalau terlalu sulit malah kewalahan. Pilih matkul yang **paling pas** untuk ditantang: kalau kamu sudah lumayan paham (20–70%), hasilnya besar. Kalau terlalu gampang, hasilnya kecil. Kalau terlalu sulit, kamu bisa kewalahan."
- *Logika (popup pilih matkul → zona perkembangan)*:

| Pemahaman matkul | Hasil |
|---|---|
| < 20% (terlalu sulit) | 40% gagal "Kewalahan": U 5, S +2 tambahan. Sisanya U 10 |
| 20% – 70% (zona tepat) | **U 18**, P 2 |
| > 70% (terlalu mudah) | U 4 |

- **Dasar**: Bjork (1994) + *Zone of Proximal Development* (Vygotsky, 1978) + *expertise reversal* (Kalyuga et al., 2003). Hampir deterministik: kamu **memilih matkul dengan cerdas**, risikonya hanya di zona bawah.

**TEK_56 Incubation Walk** — *Sore · hanya tugas Sedang, Besar, atau Tugas Akhir*
- **Teks UI**: "Kadang ide muncul justru saat kamu berhenti memikirkannya. Jalan sore dulu. Peluang **ide cemerlang** naik kalau aksi sebelumnya Istirahat atau Joy-mu lagi tinggi. Kalau berhasil, tugas langsung maju +25."
- *Logika (rollInsight)*: peluang 30%; +30% jika aksi sebelumnya Istirahat; +15% jika Joy ≥ 7. Sukses: P 25, U 6. Gagal: P 4, U 2 (tetap jalan sore, Stres −2).
- **Dasar**: Sio & Ormerod (2009); Fredrickson (2001). Max peluang 75%. Ideal untuk Tugas Akhir macet.

### 🟡 Seimbang

**TEK_48 Judgment of Learning** — *Bebas*
- **Teks UI**: "Sebelum belajar, tebak dulu seberapa paham kamu: **Sudah Yakin / Masih Ragu / Belum Paham**. Kalau tebakanmu pas, kamu dapat Pemahaman 10 dan boleh **intip 3 kartu teratas laci** dan pilih 1. Kalau meleset, kamu baru tahu kenyataannya (Pemahaman 4); kalau sok yakin, Stres +2."
- *Logika (popupCalibration + pullPeek)*: kebenaran: Yakin = Pemahaman ≥ 60%, Ragu = 30–59%, Belum = < 30%. Benar → U 10, P 6, J +2, peek 3. Salah → U 4, P 0, J 0; overconfident (Yakin tapi < 60%) → S +2 lalu angka asli tampil. **Angka tidak ditampilkan sebelum menebak** (SPEC §7 no.4 = disamarkan, keputusan awal).
- **Dasar**: Nelson & Narens (1990); Dunning & Kruger (1999).

**TEK_49 If-Then Plan** — *Pagi*
- **Teks UI**: "Rencana 'kalau X, maka Y' lebih sering jadi kenyataan. Pilih salah satu: **Kalau kuliah selesai → langsung nugas** · **Kalau malam tiba → buka Laci Tugas** · **Kalau mager → kerjakan 10 menit dulu**. Begitu pemicunya terjadi dalam 2 Cycle, Progres tugas +12 gratis. Kalau janji dilanggar, Joy −2."
- *Logika (popupIfThen + delayed)*: pemicu = aksi tertentu terdeteksi lewat `actionHistory`; berhasil → P +12 dan S −1; tidak terpenuhi dalam 2 Cycle → hangus + J −2.
- **Dasar**: Gollwitzer & Sheeran (2006, d ≈ 0,65).

**TEK_40 Power Nap (NSDR)** — *Siang*
- **Teks UI**: "Tidur siang singkat (20 menit) mengembalikan kewaspadaan. Aksi belajar berikutnya Pemahaman ×1,2. Kalau Energi ≥ 8, kamu belum ngantuk jadi Energi cuma +1. 25% kamu bangun pusing: aksi berikutnya Progres ×0,7."
- *Logika*: `delayed(nextAction)`; peluang pusing 25% (*sleep inertia*, Tassi & Muzet, 2000); bonus ×1,2 pada U dari aksi belajar berikutnya.
- **Dasar**: Mednick et al. (2003).

**TEK_45 Office Hours** — *Siang*
- **Teks UI**: "Tanya langsung ke dosen saat jam konsultasi. Pilih 1 kartu **Metakognisi / Memori / Membaca-Menulis** dari Laci dan ambil ke tangan. 15% dosen lagi rapat: kartu ini kembali ke tanganmu, Energi hanya −1."
- *Logika (pullTutor)*: kegagalan 15% → kartu kembali ke tangan (tidak ke buangan), E −1 saja. Kartu memenuhi syarat `isRecentOfficeHours` untuk `TEK_58`.
- **Dasar**: Karabenick & Knapp (1991).

**TEK_54 Spaced Echo** — *Bebas*
- **Teks UI**: "Mengulang dengan jeda makin panjang bikin ingatan awet. Ambil 1 kartu belajar dari tumpukan buangan ke tangan. Kartu ini lalu 'menghilang' sebentar dan **kembali lebih kuat** di awal Cycle berikutnya (Pemahaman +3 tiap kembali, sampai 3 kali)."
- *Logika (pullEcho + exhaustReturnNextCycle)*: `echoStage` tersimpan per kartu di run; U = 9 + 3 × (echoStage − 1); setelah stage 3 → hangus permanen dengan Mastery +5 pada matkul terakhir.
- **Dasar**: Landauer & Bjork (1978, *expanding retrieval*); Cepeda et al. (2006).

**TEK_57 Elaborative Interrogation** — *Bebas*
- **Teks UI**: "Tanya 'mengapa?' ke diri sendiri. Pilih 1 pertanyaan: **Mengapa ini benar?** (Pemahaman 10, aman) · **Apa bedanya dengan materi lain?** (Pemahaman 7, +4 kalau hari ini kamu belajar matkul lain) · **Kapan ini tidak berlaku?** (Pemahaman 14, Stres +3)."
- *Logika (popupWhy)*: tiga opsi dengan U dan S berbeda; opsi 2 memakai `run.lastStudiedCourse`.
- **Dasar**: Dunlosky et al. (2013, utilitas sedang) → sengaja tidak setinggi Practice Test.

### 🟢 Aman

**TEK_41 Exercise Snack** — *Bebas*
- **Teks UI**: "Gerak 10 menit bikin fokus naik. Tangan di fase ini bertambah **1 kartu** (maks 4), dan aksi berikutnya Progres ×1,1."
- *Logika*: `pullExtra(1)`, handSize cap 4; `buff` 1 aksi ×1,1 P. (*Chang et al., 2012*: efek akut kecil → bonus sengaja kecil.)

**TEK_42 Nature Break** — *Bebas*
- **Teks UI**: "Lihat pohon sebentar, otak segar lagi. Buang seluruh tangan dan **tarik kartu baru gratis** (kuota Cari Ide Lain tidak berkurang). Kalau aksi sebelumnya Belajar: Stres −5 dan Joy +4."
- *Logika*: `discardAllRedraw(free)`; syarat previousActionStudy → S −5, J +4. (*Berman et al., 2008*.)

**TEK_46 Error Log** — *Bebas*
- **Teks UI**: "Catat satu kesalahan, lalu fokus memperbaikinya. Babak berikutnya tanganmu cuma **1 kartu belajar**, tapi Pemahaman dari kartu itu **×1,5**. Kalau pemahamanmu di matkul itu masih rendah, kamu dapat tambahan Pemahaman +1 tiap 10% kekurangan (maks +8) di kartu ini."
- *Logika*: `pendingHandMods.focusCap = 1` + `understandingMult = 1.5` + `forceStudyCard`; bonus langsung = min(8, floor((100 − pool%)/10)), pool ≥ 100% → 0. Profil risiko berubah ke 🟡: pemain kehilangan pilihan kartu demi Pemahaman lebih besar. (*Metcalfe, 2017*.)

**TEK_50 Environment Design** — *Bebas*
- **Teks UI**: "Meja rapi, ponsel jauh. Selama 3 fase: tiap kartu belajar **Progres +3**, dan kenaikan Stres dari kartu dikurangi 1."
- *Logika*: `condition 'mejaBersih'` durationTurns 3. (*Wood & Neal, 2007*.)

**TEK_51 Cornell Notes** — *Bebas*
- **Teks UI**: "Catatan terstruktur memudahkan review. Ambil 1 kartu belajar dari buangan ke tangan. Kalau kamu memainkannya Sore/Malam untuk matkul yang sudah dipelajari hari ini, Pemahaman +4."
- *Logika*: `pullEcho(light)`; syarat jam & `studiedCourseToday`. (*Kobayashi, 2006*.)

**TEK_52 Freewriting Sprint** — *Bebas*
- **Teks UI**: "Nulis tanpa mikir mengusir halaman kosong. Kalau Progres tugas itu masih 0%, hasilnya ×1,5 (jadi 21)."
- *Logika*: target.progress === 0 → P×1,5. (*Boice, 1990*.)

**TEK_53 Self-Compassion Break** — *Bebas · sekali per Bab*
- **Teks UI**: "Memaafkan diri sendiri membuatmu lebih mudah mulai lagi. Hapus 1 Beban Pikiran (Task Freeze, Stres Tinggi, atau Sleep Debt). Burnout Kronis dan Panik Presensi tidak bisa dihapus dengan kartu ini."
- *Logika*: `discardCondition(whitelist)`; kuota 1× per Bab. (*Neff, 2003; Sirois, 2014; Wohl et al., 2010*.)

## 5. Distribusi & Keseimbangan

| Profil | Jumlah | Kartu |
|---|---|---|
| 🟢 Aman | 7 | 41, 42, 46, 50, 51, 52, 53 |
| 🟡 Seimbang | 6 | 40, 45, 48, 49, 54, 57 |
| 🔴 Taruhan | 5 | 43, 44, 47, 55, 56 |
| 🟣 Paripurna | 2 | 39, 58 |

Ringkasan variasi:
- **Hanya 5/20 acak murni** (44, 47, 55 zona bawah, 56, 40 ringan); sisanya "risiko dari keputusan pemain" (urutan, pilihan matkul, tebakan kalibrasi). Ini penting untuk media edukasi: pemain **belajar strategi**, bukan hanya beruntung.
- Pull: 41, 42, 45, 48, 51, 54 · Discard: 42, 46, 53 · Exhaust: 39, 54, 58 · Pop-up: 47, 48, 49, 55, 57 · Randomizer: 40, 44, 47, 55, 56.

## 6. Risiko Desain yang Perlu Diuji

| Risiko | Cara uji |
|---|---|
| Practice Test "Sulit" jadi dominan | Simulasi 10.000 seed: EV tiga tingkat harus berselisih ≤ 15% |
| Study Group memberi 2 progres sekaligus → terlalu kuat | Pastikan total Progres ≤ 30; uji 50 run |
| Jaring Pengaman terlalu mudah | Pantau frekuensi pemicu ≤ 10% roll |
| Sleep Consolidation vs Istirahat biasa (`IST_xx`) | Bandingkan Pemahaman/Energi per fase di `rest.test.ts` |
| Kombinasi buff menumpuk (`mejaBersih` + `theZone` + `buff_eisenhower`) | Cap `mult` 3,0 sudah ada; tambah tes lintas fitur |
| Pop-up membuat alur terputus | Maks 1 pop-up per aksi, tombol "Pilih untukku" sebagai opsi aman |

## 7. Langkah Setelah Disetujui

1. Pindahkan §3 + §4 ke Google Sheets (kolom `id, name, timeRequirement, rarity, understanding, progress, energy, joy, stress, specialEffect, description, category, effects`).
2. Mulai Slice 0 di `tasks/plan_kartu_v2.md`.
3. Setelah Slice 4: kalibrasi angka lewat simulasi, lalu revisi di Sheet.
