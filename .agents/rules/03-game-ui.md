---
trigger: always_on
---

# 03 — Game UI Guardrails (School Utility & Student Notebook)

Referensi rasa: UI game bertema perlengkapan sekolah, buku catatan mahasiswa, binder akademik, dan diary kuliah — **bukan** web app atau dashboard.
Pemain harus merasa sedang memainkan game simulasi RPG mahasiswa di atas meja belajar.

## Stage
- Satu **stage tetap 16:9** dengan resolusi desain **1920×1080**, di-scale agar muat (letterbox). **Tanpa scroll halaman**, tanpa layout responsif ala web (tanpa breakpoint `sm:`/`md:` untuk menyusun ulang layout).
- Komposisi berlapis (z-order tetap): `background art → karakter/meja → HUD → overlay/modal → toast/popup angka`.
- Konten yang panjang (deck, daftar tugas, log) memakai panel ber-scroll internal bergaya memo/buku catatan, bukan halaman scroll.

## DILARANG (tolak & perbaiki jika muncul)
- **Glassmorphism / Blur**: Dilarang menggunakan efek `backdrop-blur`, blur background, atau glow transparan.
- **Neon Oversaturation & Glow**: Dilarang menggunakan bayangan neon glow (`shadow-[0_0_..._glow]`), teks fosfor neon, atau aksen cyberpunk.
- **Gradasi Warna**: Dilarang menggunakan gradasi (`bg-gradient-*`, `linear-gradient`, `radial-gradient`, `conic-gradient`). Semua komponen wajib solid filled flat colors.
- **Neobrutalism**: Border hitam tebal offset + bayangan offset keras + warna neon flat mencolok.
- **Minimalist / Flat Web Default**: Latar putih/abu polos, `bg-white rounded-lg shadow p-4`, kartu Tailwind default, palet `gray-*`/`slate-*` sebagai identitas.
- **Dashboard Web**: Sidebar nav + grid kartu statistik + header bar ala admin panel; breadcrumb; navbar.
- **Elemen HTML Mentah**: `<table>` untuk data game, `<select>`/`<input type="range">`/checkbox tanpa styling game.
- **Copy Bergaya SaaS**: Hindari istilah seperti "Dashboard", "Submit", "Manage your tasks". Gunakan bahasa game mahasiswa ("Mulai Semester Baru", "Kerjakan!", "Istirahat Dulu", "Kumpulkan").

## WAJIB (Simplistic School Utility & Student Notebook)
- **Material Lembaran Kertas & Buku Catatan (Flat Paper Sheet)**: Panel memo/binder bertema kertas tebal solid tanpa blur (`#FAF6EE`, `#F5EFE6`, `#F4EBE1`) dengan garis tepi solid (`#D4C3A3`, `#CBB59D`) dan aksen kayu/kopi (`#3D2614`, `#5C3D24`).
- **Lapisan Latar Berwarna Wajib**: Setiap screen wajib memiliki `CrystalBackdrop` (art latar kampus/kos asli + scrim hangat warna kopi transparan solid) agar teks terbaca jelas dan kontras tanpa memerlukan efek blur kaca.
- **Satu Font Tunggal**: Seluruh tipografi antarmuka (judul, angka, label, body) HANYA menggunakan **Plus Jakarta Sans**. Dilarang font display kedua atau font-mono.
- **Micro-Interactions (Clean Flat Sheet Button)**: Tombol interaktif menggunakan warna solid kontras tinggi dengan feedback scale halus, dan efek kilas cahaya flat putih ber-opacity rendah (`.flat-sheen`) saat hover tanpa glow/bayangan offset.
- **Tinta Akademik Terukur**: Identitas visual stat in-game wajib presisi seragam dengan cetakan angka pada ilustrasi kartu fisik: Energi (`#5170FF` Biru), Joy (`#F0E714` Kuning), Stres (`#FF3600` Merah), Pemahaman (`#FF976A` Oranye Salmón saat < 100%, hijau `#16A34A` saat 100%), Progres (`#FF73FE` Pink Magenta saat < 100%, hijau `#16A34A` saat 100%), dan Beban Mental (`#6B21A8` Ungu).
- **Kartu Teknik Fisik Modular & Sistem WYSIWYG 5-Stat**:
  - Menggunakan template resolusi tinggi (`FigmaCardView`) dengan ilustrasi kartu ber-slot dinamis, hover lift responsif, dan redup jika tidak dapat dimainkan.
  - Teks narasi kartu pada lembar memo fisik **wajib maksimal 1 kalimat** dan **bebas rumus matematika** (rincian formula ditaruh di `CardInspectorPanel`).
  - Koordinat 5 stat kanonik: Joy (lingkaran tengah atas), Energi (lingkaran kiri atas), Stres (lingkaran kanan atas), Pemahaman (roset kiri bawah), Progres (roset kanan bawah).
  - Feedback visual **Soft Breathing Pulse (1.8s)**: Angka stat yang mengalami *buff* berosilasi lembut ke Hijau (`#16A34A`), sedangkan *debuff* berosilasi ke Merah (`#FF3600`).
