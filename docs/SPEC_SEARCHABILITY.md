# SPEC — Searchability, Multi-Engine SEO & GEO (`jadwalin.xyz`)

- **Arsitektur**: Static Discovery Layer (Zero-Dependency Build-Time HTML Generator) + Vite SPA Game Runtime (`/`) + Cloudflare Pages + IndexNow Automation
- **Domain Kanonik**: `https://jadwalin.xyz/` (host `jadwalin-6y4.pages.dev` sudah redirect ke `jadwalin.xyz`)
- **Dependensi Baru**: **0** (menggunakan `tsx` dan Node stdlib yang sudah ada di `game/package.json`)
- **Verifikasi**: `npm run build` (`tsc -b && vite build && tsx scripts/generate-seo-pages.ts`), `npm test -- --run` (termasuk `seoIntegrity.test.ts`), dan validasi HTML/JSON-LD/IndexNow.

## 1. Tujuan & Metrik Keberhasilan
1. Mengindeks `https://jadwalin.xyz/` dan halaman statis pendampingnya (`/id/`, `/about/`, `/techniques/`) di seluruh browser & mesin pencari utama (Google/Chrome/Safari, Bing/Edge/DuckDuckGo/Yahoo/Ecosia, Yandex, Brave Search, Applebot, dan AI Search/GEO).
2. Memisahkan identitas entitas **Jadwal-In!** (game RPG deckbuilding anti-prokrastinasi mahasiswa) dari `jadwalin.me` (SaaS *appointment booking*) melalui JSON-LD `@graph`, `disambiguatingDescription`, `alternateName`, dan `sameAs`.
3. Menangkap trafik pencarian dwibahasa (Bahasa Indonesia & Inggris) termasuk pencarian *long-tail* 58 teknik belajar berbasis bukti dan analitik MAPS-15 tanpa mengubah UI game 16:9 atau menambah dependency SSR.

## 2. Ruang Lingkup Implementasi
- **Unifikasi Domain**: `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.webmanifest`, `404.html`, `_headers` seluruhnya menunjuk `https://jadwalin.xyz/`.
- **Structured Data (`JSON-LD @graph`)**: `VideoGame` + `WebApplication`, `WebSite`, dan `FAQPage` dengan `sameAs` (`https://github.com/itspallyourfren/JadwalIn`, `https://github.com/itspallyourfren/jadwalin-app`).
- **Static Discovery Pages (Build-Time)**: `game/scripts/generate-seo-pages.ts` membaca `src/data/teknik.json`, `src/data/teknik_realita.json`, dan `src/data/karakter.json` untuk menghasilkan:
  - `dist/id/index.html` (halaman pengantar Bahasa Indonesia + CTA ke `/`)
  - `dist/about/index.html` (halaman profil, riset MAPS-15, dan FAQ dwibahasa)
  - `dist/techniques/index.html` (ensiklopedia statis 58 teknik belajar + sitasi ilmiah, bebas kode internal `TEK_nn`)
  - Pembaruan otomatis `lastmod` pada `dist/sitemap.xml` (dan `public/sitemap.xml`).
- **IndexNow & Service Worker Safety**: Key file `public/<key>.txt`, skrip `game/scripts/ping-indexnow.ts` (`npm run seo:ping`), dan bypass `sw.js` untuk `.xml`, `.txt`, `.webmanifest`.
- **Automated Regression Guard**: `game/src/engine/seoIntegrity.test.ts` memastikan nol kebocoran `.pages.dev`, JSON-LD valid, dan nol kebocoran kode internal.

## 3. Batasan Eksplisit (Out of Scope)
- Tidak menambahkan SSR framework, React Router, atau dependency npm baru.
- Tidak mengubah layout 16:9 atau gameplay UI di `game/src/screens/` & `game/src/components/`.
- Tidak menyentuh branch `main` (kerja dilakukan di branch `prototype`).
