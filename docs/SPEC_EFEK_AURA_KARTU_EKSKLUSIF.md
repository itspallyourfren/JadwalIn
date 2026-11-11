# Spesifikasi Teknis: Efek Visual Personal Kartu Eksklusif In-Game (SPEC_EFEK_AURA_KARTU_EKSKLUSIF)

Dokumen ini mendefinisikan arsitektur, desain visual, dan batasan performa untuk **Aura & Efek Visual Personal Kartu Eksklusif Karakter** saat berada di dalam permainan (*in-game active hand*).

---

## 1. Tujuan & Latar Belakang (Objectives)
Pemain menginginkan kartu-kartu eksklusif milik karakter (khususnya kartu Rendra `TEK_38` *The Devil Himself*) memiliki identitas visual yang personal dan mencolok di dalam permainan (efek api hitam-merah membara dengan partikel bara api), namun dengan syarat mutlak:
1. **Khusus In-Game Saja**: Efek visual ini hanya aktif di dalam gameplay (tangan kartu di meja belajar / `CardFan`), tidak mengotori atau memberatkan tampilan album ensiklopedia, galeri, modal deck viewer, atau arsip run di luar permainan.
2. **Ultra-Ringan (Zero Performance Penalty)**: Tidak boleh menggunakan pustaka eksternal (Canvas/WebGL/Three.js/PixiJS) dan tidak boleh memicu *re-render* React secara berulang. Seluruh efek dihitung 100% oleh GPU melalui *CSS hardware-composited keyframes*.

---

## 2. Cakupan Kartu & Karakter (Scope)

| Kartu ID | Nama Kartu | Karakter Pemilik | Tema Visual & Efek Personal In-Game |
|---|---|---|---|
| **`TEK_38`** | *The Devil Himself* | **Rendra** (`CHR-09`) | **Crimson & Void Fire (Api Hitam-Merah Membara)**: Rim api gelap membara dengan partikel bara api (*dark embers*) yang melayang naik perlahan di sekitar kartu. |
| **`TEK_23`** | *Side Hustle* | **Fabian** (`CHR-04`) | **Golden Ambition Sparkles (Kilau Emas & Percikan Cuan)**: Aura kilau emas hangat (*radiant citrine*) dengan partikel kilau (*sparkle particles*) dinamis. |
| **`TEK_36`** | *Adapt* | **Bhumi** (`CHR-07`) | **Emerald Bastion (Aura Zamrud & Resonansi Stoik)**: Gelombang aura hijau zamrud lembut dengan partikel kristal (*crystalline resonance*) pelindung. |
| **`TEK_37`** | *Revival* | **Mahika** (`CHR-08`) | **Cyan Code Blue Pulse (Denyut Nadi Vital Medis)**: Gelombang denyut cyan/biru elektrik lembut dengan partikel pemulihan (*vitality pulses*). |
| **`TEK_24`** | *SKS (Sistem Kebut Semalam)* | *Mekanik Darurat* | **Adrenaline Danger Sparks (Percikan Bahaya & Listrik Panik)**: Aura peringatan kuning-oranye-merah dengan percikan listrik stres tinggi. |

---

## 3. Arsitektur Komponen & Isolasi In-Game

### 3.1 Titik Injeksi In-Game: `AnimeCardView.tsx`
- Komponen `AnimeCardView` adalah *wrapper* khusus yang HANYA digunakan oleh `CardFan.tsx` (tangan pemain di atas meja belajar).
- Komponen lain (seperti `TechniqueCatalogView`, `DeckViewerModal`, `CardDraftModal`, `ArchiveRunDetailModal`, `RealWorldDetailModal`) memanggil `FigmaCardView` secara langsung tanpa melewati `AnimeCardView`.
- Dengan meletakkan komponen aura di `AnimeCardView`, efek visual secara otomatis **100% terisolasi hanya pada kartu di tangan saat gameplay aktif** (*in-game exclusive*).

```
[GameplayScreen]
    └── [CardFan] (Hand di meja belajar)
            └── [AnimeCardView] (Hanya aktif di sini!)
                    ├── [CardAuraEffect] (GPU CSS Particle & Glow Layer)
                    └── [FigmaCardView] (Fisik kartu kanonik)
```