- **Penulisan Teknis Padat (To-The-Point)**: Seluruh deskripsi efek kartu, istirahat, dan kondisi di Card Inspector diringkaskan secara padat dan langsung menyebutkan dampak angka stat.

## Design Tokens & Palet Warna Hex
- Token utama (warna, font, radius, shadow) didefinisikan di `src/index.css` (`@theme`).
- Penggunaan class warna hex langsung di Tailwind (mis. `bg-[#FAF6EE]`, `border-[#D4C3A3]`, `text-[#3D2614]`) **diizinkan** selama konsisten dengan palet kertas hangat, kayu/kopi, dan tinta akademik resmi di bawah ini:
  - Warna Kertas & Memo: `--color-paper-cream` (`#FAF6EE`), `--color-paper-warm` (`#F5EFE6`), `--color-paper-desk` (`#F4EBE1`), `--color-paper-line` (`#D4C3A3`, `#CBB59D`, `#EADBCE`).
  - Warna Kopi & Bumi: `--color-coffee-dark` (`#241711`), `--color-coffee-roast` (`#3D2614`), `--color-coffee-umber` (`#5C3D24`), `--color-leather-cedar`, `--color-peanut-tan`.
  - Warna Teks: `--color-ink` (`#3D2614`), `--color-ink-muted` (`#7A583A`), `--color-ink-faint` (`#A38262`).
  - Warna Stat (Wajib Presisi): `--color-energy` (`#5170FF`), `--color-joy` (`#F0E714`), `--color-stress` (`#FF3600`), `--color-understanding` (`#FF976A`), `--color-progress` (`#FF73FE`), `--color-stat-complete` (`#16A34A`), `--color-burden` (`#6B21A8`).
  - Rarity: `--color-rarity-sangat-rendah` … `--color-rarity-tinggi`.

## Motion & Performa Laptop Standar / Mobile Browser
- Preset animasi bersama didefinisikan sekali dan dipakai ulang.
- Durasi UI 150–350 ms; transisi layar halus horizontal slide-fade.
- **Efisiensi GPU & Anti Re-Render Loop**: Animasi berulang (*infinite loop* seperti *Soft Breathing Pulse* 1.8s) wajib menggunakan transisi CSS atau properti Framer Motion yang tidak memicu *re-render* React state setiap frame, dan hanya boleh berjalan pada elemen yang sedang ter-mount/terlihat di layar.
- Hormati `prefers-reduced-motion`: matikan gerakan getar, pertahankan perubahan state.

