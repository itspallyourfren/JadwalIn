---
trigger: always_on
---

# 03 — Game UI Guardrails (School Utility & Student Notebook)

Estetika: perlengkapan sekolah, buku catatan mahasiswa, binder akademik — **bukan** web app/dashboard.

## Stage & Aturan Visual
- **Stage Tetap 16:9 (1920×1080)**: Letterbox scale-to-fit. **Tanpa scroll halaman** dan tanpa responsive layout breakpoint (`sm:`/`md:`). Z-order: `background → karakter/meja → HUD → modal → toast`. Konten panjang memakai panel ber-scroll internal bergaya memo.
- **DILARANG**: Glassmorphism (`backdrop-blur`), neon glow (`shadow-[0_0_..._glow]`), gradasi (`bg-gradient-*`, `linear/radial/conic-gradient`), neobrutalism, minimalist flat web default (`bg-white rounded-lg shadow`, palet `gray-*`/`slate-*`), dashboard/navbar/breadcrumb, HTML mentah (`<table>`, `<select>`, `<input type="range">` tanpa styling game), dan copy SaaS ("Dashboard", "Submit", "Manage your tasks").
- **WAJIB**:
  - **Flat Paper Sheet**: Kertas solid (`#FAF6EE`, `#F5EFE6`, `#F4EBE1`), border solid (`#D4C3A3`, `#CBB59D`), aksen kopi (`#3D2614`, `#5C3D24`), plus `CrystalBackdrop` di setiap screen.
  - **Font Tunggal**: Hanya **Plus Jakarta Sans** (tanpa font display kedua atau `font-mono`).
  - **Tombol & Tinta**: Solid kontras tinggi + feedback scale halus + `.flat-sheen` saat hover.
  - **Kartu Teknik (`FigmaCardView`)**: Deskripsi fisik maks **1 kalimat bebas rumus** (detail formula & teks padat angka stat hanya di `CardInspectorPanel`). Koordinat 5-stat: Joy (tengah atas), Energi (kiri atas), Stres (kanan atas), Pemahaman (roset kiri bawah), Progres (roset kanan bawah). **Soft Breathing Pulse (1.8s)**: buff → Hijau (`#16A34A`), debuff → Merah (`#FF3600`).

## Design Tokens (`src/index.css` `@theme`)
- **Kertas**: `--color-paper-cream` (`#FAF6EE`), `--color-paper-warm` (`#F5EFE6`), `--color-paper-desk` (`#F4EBE1`), `--color-paper-line` (`#D4C3A3`, `#CBB59D`, `#EADBCE`).
- **Kopi & Teks**: `--color-coffee-dark` (`#241711`), `--color-coffee-roast` (`#3D2614`), `--color-coffee-umber` (`#5C3D24`), `--color-leather-cedar`, `--color-peanut-tan`, `--color-ink` (`#3D2614`), `--color-ink-muted` (`#7A583A`), `--color-ink-faint` (`#A38262`).
- **Stat (Wajib Presisi)**: `--color-energy` (`#5170FF`), `--color-joy` (`#F0E714`), `--color-stress` (`#FF3600`), `--color-understanding` (`#FF976A`, 100%: `#16A34A`), `--color-progress` (`#FF73FE`, 100%: `#16A34A`), `--color-stat-complete` (`#16A34A`), `--color-burden` (`#6B21A8`), `--color-rarity-*`.

## Motion, A11y & Float Badge Wajib
- **Motion**: Preset bersama, durasi 150–350 ms, transisi horizontal slide-fade. Infinite loop (seperti pulse 1.8s) wajib lewat CSS / Framer Motion tanpa memicu React re-render per frame dan hanya saat ter-mount. Hormati `prefers-reduced-motion`.
- **A11y**: Kontras WCAG AA; `Tab` = sidebar akademik, `Esc` = pause; semua tombol fokusabel.
- **Float Badge (`FloatingNumbersFx`)**: Wajib muncul saat: (1) LF menyusup ke deck malam (`⚠️` merah `bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]`), (2) hasil pilihan `TechniqueChoiceModal` (stat + badge seperti `🎯`/`📝`), (3) pencairan efek tertunda di babak baru via `pendingFloatingAlerts` pada `ActiveRunState`.

