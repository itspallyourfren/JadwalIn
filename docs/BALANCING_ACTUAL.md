# Dokumentasi Balancing Aktual & Desain Mekanik Jadwal-In!

Dokumen ini mencatat kebenaran balancing aktual (canonical balancing) yang berlaku di codebase engine `Jadwal-In!` serta alasan desain mengapa nilai-nilai ini dipertahankan secara sengaja.

---

## 1. Regulasi Transisi Harian (Malam ke Pagi)
- **Pemulihan Energi**:
  - Standar (tanpa istirahat tidur): `+3 Energi` (dibatasi `clampStat(energy + 3, 0, 10)`).
  - Istirahat Tidur di Babak Malam: Pulih penuh menjadi `10 Energi`.
- **Regulasi Joy**:
  - `stats.joy` dipertahankan stabil (`nextJoy = stats.joy`).
  - **Alasan Desain**: Penurunan pasif `-1 Joy` setiap malam yang sempat tercantum pada draft awal memicu kaskade Game Over Apatis (`END_08`) prematur pada simulasi ratusan run. Menghilangkan penalti pasif mempertahankan hasil regulasi emosi pemain (*player agency*) tanpa merusak kurva tensi permainan.

---

## 2. Parameter Sesi Kuliah Wajib (Tatap Muka)
- **Masuk Kelas**:
  - Pemahaman: `+20 Poin Pemahaman` pada mata kuliah terjadwal (`+25` untuk karakter CHR-03 Celyn).
  - Biaya Stat: `-3 Energi, +1 Stres` (Diskon 50% Energi jika memiliki buff Ivy Lee di babak Pagi).
  - Stat Joy: `0` (Tidak ada penalti Joy).
- **Titip Absen / Bolos Kuliah**:
  - Dampak Stat: Netral (`0 Energi, 0 Joy, 0 Stres`).
  - Absensi: `absenceCount + 1`. Toleransi maksimal 1x. Bolos ke-2 langsung memicu Game Over Drop Out (`END_09`).
  - **Alasan Desain**: Pemberian `+2 Joy` instan saat membolos pada mock-up awal memberikan insentif psikologis yang salah (*perverse incentive*). Status netral memastikan membolos murni keputusan darurat taktis untuk menghemat energi.

---

## 3. Formula Pasif Beban Mental terhadap Stres
- **Formula**:
  ```ts
  const stressDelta = burden >= 8 ? 1 : burden <= 5 ? -1 : 0
  ```
- **Interpretasi Desain 3 Zona**:
  - `Beban Mental <= 5` (Zona Terkendali): Stres berkurang `-1` di pagi hari.
  - `Beban Mental 6–7` (Zona Waspada): Stres bertahan netral `0` di pagi hari.
  - `Beban Mental >= 8` (Zona Overload): Stres meningkat `+1` di pagi hari.
- **Alasan Desain**: Ambang batas netral 6–7 memberikan ruang bernapas bagi pemain saat memegang kombinasi tugas Sedang + Besar tanpa langsung dijatuhi penalti stres setiap pagi.

---

## 4. Multiplier Efisiensi Belajar saat Stres Tinggi
- **Formula Multiplier Efisiensi**:
  ```ts
  let stressMult = 1.0
  if (stress >= 10) {
    stressMult = characterId === 'CHR-03' ? 0.70 : 0.65
  } else if (stress >= 8) {
    stressMult = 0.85
  }
  ```
- **Alasan Desain**: Penalti efisiensi bertingkat (`0.85x` pada stres 8–9 dan `0.65x` pada stres 10) merefleksikan fenomena psikologis *Yerkes-Dodson Law* di mana stres berlebih mengikis kemampuan kognitif dan konsentrasi mahasiswa secara tajam namun tidak langsung mematikan permainan sepenuhnya.
