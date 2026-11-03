# Technical Specification (SPEC) — Campus Event Choice Feedback & Floating Badges

**Document ID:** `SPEC_CAMPUS_EVENT_FEEDBACK`  
**Status:** PROPOSED (Pending Approval)  
**Author:** Antigravity Architect  
**Role:** /architect  
**Date:** 2026-11-03  

---

## 1. Background & Problem Statement

Saat pemain memainkan kartu teknik (`AnimeCardView.tsx`) atau mengambil aksi istirahat (`executeQuickRest`), game memunculkan efek visual berupa kumpulan lencana terbang (*flying badges* via `FloatingNumbersFx.tsx`) yang melayang ke atas dengan animasi anime combat/notebook, menampilkan perubahan stat secara langsung (misal: `+15 Progres`, `+20 Pemahaman`, `-3 Energi`, `+1 Joy`, `+1 Stres`).

Namun, saat pemain menghadapi Dilema Kampus di layar **Campus Event Modal** (`CampusEventModal.tsx`, `EVT_01` s.d. `EVT_12`):
1. **Tidak Ada Umpan Balik Visual Terbang**: Ketika pemain memilih dan mengonfirmasi Opsi A atau Opsi B, modal tertutup seketika tanpa memunculkan lencana terbang (`FloatingNumbersFx`), sehingga pemain tidak merasakan sensasi dampak keputusannya seperti saat memainkan kartu.
2. **Tidak Ada Notifikasi Efek Aktif**: Jika pilihan memberikan kondisi/status khusus (misal: `Shortcut Master`, `Fondasi Teori Kuat`, `Adrenalin Lembur`), tidak ada teks *"Efek ... telah aktif"* yang mengonfirmasi bahwa status tersebut telah masuk ke daftar kondisi aktif pemain.
3. **Ketiadaan Preview Stat pada Kartu Opsi**: Kartu Opsi A dan Opsi B di dalam `CampusEventModal.tsx` saat ini hanya menampilkan label dan monolog batin (*thought*), tanpa memperlihatkan ringkasan angka dampak stat (`Energi`, `Joy`, `Stres`, `Progres`, `Pemahaman`, dan `Efek Khusus`) sebelum pemain mengonfirmasi pilihannya.

---

## 2. Tujuan & Kriteria Keberhasilan (Acceptance Criteria)

### AC-1: Flying Badges on Confirmation
Ketika pemain mengonfirmasi Opsi A atau Opsi B pada modal Dilema Kampus:
- Muncul lencana terbang (`FloatingNumbersFx`) dengan animasi melayang ke atas di layar (`z-[150]`), yang memuat seluruh perubahan stat non-zero:
  - `+X Joy` / `-X Joy` (kuning/emas)
  - `+X Energi` / `-X Energi` (biru)
  - `+X Stres` / `-X Stres` (merah untuk bahaya, hijau untuk relaksasi)
  - `+X Progres` (pink magenta)
  - `+X Pemahaman` / `-X Pemahaman` (oranye salmon)
- Jika pilihan mengaktifkan status khusus dari sheet (`specialStatus`):
  - Muncul lencana status: `✨ Efek [Nama Status] Telah Aktif!` (misal: `✨ Efek Shortcut Master Telah Aktif!`) dengan palet hijau zamrud (*emerald paper*) dan ikon `<Sparkles />`.

### AC-2: Interlude Banner Overlay Confirmation
- Bersamaan dengan konfirmasi pilihan, overlay pesan tengah meja (`interludeMessage` pada `GameplayScreen.tsx`) menampilkan pesan akademik ramah awam:
  - Format: `⚡ Dilema Kampus: Pilihan "[Label Pilihan]" diambil. [Efek ... telah aktif / Stat telah diperbarui]!`
  - Otomatis menghilang setelah ~2.8 detik.

### AC-3: Preview Pill Ringkasan Stat pada Kartu Opsi
- Di dalam kartu Opsi A dan Opsi B pada `CampusEventModal.tsx`, tambahkan baris tag/pill ringkasan stat berdesain memo kertas flat (sesuai aturan `03-game-ui.md`: tanpa blur, tanpa gradasi, warna kertas solid bergaris kontras):
  - Tag stat: Energi, Joy, Stres, Progres, Pemahaman.
  - Tag efek khusus: Menampilkan nama buff/debuff dan durasinya (misal: `✨ Shortcut Master (2 Babak)`).