## Tipografi Anti-Mikro & Skala Laptop (~0.667x)
Stage 1920×1080 tereduksi menjadi ~0.667x di laptop target (`10px` → `6.67px` tak terbaca).
- **DILARANG** `text-[8px]`..`text-[11px]` pada komponen/fitur baru.
- **Freeze Layout Lama**: Jangan ubah ukuran font komponen lama yang stabil secara sepihak saat bugfix; sub-elemen baru di dalamnya menyesuaikan proporsi induknya agar tidak overflow.

| Kategori Teks | Kelas Wajib | 1080p | ~0.667x | Styling |
|---|---|---|---|---|
| Bodi / Narasi / Dialog / Event | `text-base` | 16px | ~10.7px | `font-medium`/`semibold`, `leading-relaxed` |
| Efek Kartu & Inspektor | `text-base` | 16px | ~10.7px | `font-bold`/`black`, langsung sebut angka |
| Keterangan Sekunder / Durasi | `text-sm` | 14px | ~9.3px | `font-medium`/`bold` (batas min non-badge) |
| Badge / Status / Tab | `text-xs font-black` | 12px | 8px | `uppercase tracking-wider`, solid |
| Sub-Judul / Matkul / Kartu Tugas | `text-base`–`text-lg` | 16–18px | ~10.7–12px | `font-black`/`bold`, `leading-snug` |
| Header Modal / Screen / KHS | `text-xl`–`text-3xl` | 20–30px | ~13.3–20px | `font-black tracking-wide` |
| Angka Vitalitas HUD | `text-xl font-black` | 20px | ~13.3px | `tabular-nums tracking-tight` |
| Nilai IPK KHS | `text-6xl font-black` | 60px | ~40px | stempel tengah |
| Tombol Aksi Utama / Master CTA | `text-lg` / `text-3xl font-black` | 18 / 30px | ~12 / ~20px | `uppercase` (`h-[116px]` CTA) |

## Z-Index, Anti-Collision & Driver.js Spotlight
- **Z-Index**: `z-0`–`10` background/meja · `z-10`–`30` `CardFan`/`CardInspectorPanel` (`z-30`) · `z-30`–`40` HUD (`GameplayTopBar`, `PinnedTasksDocket`, `GameplayBottomControls`) · `z-50` drawer/VN (`AcademicSidebar`, `StoryDialoguePlayer`) · `z-[100]`–`110` modals · `z-[120]` toast/floating FX · `z-[100000]+` Driver.js & `LEWATI TUTORIAL`. (Waspadai stacking context trap dari `transform`/`motion.div`).
- **Anti-Collision & Dimensi Minimum**: Bila elemen di-upscale, wajib geser anchor tetangganya (gap min 16–24px, mis. `PinnedTasksDocket` `top-[138px]` di bawah `GameplayTopBar`).
  - `StatGauge`: `w-40`–`42`, bar `h-3.5`–`4` · `PinnedTasksDocket`: `w-[352px]`, kartu `min-h-[100px]`, `gap-2.5` · `GameplayBottomControls`: eksekusi `w-[400px]`–`420px` `h-20`–`21`, tombol bulat `w-20 h-20`–`21` · `CardInspectorPanel`: `w-[560px]`–`580px` · `AcademicSidebar`: `w-[800px]`–`820px` · `CharacterSelectScreen`: roster `h-[280px]`, trait `w-[390px]`, podium `h-[156px]`.
- **Driver.js Guardrail**: Driver.js mencegat klik via `capture: true`. Target modal/kartu wajib pasang `onClick`, `cursor-pointer`, dan `pointer-events-auto` langsung pada elemen ber-ID (`#tutorial-rest-outcome-card`), DAN `TutorialGuide.tsx` wajib memasang capturing listener (`window.addEventListener('click'|'pointerdown', handler, true)`) + fallback selector (`#tutorial-card-TEK_01` → `[id^="tutorial-card-TEK_01"]` → `#tutorial-hand-cards`).
