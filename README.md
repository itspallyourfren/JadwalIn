# Jadwal-In! — Production Release (Cloudflare) 🎓⚡

> **Branch:** `main` (Production Release Siap Main)  
> **Source Code & R&D:** Silakan beralih ke branch [`development`](https://github.com/itspallyourfren/JadwalIn/tree/development).

Branch ini didedikasikan khusus untuk **file bundel produksi final** game *Jadwal-In! Roguelike RPG Mahasiswa* yang siap dimainkan dan di-deploy langsung secara daring via **Cloudflare** menggunakan **Wrangler** atau **Cloudflare Pages**.

---

## 🚀 Panduan Deployment ke Cloudflare

### Opsi 1: Deploy Langsung via Wrangler CLI (Rekomendasi)

1. Pastikan Anda sudah login ke akun Cloudflare di terminal:
   ```bash
   npx wrangler login
   ```

2. Jalankan perintah deploy Cloudflare Pages:
   ```bash
   npm run deploy
   # atau:
   npx wrangler pages deploy ./production --project-name=jadwalin
   ```

3. Jalankan server preview lokal Cloudflare (opsional):
   ```bash
   npm run dev
   # atau:
   npx wrangler pages dev ./production
   ```

---

### Opsi 2: Sambungkan Git Otomatis di Cloudflare Dashboard

1. Masuk ke dashboard [Cloudflare](https://dash.cloudflare.com/) > **Compute (Workers & Pages)** > **Create** > **Pages** > **Connect to Git**.
2. Pilih repositori `itspallyourfren/JadwalIn`.
3. Pada pengaturan konfigurasi:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(kosongkan / None)*
   - **Build output directory:** `production`
4. Klik **Save and Deploy**. Game akan otomatis di-deploy setiap kali ada push ke branch `main`.

---

## 📂 Struktur Branch `main`

```
JadwalIn/ (branch: main)
├── production/          # Bundel web game mandiri siap main
│   ├── assets/          # Script, CSS, sprite karakter, kartu, BGM, dan SFX
│   ├── index.html       # Entry point web game (rasio 16:9)
│   └── README.md        # Catatan bundel produksi
├── wrangler.jsonc       # Konfigurasi Cloudflare Pages / Static Assets
├── package.json         # Skrip perintah Wrangler
└── README.md            # Dokumentasi rilis produksi
```

---

## 🛠️ Ingin Melihat Source Code & R&D Lengkap?

Seluruh kode sumber Vite + React 19 + TypeScript, suite pengujian Vitest (153 tests), skrip simulasi 250x, lembar data game Google Sheets, dan dokumen arsitektur PRD/SPEC tersimpan lengkap pada branch:
👉 **[`development`](https://github.com/itspallyourfren/JadwalIn/tree/development)**

Untuk beralih di lokal:
```bash
git checkout development
```