## Umpan Balik Visual Float Badge Wajib (`FloatingNumbersFx`)
Setiap peristiwa gameplay yang memodifikasi state secara signifikan **WAJIB** memunculkan umpan balik visual instan di stage berupa **Float Badge** bergaya anime game RPG:
1. **Kesesatan Logika (Logical Fallacy / LF Masuk Deck)**: Saat kartu LF menyusup di malam hari, wajib memunculkan badge merah peringatan (`bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]` dengan ikon `AlertTriangle`), mis. `⚠️ Kesesatan Logika Masuk: Ad Hominem`.
2. **Pilihan Pop-up Interaktif Kartu (`TechniqueChoiceModal`)**: Hasil dari pilihan pemain (seperti tingkat kesulitan `Practice Test`, tebakan `Judgment of Learning`, atau janji `If-Then Plan`) wajib langsung menembakkan badge stat (Progres, Pemahaman, Energi, Joy, Stres) dan badge status khusus (`🎯 Tebakan Akurat`, `📝 Janji Komitmen Diikat`).
3. **Pencairan Efek Tertunda (*Delayed Phase Payouts*)**: Bonus belajar yang baru cair di babak berikutnya (seperti Pemahaman tertunda `Sleep Consolidation` di Pagi hari atau progres `If-Then Plan` yang ditepati) wajib memunculkan float badge saat babak tersebut dimulai.
4. **Penyaluran Non-Blocking**: Event asinkron / tertunda ditampung sementara melalui `pendingFloatingAlerts` pada `ActiveRunState` dan langsung dikonsumsi secara reaktif oleh `GameplayScreen`.

## Aksesibilitas Minimum
- Teks kontras WCAG AA terhadap latarnya.
- Shortcut: `Tab` = sidebar akademik, `Esc` = pause. Semua tombol dapat difokus.

## Standar Tipografi & Skala Teks (Anti-Mikro & Skala Laptop)

### 1. Prinsip Skala Laptop (~0.667x)
Stage game terkunci pada resolusi kanonik **1920×1080 (16:9)** dan di-scale otomatis oleh letterbox CSS (`stage-viewport-wrapper`). Pada mayoritas laptop target pengguna (layar 1366×768 atau 1080p dengan display scaling OS 125%–150%), viewport efektif game tereduksi menjadi **~0.667x** dari ukuran desain:
- Teks `text-[10px]` (10px) tereduksi menjadi **6.67px** di layar fisik pemain (sama sekali tidak terbaca / unreadable).
- Teks `text-xs` (12px) tereduksi menjadi **8px** (melelahkan mata non-gamer).
- Teks `text-base` (16px) tereduksi menjadi **~10.7px** (terbaca nyaman dan jelas).

**DILARANG KERAS** menggunakan ukuran font mikro (`text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`) untuk seluruh elemen gameplay, narasi, nama matkul, efek kartu, indikator stat, dan tombol aksi.

### 2. Matriks Ukuran Font Minimum (Terkunci)

| Kategori Teks UI | Kelas Tailwind Wajib | Desain (1080p) | Tampilan Laptop (~0.667x) | Catatan & Styling |
|---|---|---|---|---|
| **Bodi / Narasi / Dialog Balon / Event** | `text-base` | 16px | ~10.7px | `font-medium` / `font-semibold`, leading `leading-relaxed` |
| **Deskripsi Efek Kartu & Inspektor** | `text-base` | 16px | ~10.7px | `font-bold` / `font-black`, langsung menyebut angka stat |
| **Keterangan Sekunder / Durasi Babak** | `text-sm` | 14px | ~9.3px | `font-medium` / `font-bold` (batas absolut teks non-badge) |
| **Badge Kategori / Status / Shortcut Tab** | `text-xs font-black` | 12px | 8px | `uppercase tracking-wider`, kontras tinggi solid |
| **Sub-Judul / Nama Matkul / Kartu Tugas** | `text-base` s.d. `text-lg` | 16px–18px | ~10.7px–12px | `font-black` / `font-bold`, leading `leading-snug` |
| **Header Modal / Judul Screen / KHS** | `text-xl` s.d. `text-3xl` | 20px–30px | ~13.3px–20px | `font-black tracking-wide` |
| **Angka Vitalitas HUD (Energi, Joy, Stres)** | `text-xl font-black` | 20px | ~13.3px | `tabular-nums tracking-tight` |
| **Nilai IPK Transkrip Akademik** | `text-6xl font-black` | 60px | ~40px | stempel besar di tengah kartu KHS |
| **Tombol Aksi Utama (Eksekusi, Mulai)** | `text-lg font-black` | 18px | ~12px | `uppercase tracking-wide` |
| **Master CTA Menu Utama** | `text-3xl font-black` | 30px | ~20px | tinggi tombol `h-[116px]` |