### AC-4: Arsitektur Murni & Guardrails
- **Engine Purity**: Seluruh formula kalkulasi delta stat dan teks lencana wajib berada di fungsi murni `src/engine/campusEvent.ts` (`getCampusEventFeedback`). Komponen React dilarang menghitung formula sendiri.
- **Unit Testing**: Fungsi `getCampusEventFeedback` wajib lulus uji Vitest 100% pada `src/engine/campusEvent.test.ts`.
- **File Limit Compliance**: Seluruh file TSX/TS hasil modifikasi wajib berada di bawah **750 baris** (terutama `GameplayScreen.tsx` yang saat ini 741 baris, akan dirapikan menjadi ~725 baris).

---

## 3. Desain Arsitektur & Alur Data

```mermaid
sequenceDiagram
    autonumber
    actor Player as Pemain
    participant CEM as CampusEventModal (PG-07)
    participant ENG as Engine (campusEvent.ts)
    participant STORE as useGameStore
    participant GPS as GameplayScreen (Desk)
    participant FX as FloatingNumbersFx (z-150)

    Player->>CEM: Klik Opsi A/B (Pilih)
    CEM->>CEM: Highlight kartu + tampilkan ringkasan efek
    Player->>CEM: Klik Opsi A/B lagi (Konfirmasi)
    CEM->>ENG: getCampusEventFeedback(choice, currentRun)
    ENG-->>CEM: { items: FloatingItem[], interludeText, activeEffectName }
    CEM->>STORE: resolveCampusEvent(choice, event.title)
    CEM->>GPS: onTriggerFloatingFx(items)
    CEM->>GPS: onSetInterludeMessage(interludeText)
    CEM->>CEM: onClose()
    GPS->>FX: Render badge terbang (+Joy, -Stres, Efek Aktif)
    GPS->>GPS: Tampilkan banner interlude selama 2.8s
```

---

## 4. Desain Kontrak & Antarmuka

### 4.1. Pure Engine: `src/engine/campusEvent.ts`
```ts
export interface EventChoiceFeedback {
  items: Omit<FloatingItem, 'id' | 'batchId'>[]
  activeEffectName: string | null
  interludeText: string
}

export function getCampusEventFeedback(
  choice: CampusEventChoice,
  run: ActiveRunState
): EventChoiceFeedback
```

**Logika Penentuan Stat & Efek:**
1. **Joy**:
   - `choice.joy > 0` $\rightarrow$ `{ text: '+X Joy', type: 'gain' }`
   - `choice.joy < 0` $\rightarrow$ `{ text: '-X Joy', type: 'loss' }`
2. **Energi**:
   - `choice.energy > 0` $\rightarrow$ `{ text: '+X Energi', type: 'gain' }`
   - `choice.energy < 0` $\rightarrow$ `{ text: '-X Energi', type: 'loss' }`
3. **Stres**:
   - Jika `hasFlowState && choice.stress > 0` $\rightarrow$ `{ text: '0 Stres (Flow State)', type: 'gain' }`
   - Jika `hasWoop && choice.stress > 1` $\rightarrow$ `{ text: '+1 Stres (Tertahan WOOP)', type: 'stress' }`
   - Selain itu, `choice.stress > 0` $\rightarrow$ `{ text: '+X Stres', type: 'stress' }`
   - `choice.stress < 0` $\rightarrow$ `{ text: '-X Stres', type: 'gain' }`
4. **Progres**:
   - `choice.progress > 0` $\rightarrow$ `{ text: '+X Progres', type: 'progress' }`
5. **Pemahaman**:
   - `choice.understanding > 0` $\rightarrow$ `{ text: '+X Pemahaman', type: 'gain' }`
   - `choice.understanding < 0` $\rightarrow$ `{ text: '-X Pemahaman', type: 'loss' }`
6. **Efek Aktif (`specialStatus`)**:
   - Parsir via `parseSpecialStatus(choice.specialStatus, run.cycle)`.
   - Jika ada kondisi: `{ text: '✨ Efek ' + cond.name + ' Telah Aktif!', type: 'gain' }`.
   - Jika Flow State meredam stres: `{ text: '✨ Efek Flow State Telah Aktif!', type: 'gain' }`.
7. **Interlude Text**:
   - Format: `⚡ Dilema Kampus: Pilihan "${choice.label || choice.text}" diambil.${cond ? ' Efek ' + cond.name + ' telah aktif!' : ''}`