### 3.2 Diagram Layer Visual Kartu di Meja
```
[Layer 0: CardAuraEffect - Outer Glow & Fire Embers (z-0, overflow-visible, pointer-events-none)]
    ├── Dark/Crimson Flame Underlay (Animasi scale + translate3d GPU)
    ├── 6–8 CSS Floating Embers (Keyframes melayang naik & fade out secara staggered)
    └── Border Flare & Rim Pulsing
[Layer 1: FigmaCardView - Body Kartu Fisik Kanonik (z-10)]
```

---

## 4. Guardrail Performa "Jangan Berat" (Performance Guardrails)

1. **GPU Compositor Only**:
   - Hanya memakai properti `transform: translate3d(x, y, 0) scale(...)` dan `opacity`.
   - Wajib menyertakan `will-change: transform, opacity` pada elemen partikel.
   - Dilarang menganimasikan `width`, `height`, `margin`, `top`, `left`, atau `box-shadow` dinamis per frame.
2. **Zero JavaScript Re-Renders**:
   - Dilarang menggunakan `useState` / `useEffect` / `requestAnimationFrame` untuk menghitung posisi partikel.
   - Posisi, penundaan (*delay*), dan durasi partikel diatur secara deterministik melalui *CSS custom properties* atau kelas utility Tailwind.
3. **Jumlah Partikel Dibatasi (YAGNI)**:
   - Maksimal 6–8 elemen partikel per kartu eksklusif.
   - Partikel memiliki durasi 1.8s–3.2s dengan *infinite loop* ber-offset agar terlihat acak alami tanpa beban komputasi.
4. **Pointer Events None**:
   - Seluruh kontainer dan partikel aura memakai `pointer-events-none` agar tidak mengganggu klik, drag, hover, dan interaksi kartu Driver.js tutorial.
5. **Aksesibilitas & Reduced Motion**:
   - Menghormati media query `@media (prefers-reduced-motion: reduce)`. Jika aktif, partikel melayang dimatikan dan digantikan rim warna statis ber-opacity rendah.

---

## 5. Rincian Teknis Implementasi

### 5.1 File Baru: `src/components/CardAuraEffect.tsx`
- Komponen murni (functional component) menerima `cardId: string`, `isHovered?: boolean`, `isPlayed?: boolean`, `isPlayable?: boolean`.
- Memeriksa apakah `cardId` termasuk kartu yang memiliki aura (`TEK_38`, `TEK_23`, `TEK_36`, `TEK_37`, `TEK_24`). Jika bukan, `return null` (zero DOM overhead).
- Menghasilkan kontainer absolut berukuran sedikit lebih lebar dari kartu dengan efek partikel yang sesuai tema.

### 5.2 CSS Keyframes di `src/index.css`
- `@keyframes dark-ember-rise`: Partikel bara api Rendra melayang ke atas dengan goyangan horizontal halus.
- `@keyframes gold-sparkle-float`: Partikel emas Fabian berpendar dan memudar.
- `@keyframes emerald-pulse`: Denyut gelombang kristal Bhumi.
- `@keyframes cyan-vital-wave`: Denyut gelombang medis Mahika.
- `@keyframes flame-burn-glow`: Glow dasar kartu yang bernapas lembut.

---

## 6. Kriteria Penerimaan (Definition of Done)
1. Kartu Rendra (`TEK_38`) di tangan pemain (`CardFan`) memancarkan aura api hitam-merah membara dengan butiran bara api gelap yang melayang ke atas.
2. Saat kartu di-hover atau ditaruh di meja (`isPlayed`), intensitas aura meningkat secara halus (scale + opacity naik).
3. Kartu eksklusif lain (Fabian `TEK_23`, Bhumi `TEK_36`, Mahika `TEK_37`, serta `TEK_24`) memiliki aura yang selaras dengan temanya masing-masing.
4. Di luar in-game hand (di `TechniqueCatalogView`, `DeckViewerModal`, dll.), kartu tetap tampil normal tanpa partikel.
5. `npm test -- --run` lulus 100% dan `npm run build` bersih tanpa error TypeScript.
6. FPS gameplay di laptop tetap stabil 60 FPS tanpa lonjakan penggunaan CPU/GPU.