### 3. Kebijakan Transisi Teks Mikro (Freeze Layout Lama + Larangan Total di Kode Baru)
- **Komponen & Fitur Baru**: Dilarang keras memakai `text-[8px]`, `text-[9px]`, `text-[10px]`, atau `text-[11px]`. Seluruh komponen baru wajib mematuhi Matriks Ukuran Font Minimum di atas.
- **File Lama yang Sudah Stabil**: Untuk komponen/modal lama yang masih memuat ukuran mikro namun sudah berjalan baik dan memiliki tata letak rapat yang presisi, **jangan mengubah ukuran font-nya secara sepihak** saat melakukan bugfix atau revisi lain agar layout tidak bergeser/pecah—hanya lakukan upscaling pada file lama tersebut jika diminta secara eksplisit oleh user.
- **Penyisipan Sub-Elemen di Dalam Container Lama**: Jika menyisipkan badge/indikator kecil ke dalam container komponen lama yang belum di-upscale, ukuran teks sub-elemen tersebut diizinkan menyesuaikan proporsi container induknya agar tidak memicu *overflow* atau merusak tata letak sekitarnya.

---

## Hierarki Z-Index Kanonik & Stacking Context

Gunakan rentang `z-index` standar berikut pada stage 16:9 agar tidak terjadi tumpang tindih atau *stacking context trap*:

| Lapisan | Rentang Tailwind `z-*` | Contoh Komponen |
|---|---|---|
| **1. Background & Meja** | `z-0` s.d. `z-10` | `CrystalBackdrop`, ilustrasi meja belajar, watermark babak |
| **2. Kartu Tangan & Inspector** | `z-10` s.d. `z-30` | `CardFan` (kartu normal `10+idx`, hover `30`), `CardInspectorPanel` (`z-30`) |
| **3. HUD Utama & Papan Tugas** | `z-30` s.d. `z-40` | `GameplayTopBar`, `PinnedTasksDocket`, `GameplayBottomControls` |
| **4. Drawer, Sidebar & VN Story** | `z-50` | `AcademicSidebar`, `StoryDialoguePlayer`, slide-in drawer |
| **5. Modal In-Game & Pop-up** | `z-[100]` s.d. `z-[110]` | `GameplayModals`, `RestOutcomeModal`, `PauseMenu`, modal karakter Expert |
| **6. Toast & Floating FX** | `z-[120]` | Notifikasi delta stat melayang, banner interlude |
| **7. Tutorial & Spotlight Overlay** | `z-[100000]` ke atas | Driver.js overlay/popover, tombol `LEWATI TUTORIAL` |

> **Peringatan Stacking Context**: Elemen induk yang memiliki properti CSS `transform` (termasuk animasi `<motion.div>`) atau `position: fixed/absolute` dengan `z-index` rendah akan mengurung `z-index` seluruh elemen anaknya. Jika anak di dalamnya disorot oleh Driver.js, pastikan event klik ditangani lewat *capturing listener* di `window` sesuai guardrail di bawah.

---

## Dimensi Komponen & Spacing Anti-Tabrakan (Anti-Collision Guardrail)