---

### 4.2. UI Layer: `FloatingNumbersFx.tsx`
Menambahkan aturan lencana spesifik untuk Efek / Status Aktif di `getBadgeConfig`:
```tsx
if (
  text.includes('Subconscious') ||
  text.includes('Conscious') ||
  text.includes('Efek') ||
  text.includes('Kondisi') ||
  text.includes('aktif') ||
  text.includes('Aktif')
) {
  return {
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#34D399]',
    text: 'text-[#065F46]',
    icon: <Sparkles size={14} className="text-[#059669] shrink-0" />,
  };
}
```
Mengubah container z-index dari `z-[100]` menjadi `z-[150]` agar selalu mengapung di atas modal dan backdrop.

---

### 4.3. UI Layer: `CampusEventModal.tsx`
1. Menerima props opsional:
   - `onTriggerFloatingFx?: (items: Omit<FloatingItem, 'id' | 'batchId'>[]) => void`
   - `onSetInterludeMessage?: (msg: string | null) => void`
2. Menampilkan pills ringkasan dampak stat pada Opsi A dan Opsi B.
3. Saat konfirmasi kedua (`selectedOption === option`):
   - Panggil `getCampusEventFeedback(choice, currentRun)`
   - Eksekusi `onTriggerFloatingFx(feedback.items)`
   - Eksekusi `onSetInterludeMessage(feedback.interludeText)`
   - Panggil `resolveCampusEvent(choice, event.title)`
   - Panggil `onClose()`

---

### 4.4. Container Layer: `GameplayModals.tsx` & `GameplayScreen.tsx`
- `GameplayModals.tsx` meneruskan `onTriggerFloatingFx` dan `onSetInterludeMessage` ke `CampusEventModal`.
- `GameplayScreen.tsx` menyambungkan `triggerFloatingNotification` dan `setInterludeMessage` ke `GameplayModals`.
- Merampingkan baris kode `GameplayScreen.tsx` agar tetap di kisaran ~725 baris (jauh di bawah batas 750 baris).

---

## 5. Analisis Risiko & Mitigasi (Doubt-Driven Pre-Mortem)

| Risiko / Edge Case | Dampak | Mitigasi Arsitektural |
|---|---|---|
| **Nilai Stat 0** | Badge kosong muncul (misal: `+0 Joy`) | Filter ketat di engine: hanya sertakan delta stat yang $\ne 0$. |
| **Pilihan Tanpa Efek Khusus** | Teks efek undefined / "Tidak Ada" | Pengecekan `parseSpecialStatus`: jika null/undefined/Tidak Ada, jangan tambahkan badge efek aktif. |
| **Tumpang Tindih Z-Index Modal & Badges** | Badge terbang tertutup backdrop hitam modal | Container `FloatingNumbersFx` dinaikkan ke `z-[150]` (di atas backdrop modal `z-[120]`). |
| **Melebihi Batas 750 Baris di `GameplayScreen.tsx`** | Pelanggaran Hukum 2 GEMINI.md | Pisahkan logika kalkulasi ke `campusEvent.ts` (engine murni). Di `GameplayScreen.tsx` hanya menghubungkan 2 handler props singkat, dan merapikan spasi/komentar berlebih. |
| **Multi-Click Spam** | Pilihan terpicu ganda saat konfirmasi cepat | State `isResolving` lokal di `CampusEventModal` mengunci tombol setelah klik kedua hingga modal unmount. |

---

## 6. Architecture Decision Record (ADR)

- **ADR-01: Engine Purity vs Inline Calculation**:
  - *Keputusan*: Kalkulasi badge dan teks efek ditaruh di `src/engine/campusEvent.ts` sebagai fungsi murni.
  - *Alasan*: Menegakkan Hukum 4 GEMINI.md ("Logika game = fungsi murni di src/engine/"). Memastikan logika feedback dapat diuji secara komprehensif tanpa merender React DOM.
- **ADR-02: Transient UI State vs Zustand Store**:
  - *Keputusan*: `floatingItems` tetap berada di state lokal UI React (`GameplayScreen.tsx`), tidak disimpan ke Zustand `useGameStore`.
  - *Alasan*: `useGameStore` dipersist ke `localStorage` (`jadwalin-run`). Menyimpan animasi terbang berdurasi 1.45 detik di store akan mencemari save file dengan data transient yang tidak berguna.
