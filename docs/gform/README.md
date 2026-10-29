# Google Form Pelatihan + Rumus Analisis

Script: [pelatihan-gform.js](file:///d:/JadwalIn/docs/gform/pelatihan-gform.js) (Google Apps Script, 1x run `buatSemua`).

## Pasang
1. script.google.com → Proyek baru → tempel isi file → Simpan.
2. Run `buatSemua`, beri izin. URL Form Pra, Form Pasca, dan Spreadsheet tercetak di Logs.
3. Kolom/tab dibuat otomatis. Tidak perlu run lagi: semua hitungan berupa rumus hidup.

## Isi Form
| Form | Waktu | Isi |
|---|---|---|
| Pra | Menit 00–10 | Persetujuan, Nama, NIM, Usia, JK, **Kode Peserta** (`03-B`), 15 butir MAPS-15 |
| Pasca | Menit 75–90 | Nama, NIM, Kode Peserta, 15 butir MAPS-15, 8 butir Reaksi + 2 terbuka, LK-02 (refleksi, 2 teknik, 4 soal studi kasus, 3 butir kesadaran diri), Kode Hasil Game |

Kode Peserta divalidasi regex `^(0[1-9]|1[0-2])-[A-F]$`.

## Tab Spreadsheet
| Tab | Fungsi |
|---|---|
| Pra / Pasca | Jawaban mentah (jangan diedit) |
| Kunci | Kunci rubrik LK-02 + daftar teknik relevan. **Boleh diedit.** |
| Skor | 1 baris per peserta (spill dari Kode), skor MAPS per dimensi, selisih, rubrik, status data |
| Game | Otomatis menarik & mengurai `Kode Hasil Game` (`JADWALIN-V2\|...`) dari Form Pasca (IPK, arketipe, lulus, burnout Run 1 & Run 2) |
| Analisis | Uji t, Cohen's d, KPI Level 1–4 |

## Rumus inti
- Skor butir dibalik: `6 − x` untuk butir **8, 9, 12, 13** (konstanta `REVERSE`).
- CP = b4+b5+b6+b7+b11+(6−b13) · PTM = b2+(6−b8)+(6−b9)+(6−b12) · WD = b1+b3+b10+b14+b15. Total 15–75, **lebih rendah = prokrastinasi lebih rendah**.
- Selisih = Pasca − Pra (negatif = membaik).
- t = rata-rata selisih / (SD selisih / √n); p = `T.DIST.2T(|t|, n−1)`.
- Cohen's d (paired) = −rata-rata selisih / SD selisih (positif = turun). Tercapai jika p < 0,05 dan d ≥ 0,50.
- Reaksi % = rata-rata 8 butir / 5 × 100 (target ≥ 80).
- Rubrik LK-02 (0–100) = teknik 20 (10 per teknik relevan) + 4 soal × maks 20. Target rata-rata ≥ 75.
- KPI Level 4 dari tab Game: Δ IPK ≥ +0,30, Strategic ≥ 60%, lulus ≥ 85%, burnout ≤ 10%.

## Harus kamu cek
1. **Arah butir MAPS-15**: butir 6 ("ingin mendapatkan nilai yang baik") tercatat *favorable*, secara makna janggal. Cocokkan butir 6 dan daftar `REVERSE` dengan Tabel 3 jurnal sebelum dipakai.
2. **Kunci rubrik** (poin per opsi dan teknik relevan) adalah usulan saya. Ubah di tab Kunci, lalu validasi dengan dosen/pembimbing.
3. **Tab Game otomatis terisi** dari kolom `Kode Hasil Game` di Form Pasca (`JADWALIN-V2|...|R1:...`), atau fasilitator dapat menempelkan kode `JI-R1|...` / `JADWALIN-V2|...` langsung ke kolom K/L.
4. Dokumen proposal masih memuat blueprint 5 label & jadwal lama. Samakan dengan versi ini (3 dimensi, jadwal Pra 00–10, Pasca 75–90).