### 1. Aturan Propagasi Offset Layout Saat Upscaling
Ketika dimensi suatu komponen di-upscale untuk menampung teks yang lebih besar (misal: `GameplayTopBar` bertambah tinggi dari 96px menjadi ~120px–130px):
1. **Dilarang keras membiarkan komponen di sekitarnya menumpuk (overlapping).**
2. Developer **wajib menghitung ulang** koordinat anchor (`top`, `bottom`, `left`, `right`) komponen di sekitarnya agar memiliki ruang nafas visual minimal **16px–24px**.
3. **Contoh Nyata**: Papan tugas aktif (`PinnedTasksDocket`) di sisi kiri atas awalnya berada di `top-28` (112px). Setelah TopBar di-upscale, badge profil karakter menabrak papan tugas. Offset `PinnedTasksDocket` wajib digeser ke `top-[138px]` sehingga tidak ada lagi irisan/tabrakan visual antara profil karakter dan papan tugas.

### 2. Standar Dimensi Minimum Komponen In-Game
- **HUD Vitalitas (`StatGauge.tsx`)**: Lebar gauge minimal `w-40` hingga `w-42`, tinggi bar minimal `h-3.5` hingga `h-4`.
- **Papan Tugas Kuliah (`PinnedTasksDocket.tsx`)**: Lebar papan minimal `w-[352px]` (bukan 304px), kartu tugas minimal `min-h-[100px]`, gap antar kartu `gap-2.5`.
- **Tombol Eksekusi Aksi Bawah (`GameplayBottomControls.tsx`)**: Tombol eksekusi tengah minimal `w-[400px]` s.d. `w-[420px]`, `h-20` s.d. `h-21`. Tombol bulat aksi (Rehat/Reroll) minimal `w-20 h-20` s.d. `w-21 h-21`.
- **Inspektor Kartu (`CardInspectorPanel.tsx`)**: Lebar panel minimal `w-[560px]` s.d. `w-[580px]`.
- **Laci Tugas & Lembar Akademik (`AcademicSidebar.tsx`)**: Lebar drawer minimal `w-[800px]` s.d. `w-[820px]`.
- **Pilihan Karakter (`CharacterSelectScreen.tsx`)**: Kartu roster `h-[280px]`, panel trait `w-[390px]`, podium konfirmasi bawah `h-[156px]`.

---

## Interaksi Modal & Driver.js Tutorial Spotlight Guardrail

Saat elemen UI menjadi target sorotan Driver.js (pada tutorial interaktif atau alur terpandu):
1. **Perilaku Bawaan Driver.js**: Driver.js memasang overlay SVG dan menambahkan event listener penangkap (`capture: true`) pada `document` yang memotong event klik bubbling React (`e.stopPropagation()` / `e.stopImmediatePropagation()`).
2. **Dual Click Binding pada Modal**:
   Setiap modal atau kartu yang menjadi target interaksi (misal `RestOutcomeModal`) wajib memiliki atribut `onClick={onClose}`, `cursor-pointer`, dan `pointer-events-auto` langsung pada kontainer ber-ID (`#tutorial-rest-outcome-card`), bukan hanya di wrapper `<motion.div>` di luarnya.
3. **Capturing Listener di TutorialGuide**:
   Setiap langkah tutorial yang menunggu klik pemain (seperti `PRACTICE_ACTIVATE_TASK`, `PRACTICE_REST_OUTCOME`, dll.) **WAJIB** memasang event listener penangkap pada window (`window.addEventListener('click', handler, true)` dan `pointerdown`) di [TutorialGuide.tsx](file:///d:/JadwalIn/game/src/components/TutorialGuide.tsx). Listener ini memicu aksi store, memutar audio SFX, menghancurkan instance Driver aktif, dan memajukan langkah tutorial secara deterministik sebelum event ditelan Driver.js.
4. **Sinkronisasi ID Selektor & Fallback**:
   Selektor Driver.js wajib sinkron persis dengan ID elemen yang dirender di DOM (misal `tutorial-card-${cardId}` vs `tutorial-card-${cardId}-${handIndex}`). Selalu gunakan fallback selector fleksibel:
   ```tsx
   element: document.querySelector('#tutorial-card-TEK_01')
     ? '#tutorial-card-TEK_01'
     : document.querySelector('[id^="tutorial-card-TEK_01"]')
     ? '[id^="tutorial-card-TEK_01"]'
     : '#tutorial-hand-cards'
   ```
