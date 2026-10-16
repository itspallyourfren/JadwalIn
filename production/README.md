# Jadwal-In! — Production Release Bundle

Bundel mandiri (*standalone production build*) game **Jadwal-In! Roguelike RPG**.
Folder ini berisi aset statis dan kode terkompilasi yang sudah dioptimasi, bebas dari dependensi pembangunan (*build tools*) dan Node.js runtime.

---

## Cara Menjalankan & Menyebarkan (Deployment)

### 1. Upload ke itch.io (HTML5 Web Game)
1. Pilih semua isi folder ini (`index.html` dan folder `assets/`).
2. Kompres ke format `.zip` (misal `jadwalin-web-v1.0.zip`).
3. Pada dashboard proyek itch.io, atur jenis proyek ke **HTML**, upload zip, dan centang opsi *"This file will be played in the browser"*.
4. Atur viewport ke rasio **16:9** (rekomendasi: 1280×720 atau 1920×1080).

### 2. Hosting Statis (Vercel / Netlify / Cloudflare Pages / GitHub Pages)
- Langsung unggah (*drag-and-drop*) seluruh folder ini ke dashboard Netlify Drop atau sambungkan direktori ini sebagai *publish directory*.

### 3. Testing Lokal di Komputer
Buka terminal dan jalankan salah satu perintah server statis berikut:

```bash
# Opsi A: Menggunakan npx serve
npx serve .

# Opsi B: Menggunakan Python
python -m http.server 8080
```
Lalu buka browser di `http://localhost:8080` (atau port yang ditampilkan).
