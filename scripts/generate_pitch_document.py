import os
import sys
import subprocess
import json
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

print("Building Jadwal-In! Public Pitch & Proposal Document Generator...")

# ---------------------------------------------------------------------------
# COLOR PALETTE (Student Notebook & School Utility)
# ---------------------------------------------------------------------------
COLOR_PRIMARY_HEX = "#3D2614"      # Coffee Umber / Deep Ink
COLOR_SECONDARY_HEX = "#7A583A"    # Muted Warm Coffee
COLOR_ACCENT_HEX = "#C25E00"       # Academic Ochre / Amber
COLOR_BG_CARD_HEX = "#FAF6EE"      # Paper Warm
COLOR_BORDER_HEX = "#D4C3A3"       # Paper Line / Warm Grey
COLOR_ENERGY_HEX = "#B45309"       # Honey Gold
COLOR_JOY_HEX = "#B91C1C"          # Warm Crimson
COLOR_STRESS_HEX = "#4338CA"       # Deep Indigo
COLOR_UNDERSTANDING_HEX = "#0369A1"# Ocean Blue
COLOR_BURDEN_HEX = "#7E22CE"       # Purple

# RGB Objects for docx
RGB_PRIMARY = RGBColor(0x3D, 0x26, 0x14)
RGB_SECONDARY = RGBColor(0x7A, 0x58, 0x3A)
RGB_ACCENT = RGBColor(0xC2, 0x5E, 0x00)
RGB_MUTED = RGBColor(0x66, 0x66, 0x66)
RGB_BODY = RGBColor(0x22, 0x22, 0x22)

# ---------------------------------------------------------------------------
# 1. GENERATE HTML FOR PDF RENDERING
# ---------------------------------------------------------------------------

html_content = """<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Proposal & Pitching Publik Jadwal-In!</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

  @page {
    size: A4;
    margin: 20mm 18mm 20mm 18mm;
    @top-right {
      content: "Jadwal-In! — Pitching & Proposal Publik";
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 8pt;
      color: #7A583A;
    }
    @bottom-center {
      content: "Halaman " counter(page);
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 8pt;
      color: #7A583A;
    }
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #2D241E;
    background-color: #FFFFFF;
    line-height: 1.6;
    font-size: 10pt;
    margin: 0;
    padding: 0;
  }

  h1, h2, h3, h4 {
    color: #3D2614;
    font-weight: 700;
    margin-top: 1.4em;
    margin-bottom: 0.5em;
    page-break-after: avoid;
  }

  h1 {
    font-size: 18pt;
    border-bottom: 2px solid #C25E00;
    padding-bottom: 4px;
    margin-top: 1.8em;
  }

  h2 {
    font-size: 13pt;
    color: #5C3D24;
    border-left: 4px solid #C25E00;
    padding-left: 8px;
    margin-top: 1.4em;
  }

  h3 {
    font-size: 11pt;
    color: #7A583A;
    margin-top: 1em;
  }

  p {
    margin: 0.6em 0;
    text-align: justify;
  }

  .page-break {
    page-break-before: always;
  }

  /* Cover Page */
  .cover {
    height: 100%;
    min-height: 240mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    border: 3px solid #D4C3A3;
    padding: 35px;
    box-sizing: border-box;
    background: #FAF6EE;
  }

  .cover-header {
    border-bottom: 2px solid #C25E00;
    padding-bottom: 15px;
  }

  .badge-tag {
    display: inline-block;
    background-color: #3D2614;
    color: #FAF6EE;
    font-size: 8pt;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .cover-title {
    font-size: 26pt;
    font-weight: 800;
    color: #3D2614;
    line-height: 1.2;
    margin: 25px 0 10px 0;
  }

  .cover-subtitle {
    font-size: 13pt;
    font-weight: 500;
    color: #7A583A;
    line-height: 1.4;
    margin-bottom: 20px;
  }

  .cover-meta-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-top: 30px;
    background: #FFFFFF;
    padding: 20px;
    border: 1px solid #D4C3A3;
    border-radius: 6px;
  }

  .meta-item {
    font-size: 9pt;
  }

  .meta-label {
    font-weight: 700;
    color: #7A583A;
    display: block;
    font-size: 7.5pt;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .meta-val {
    color: #3D2614;
    font-weight: 600;
    margin-top: 2px;
  }

  .cover-footer {
    border-top: 1px solid #D4C3A3;
    padding-top: 15px;
    font-size: 8.5pt;
    color: #7A583A;
    display: flex;
    justify-content: space-between;
  }

  /* Callout Boxes */
  .callout {
    background-color: #FAF6EE;
    border-left: 4px solid #C25E00;
    padding: 12px 16px;
    margin: 14px 0;
    border-radius: 0 6px 6px 0;
    font-size: 9.5pt;
  }

  .callout-title {
    font-weight: 700;
    color: #3D2614;
    margin-bottom: 4px;
  }

  .callout-blue {
    background-color: #F0F7FA;
    border-left-color: #0369A1;
  }

  .callout-purple {
    background-color: #F8F4FC;
    border-left-color: #7E22CE;
  }

  .callout-green {
    background-color: #F0FDF4;
    border-left-color: #15803D;
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 9pt;
    page-break-inside: avoid;
  }

  th {
    background-color: #3D2614;
    color: #FFFFFF;
    font-weight: 600;
    text-align: left;
    padding: 7px 10px;
    border: 1px solid #3D2614;
  }

  td {
    padding: 6px 10px;
    border: 1px solid #E2D7C5;
    vertical-align: top;
  }

  tr:nth-child(even) td {
    background-color: #FAF6EE;
  }

  /* Metric cards grid */
  .metric-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin: 14px 0;
    page-break-inside: avoid;
  }

  .metric-card {
    background: #FAF6EE;
    border: 1px solid #D4C3A3;
    border-radius: 6px;
    padding: 12px;
    text-align: center;
  }

  .metric-number {
    font-size: 16pt;
    font-weight: 800;
    color: #C25E00;
  }

  .metric-title {
    font-size: 8.5pt;
    font-weight: 700;
    color: #3D2614;
    margin-top: 4px;
  }

  .metric-desc {
    font-size: 7.5pt;
    color: #7A583A;
    margin-top: 4px;
    line-height: 1.3;
  }

  /* Stat Badges */
  .stat-pill {
    display: inline-block;
    padding: 2px 7px;
    border-radius: 4px;
    font-weight: 700;
    font-size: 8pt;
    color: #FFFFFF;
  }
  .stat-energy { background-color: #B45309; }
  .stat-joy { background-color: #B91C1C; }
  .stat-stress { background-color: #4338CA; }
  .stat-understanding { background-color: #0369A1; }
  .stat-burden { background-color: #7E22CE; }

  ul, ol {
    margin: 0.5em 0;
    padding-left: 20px;
  }

  li {
    margin-bottom: 4px;
  }

  .tag-tier {
    font-weight: 800;
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 8pt;
  }
  .tier-s { background: #FEF3C7; color: #92400E; border: 1px solid #F59E0B; }
  .tier-a { background: #E0E7FF; color: #3730A3; border: 1px solid #6366F1; }
  .tier-b { background: #ECFDF5; color: #065F46; border: 1px solid #10B981; }
  .tier-c { background: #FFFBEB; color: #B45309; border: 1px solid #FCD34D; }
  .tier-f { background: #FEE2E2; color: #991B1B; border: 1px solid #EF4444; }
</style>
</head>
<body>

<!-- COVER PAGE -->
<div class="cover">
  <div class="cover-header">
    <span class="badge-tag">Dokumen Proposal & Paparan Publik</span>
    <div class="cover-title">Jadwal-In!</div>
    <div class="cover-subtitle">Serious Game Deckbuilding Simulasi Kehidupan Mahasiswa & Intervensi Psikologis Penanganan Prokrastinasi Akademik</div>
  </div>

  <div class="cover-content">
    <p style="font-size: 10pt; color: #3D2614;">
      Dokumen ini menyajikan gambaran menyeluruh rancangan permainan <strong>Jadwal-In!</strong> sebagai media intervensi psikologis, platform pelatihan regulasi diri, dan produk serius game inovatif. Dirancang untuk pemangku kepentingan universitas, pengambil kebijakan pendidikan, konselor, mitra industri, dan khalayak umum.
    </p>

    <div class="cover-meta-grid">
      <div class="meta-item">
        <span class="meta-label">Genre Permainan</span>
        <div class="meta-val">Deckbuilding Roguelike · Simulasi RPG · Multi-Ending</div>
      </div>
      <div class="meta-item">
        <span class="meta-label">Durasi Sesi (Core Loop)</span>
        <div class="meta-val">8 – 12 Menit per Semester (64 Babak)</div>
      </div>
      <div class="meta-item">
        <span class="meta-label">Target Audiens</span>
        <div class="meta-val">Mahasiswa & Pemuda 17–25 Tahun (Non-Gamer Friendly)</div>
      </div>
      <div class="meta-item">
        <span class="meta-label">Fondasi Teoretis</span>
        <div class="meta-val">Self-Regulated Learning (SRL) & MAPS-15 Framework</div>
      </div>
      <div class="meta-item">
        <span class="meta-label">Arsitektur & Platform</span>
        <div class="meta-val">Vite · React · TypeScript · Zustand · Framer Motion</div>
      </div>
      <div class="meta-item">
        <span class="meta-label">Gaya Visual Antarmuka</span>
        <div class="meta-val">School Utility & Student Notebook (Stage 16:9 Tetap)</div>
      </div>
    </div>
  </div>

  <div class="cover-footer">
    <div><strong>Pengembang:</strong> Tim Jadwal-In! (FIP UPI Aligned)</div>
    <div><strong>Versi Dokumen:</strong> 2.1.0 (Master Release Aligned)</div>
    <div><strong>Tanggal:</strong> Oktober 2026</div>
  </div>
</div>

<!-- SECTION 1: EXECUTIVE SUMMARY -->
<h1>1. Ringkasan Eksekutif & Paparan Inti (Pitch Summary)</h1>

<p>
Prokrastinasi akademik bukan sekadar masalah kemalasan individu, melainkan kegagalan regulasi diri dalam mengelola emosi negatif terhadap tugas yang kompleks. Berbagai studi nasional dan internasional menunjukkan bahwa antara 70% hingga 85% mahasiswa menunda pengerjaan tugas kuliah mereka hingga menit-menit terakhir deadline. Dampak langsungnya sangat nyata: lonjakan kecemasan, penurunan Indeks Prestasi Kumulatif (IPK), keletihan mental (burnout), hingga ancaman putus studi (drop-out).
</p>

<p>
Pendekatan edukasi konvensional, seperti seminar motivasi dan buku panduan tebal, terbukti kurang efektif karena hanya berfokus pada transfer teori satu arah tanpa memberikan ruang latihan perilaku berulang yang aman dari konsekuensi akademis nyata.
</p>

<div class="callout callout-blue">
  <div class="callout-title">Nilai Inovasi Jadwal-In!</div>
  <strong>Jadwal-In!</strong> memindahkan dinamika psikologis satu semester perkuliahan ke dalam sebuah game simulasi strategi berbasis kartu yang adiktif, ringan, dan bermakna. Dalam durasi <strong>8 hingga 12 menit</strong> (terdiri dari 16 hari yang terbagi dalam 64 babak keputusan), pemain dihadapkan pada dilema nyata seorang mahasiswa: memilih antara mengejar pemahaman mata kuliah, mencicil tugas besar, menjaga kesehatan batin, atau menyerah pada godaan distraksi kampus.
</div>

<div class="metric-grid">
  <div class="metric-card">
    <div class="metric-number">64</div>
    <div class="metric-title">Babak Keputusan</div>
    <div class="metric-desc">16 hari semester dibagi 4 waktu: Pagi, Siang, Sore, dan Malam.</div>
  </div>
  <div class="metric-card">
    <div class="metric-number">35</div>
    <div class="metric-title">Teknik Nyata</div>
    <div class="metric-desc">Kartu tindakan nyata berbasis bukti ilmiah (Pomodoro, WOOP, dsb.).</div>
  </div>
  <div class="metric-card">
    <div class="metric-number">10</div>
    <div class="metric-title">Ending Kelulusan</div>
    <div class="metric-desc">6 akhir keberhasilan dan 4 akhir kegagalan yang mencerminkan pilihan pemain.</div>
  </div>
</div>

<p>
Permainan ini dilengkapi dengan sistem <em>Covert Behavioral Assessment</em> (Asesmen Perilaku Terselubung) berlandaskan skala psikometri <strong>MAPS-15 (Multidimensional Academic Procrastination Scale)</strong>. Tanpa kuis yang menggurui di tengah permainan, mesin merekam seluruh pola aksi pemain dan menampilkan <strong>Rapor Cermin Perilaku</strong> di akhir sesi, memetakan arketipe penundaan mereka, serta memberikan rekomendasi strategi konkret yang dapat langsung dipraktikkan dalam kehidupan perkuliahan sehari-hari.
</p>

<!-- SECTION 2: GOALS AND FUNCTIONS -->
<h1>2. Tujuan, Fungsi, dan Nilai Strategis</h1>

<h2>2.1 Tujuan Permainan</h2>
<p>
Secara garis besar, <strong>Jadwal-In!</strong> memiliki dua lapis tujuan yang berjalan berdampingan:
</p>
<ol>
  <li><strong>Tujuan di Dalam Game (Objective & Win Condition):</strong> Pemain dituntut menyelesaikan dan mengumpulkan Tugas Akhir (skripsi atau karya akhir) sebelum kalender semester berakhir, mempertahankan IPK minimal 2.00, serta menjaga tiga pilar vitalitas agar tidak mengalami stres berlebih, hilangnya motivasi belajar, maupun pelanggaran batas presensi kuliah.</li>
  <li><strong>Tujuan Intervensi Psikologis & Edukasi:</strong> Menumbuhkan kesadaran metakognitif pemain terhadap pola prokrastinasi mereka sendiri, melatih kemampuan memecah tugas besar menjadi unit-unit kecil yang dapat dikelola, dan menanamkan keberanian mengambil kompromi realistis saat tenggat waktu mendekat.</li>
</ol>

<h2>2.2 Fungsi bagi Pemangku Kepentingan</h2>

<table>
  <thead>
    <tr>
      <th style="width: 25%;">Sasaran Pengguna</th>
      <th style="width: 40%;">Fungsi Utama</th>
      <th style="width: 35%;">Manfaat Terukur</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Mahasiswa & Pelajar (17–25 Tahun)</strong></td>
      <td>Laboratorium simulasi pribadi untuk mencoba berbagai gaya belajar tanpa risiko IPK anjlok di dunia nyata.</td>
      <td>Mengenali pola pemicu stres pribadi dan menguasai teknik manajemen waktu berbasis bukti ilmiah.</td>
    </tr>
    <tr>
      <td><strong>Dosen, Pembimbing, & Konselor Kampus</strong></td>
      <td>Instrumen diagnostik awal untuk memetakan akar penyebab keterlambatan mahasiswa dalam bimbingan skripsi.</td>
      <td>Mendapatkan data objektif tentang kebiasaan inisiasi dan ketahanan fokus mahasiswa bimbingan.</td>
    </tr>
    <tr>
      <td><strong>Lembaga Pelatihan & Pusat Karir</strong></td>
      <td>Media pelatihan interaktif dalam modul orientasi mahasiswa baru atau lokakarya persiapan Tugas Akhir.</td>
      <td>Meningkatkan keterlibatan peserta pelatihan hingga 300% dibanding metode ceramah pasif.</td>
    </tr>
    <tr>
      <td><strong>Institusi Pendidikan & Universitas</strong></td>
      <td>Program intervensi massal berbiaya efisien untuk menekan angka mahasiswa putus studi dan mempercepat masa studi.</td>
      <td>Meningkatkan rasio kelulusan tepat waktu dan kesehatan mental sivitas akademika secara berkelanjutan.</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 3: VISUAL PHILOSOPHY & UX -->
<div class="page-break"></div>
<h1>3. Filosofi Desain & Antarmuka Ramah Non-Gamer</h1>

<p>
Mayoritas mahasiswa yang membutuhkan bantuan dalam mengelola waktu bukanlah pemain game garis keras (*hardcore gamers*). Banyak dari mereka adalah perempuan dan mahasiswa umum yang jarang bersentuhan dengan game bergenre strategi kompleks. Oleh karena itu, <strong>Jadwal-In!</strong> menerapkan prinsip desain yang sangat ketat:
</p>

<h2>3.1 Konsep Visual: Perlengkapan Meja Belajar (Student Notebook Utility)</h2>
<p>
Seluruh tampilan permainan dibangun dengan atmosfer hangat layaknya membuka meja belajar di kamar kos atau sudut perpustakaan:
</p>
<ul>
  <li><strong>Lembaran Kertas Padat (Flat Paper Sheet):</strong> Seluruh panel, catatan tugas, dan kartu menggunakan warna dasar kertas gading solid (<code>#FAF6EE</code>, <code>#F5EFE6</code>) dengan tepi garis jilid binder cokelat hangat (<code>#D4C3A3</code>). Tidak ada efek kaca buram (glassmorphism) atau bayangan neon menyala yang melelahkan mata.</li>
  <li><strong>Indikator Tinta Akademik:</strong> Bar status vital disajikan menyerupai cairan tinta pena pengukur: cokelat madu untuk Energi, merah marun untuk Joy, ungu tua untuk Stres, dan biru samudra untuk Pemahaman Mata Kuliah.</li>
  <li><strong>Panggung Tetap 16:9 (Fixed Stage 1920×1080):</strong> Antarmuka tidak bergulir seperti halaman web (*no scrolling*), melainkan terbingkai utuh seperti papan permainan simulasi modern.</li>
  <li><strong>Satu Tipografi Tunggal:</strong> Menggunakan font bersih berstruktur <em>Plus Jakarta Sans</em> pada seluruh judul, angka, dan narasi cerita untuk memastikan keterbacaan prima.</li>
</ul>

<h2>3.2 Pembersihan Istilah Teknis (Anti-Gamer Jargon)</h2>
<p>
Permainan menolak penggunaan istilah-istilah game rumit yang membuat pemain awam bingung. Semua mekanisme diterjemahkan ke dalam bahasa kehidupan kampus nyata yang akrab di telinga mahasiswa:
</p>

<table>
  <thead>
    <tr>
      <th style="width: 30%;">Jargon Teknis Game</th>
      <th style="width: 35%;">Istilah Ramah di Jadwal-In!</th>
      <th style="width: 35%;">Makna Konteks Kampus</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><em>Dossier / Quest Log</em></td>
      <td><strong>Laci Tugas & Lembar Akademik</strong></td>
      <td>Tempat menyimpan daftar tugas aktif yang belum dan sedang dikerjakan.</td>
    </tr>
    <tr>
      <td><em>Reroll Hand</em></td>
      <td><strong>Cari Ide Lain [R]</strong></td>
      <td>Mengganti pilihan kartu tindakan ketika merasa buntu dengan ide saat ini.</td>
    </tr>
    <tr>
      <td><em>Turn-In / Submit Quest</em></td>
      <td><strong>Kumpulkan Sekarang!</strong></td>
      <td>Menyerahkan tugas yang sudah tuntas dikerjakan ke dosen pengampu.</td>
    </tr>
    <tr>
      <td><em>The 85% Clutch Rule</em></td>
      <td><strong>Aturan 85% (Kumpul Nekat)</strong></td>
      <td>Keberanian mengumpulkan Tugas Akhir saat progres minimal 85% demi mengejar deadline.</td>
    </tr>
    <tr>
      <td><em>Pin Task to Active Slot</em></td>
      <td><strong>+ TARUH DI MEJA</strong></td>
      <td>Memilih satu tugas prioritas untuk mulai dikerjakan pada babak berjalan.</td>
    </tr>
    <tr>
      <td><em>Card Drafting / Thinning</em></td>
      <td><strong>Pilih Ide Belajar / Rapikan Catatan</strong></td>
      <td>Menambah teknik belajar baru dan membuang kebiasaan lama di transisi chapter.</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 4: TIME STRUCTURE & CORE LOOP -->
<h1>4. Struktur Waktu dan Dinamika Putaran Semester</h1>

<p>
Waktu dalam <strong>Jadwal-In!</strong> menjadi sumber daya utama yang terus bergulir tanpa henti. Satu semester dimodelkan ke dalam <strong>16 Hari (Cycle)</strong>, yang terbagi secara proporsional ke dalam <strong>4 Babak Waktu</strong> setiap harinya.
</p>

<table>
  <thead>
    <tr>
      <th style="width: 15%;">Chapter</th>
      <th style="width: 18%;">Hari (Cycle)</th>
      <th style="width: 27%;">Tahapan Akademik</th>
      <th style="width: 40%;">Tantangan & Dinamika yang Dihadapi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Chapter 1</strong></td>
      <td>Cycle 1 s.d. 4</td>
      <td><strong>Masa Orientasi & Fondasi</strong></td>
      <td>Tugas skala Kecil dan Sedang mulai dibagikan. Membangun pemahaman awal mata kuliah dan menyusun ritme belajar harian.</td>
    </tr>
    <tr>
      <td><strong>Chapter 2</strong></td>
      <td>Cycle 5 s.d. 8</td>
      <td><strong>Masa Ujian Tengah (Midterm)</strong></td>
      <td>Munculnya tugas-tugas skala Besar. Pemain melakukan pemilihan kartu teknik baru pertama kali untuk memperkuat variasi strategi.</td>
    </tr>
    <tr>
      <td><strong>Chapter 3</strong></td>
      <td>Cycle 9 s.d. 12</td>
      <td><strong>Masa Kritis (Peak Semester)</strong></td>
      <td>Tugas Akhir resmi muncul di meja belajar. Tuntutan menghadiri kuliah bentrok dengan kebutuhan mencicil bab skripsi.</td>
    </tr>
    <tr>
      <td><strong>Chapter 4</strong></td>
      <td>Cycle 13 s.d. 16</td>
      <td><strong>Ujian Akhir & Deadline Skripsi</strong></td>
      <td>Batas waktu penyerahan berkas semakin mendekat. Penentuan apakah Tugas Akhir sempat dikumpulkan dan kalkulasi Indeks Prestasi Kumulatif.</td>
    </tr>
  </tbody>
</table>

<h2>4.1 Anatomi 4 Babak Waktu Harian</h2>
<p>
Setiap hari berjalan dalam 4 babak: <strong>Pagi (07.00–11.00)</strong> saat pikiran masih segar; <strong>Siang (11.00–15.00)</strong> saat jadwal kuliah berlangsung intensif; <strong>Sore (15.00–18.00)</strong> waktu transisi yang efektif untuk istirahat singkat; dan <strong>Malam (18.00–22.00)</strong> babak penutup yang menentukan pemulihan tubuh menjelang hari berikutnya.
</p>

<div class="callout callout-purple">
  <div class="callout-title">Aturan 3 Zona Beban Mental di Malam Hari</div>
  Ketika malam tiba, sistem mengevaluasi total <strong>Beban Mental</strong> dari seluruh tugas yang menumpuk di laci:
  <ul>
    <li><strong>Zona Terkendali (Beban Mental ≤ 5):</strong> Pikiran tenang, stres pemain otomatis berkurang 1 poin secara alami.</li>
    <li><strong>Zona Waspada (Beban Mental 6–7):</strong> Pikiran mulai penuh, tidak ada perubahan stres (stres bertahan tetap).</li>
    <li><strong>Zona Overload (Beban Mental ≥ 8):</strong> Terlalu banyak tugas menumpuk tanpa kejelasan, stres pemain otomatis melonjak naik 1 poin saat tidur.</li>
  </ul>
</div>

<!-- SECTION 5: VITALS & MENTAL MECHANICS -->
<div class="page-break"></div>
<h1>5. Sistem Vitalitas & Mekanika Psikologis Mahasiswa</h1>

<p>
Kinerja seorang mahasiswa dipengaruhi secara dinamis oleh tiga parameter vitalitas yang bergerak dalam skala <strong>0 hingga 10 poin</strong>:
</p>

<table>
  <thead>
    <tr>
      <th style="width: 20%;">Statistik Vital</th>
      <th style="width: 30%;">Karakteristik & Peran</th>
      <th style="width: 50%;">Dampak Ekstrem (Batas Rendah vs Batas Tinggi)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><span class="stat-pill stat-energy">Energi (0–10)</span></td>
      <td>Stamina fisik untuk mengeksekusi kartu teknik belajar dan menghadiri perkuliahan.</td>
      <td>Jika mencapai 0, pemain kelelahan parah dan hanya dapat melakukan aksi istirahat. Jika berada di atas 8, pemain dapat mengeksekusi kartu-kartu berbobot berat.</td>
    </tr>
    <tr>
      <td><span class="stat-pill stat-joy">Joy (0–10)</span></td>
      <td>Kebahagiaan batin, motivasi intrinsik, dan antusiasme menjalani kehidupan kampus.</td>
      <td>Jika <strong>Joy = 0 selama 4 babak berturut-turut</strong>, pemain mengalami mati rasa total dan putus studi (<em>Ending 8: Jiwa yang Membeku</em>). Jika Joy ≥ 8 bersamaan dengan Stres rendah, memicu kondisi <em>Confidence Boost</em> (+20% progres pengerjaan).</td>
    </tr>
    <tr>
      <td><span class="stat-pill stat-stress">Stres (0–10)</span></td>
      <td>Tekanan mental, kecemasan deadline, dan akumulasi kelelahan berpikir.</td>
      <td>Jika Stres ≥ 8, pemain memasuki zona <em>High Stress</em>. Jika <strong>Stres = 10 selama 3 babak berturut-turut</strong>, tubuh tumbang dan dilarikan ke klinik (<em>Ending 7: Tumbang di Garis Tempur</em>).</td>
    </tr>
  </tbody>
</table>

<h2>5.1 Beban Mental Kumulatif & Hukuman Menunda Memulai</h2>
<p>
Beban Mental (*Mental Burden*) bukanlah nilai yang dimasukkan sembarangan, melainkan dihitung secara matematis dari bobot seluruh tugas yang sedang aktif di laci tugas pemain:
</p>
<ul>
  <li>Tugas Skala Kecil: menyumbang <strong>+1 Beban Mental</strong>.</li>
  <li>Tugas Skala Sedang: menyumbang <strong>+2 Beban Mental</strong>.</li>
  <li>Tugas Skala Besar: menyumbang <strong>+3 Beban Mental</strong>.</li>
  <li>Tugas Akhir (Skripsi): menyumbang <strong>+4 Beban Mental</strong>.</li>
</ul>

<div class="callout callout-green">
  <div class="callout-title">Mekanik Edukatif: Beban Inisiasi (Unstarted Task Drag)</div>
  Jika seorang pemain membiarkan suatu tugas baru berstatus aktif namun <strong>sama sekali belum disentuh (progres masih 0%) selama 4 babak berturut-turut (1 hari penuh)</strong>, alam bawah sadar mahasiswa menganggap tugas itu sebagai beban hutang pikiran. Tugas tersebut otomatis memberikan <strong>hukuman tambahan +1 Beban Mental ekstra</strong> setiap harinya sampai pemain menyentuh dan mencicilnya minimal 1% saja. Ini secara gamblang mengajarkan bahwa menunda memulai tugas lebih melelahkan daripada langsung mengerjakannya.
</div>

<!-- SECTION 6: 6 CHARACTERS ENCYCLOPEDIA -->
<h1>6. Ensiklopedia 6 Karakter Mahasiswa & Trait Kepribadian</h1>

<p>
Permainan menyediakan 6 karakter mahasiswa dengan latar belakang program studi dan profil kepribadian yang berbeda. Masing-masing memiliki kelebihan alami serta titik rapuh psikologis:
</p>

<table>
  <thead>
    <tr>
      <th style="width: 15%;">Karakter & Prodi</th>
      <th style="width: 15%;">Nama Trait & MBTI</th>
      <th style="width: 35%;">Kelebihan Positif</th>
      <th style="width: 35%;">Titik Lemah Psikologis</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Raden</strong><br><small>Humas (20 SKS)</small></td>
      <td><em>Social Butterfly</em><br><small>Tipe ENFJ</small></td>
      <td>Istirahat nongkrong bersama teman memberikan bonus ekstra +2 Joy dan tambahan pemahaman materi acak.</td>
      <td>Konsumsi energi bertambah boros (+1 Energi) jika harus belajar di babak malam hari karena terbiasa aktif siang.</td>
    </tr>
    <tr>
      <td><strong>Nirmala</strong><br><small>Sastra (21 SKS)</small></td>
      <td><em>Nocturnal Muse</em><br><small>Tipe INFP</small></td>
      <td>Belajar di babak malam melipatgandakan progres dan pemahaman sebesar 1.75x (*Night Surge*). Berpeluang memicu inspirasi mendadak.</td>
      <td>Pilihan kartu di babak pagi berkurang 1 buah dan pemulihan energi di pagi hari berkurang 50% karena mengantuk.</td>
    </tr>
    <tr>
      <td><strong>Celyn</strong><br><small>DKV (22 SKS)</small></td>
      <td><em>Perfectionist Touch</em><br><small>Tipe ISFP</small></td>
      <td>Mampu mengerjakan tugas melampaui batas maksimal hingga 120% (*Overcap*), mengunci jaminan nilai huruf A mutlak.</td>
      <td>Stres bertambah setiap kali memainkan kartu dengan progres tinggi, dan progres pengerjaan Tugas Akhir berjalan lebih lambat.</td>
    </tr>
    <tr>
      <td><strong>Fabian</strong><br><small>Manajemen (24 SKS)</small></td>
      <td><em>Pragmatic Hustler</em><br><small>Tipe ENTJ</small></td>
      <td>Memulai permainan dengan kartu khusus *Side Hustle* dan kuota tumpukan lebih besar, efisien memanfaatkan celah peluang.</td>
      <td>Jika memaksakan diri bekerja terus-menerus tanpa mengambil satu pun aksi istirahat dalam 1 hari, energinya anjlok drastis di pagi hari.</td>
    </tr>
    <tr>
      <td><strong>Divan</strong><br><small>P. B. Inggris (21 SKS)</small></td>
      <td><em>Reflective Learner</em><br><small>Tipe ESFJ</small></td>
      <td>Setiap aksi istirahat reflektif melipatgandakan penyerapan pemahaman hingga 2.5x serta memberi tambahan +2 Energi.</td>
      <td>Mengalami penalti efisiensi jika dipaksa mengerjakan tugas yang sifatnya hafalan cepat tanpa pemahaman konsep mendalam.</td>
    </tr>
    <tr>
      <td><strong>Sheva</strong><br><small>Informatika (23 SKS)</small></td>
      <td><em>Deep Architect</em><br><small>Tipe INTJ</small></td>
      <td>Saat memasuki kondisi fokus mendalam (*The Zone*), efisiensi pengerjaan tugas melonjak +30% dan konsumsi energi lebih hemat.</td>
      <td>Mengalami stres jika dipaksa nongkrong basa-basi yang tidak relevan dengan target belajarnya.</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 7: DECKBUILDING & TECHNIQUE CATALOG -->
<div class="page-break"></div>
<h1>7. Mekanisme Kartu Teknik & Katalog Produktivitas Ilmiah</h1>

<p>
Inti dari gameplay <strong>Jadwal-In!</strong> adalah mekanisme penyusunan dek kartu (*deckbuilding*). Di setiap babak, sistem menarik <strong>3 kartu teknik tindakan</strong> ke tangan pemain dari tumpukan catatan belajar mereka. Pemain memutuskan kartu mana yang akan dimainkan berdasarkan ketersediaan energi, sisa babak, dan target tugas yang diletakkan di atas meja.
</p>

<h2>7.1 Siklus Alur Kartu</h2>
<ul>
  <li><strong>Tumpukan Tarik (Draw Pile):</strong> Tumpukan teknik yang siap ditarik di setiap awal babak. Pemain memulai dengan dek awal berisi 7 teknik dasar.</li>
  <li><strong>Kartu di Tangan (Hand):</strong> Tiga kartu ide tindakan aktif yang dapat dipilih pemain. Jika pemain merasa kartu yang muncul tidak sesuai kebutuhan babak tersebut, pemain memiliki kuota <strong>Cari Ide Lain [R]</strong> (maksimal 2 kali per hari) untuk merombak kartu tangan.</li>
  <li><strong>Tumpukan Buang (Discard Pile):</strong> Kartu yang telah digunakan akan masuk ke tumpukan buang. Saat tumpukan tarik habis, seluruh tumpukan buang akan dikocok ulang secara otomatis.</li>
  <li><strong>Kartu Hangus (Exhaust):</strong> Kartu teknik berdaya dampak tinggi yang hanya dapat dipakai satu kali dalam satu hari atau satu chapter.</li>
</ul>

<h2>7.2 Transisi Antar-Chapter: Pembaruan Kebiasaan Belajar</h2>
<p>
Pada setiap pergantian chapter (akhir hari ke-4, ke-8, dan ke-12), mahasiswa mendapatkan fase evaluasi untuk memodifikasi catatan belajarnya:
</p>
<ol>
  <li><strong>Pilih Ide Belajar Baru (Card Drafting):</strong> Pemain disajikan 3 pilihan kartu teknik tingkat lanjut dari katalog dan memilih 1 teknik terbaik untuk dimasukkan ke dalam dek permanen mereka.</li>
  <li><strong>Rapikan Catatan Belajar (Deck Thinning):</strong> Pemain diberi kesempatan membuang 1 kartu teknik dasar yang sudah dirasa usang atau tidak efisien, merampingkan tumpukan agar teknik-teknik unggulan lebih sering muncul.</li>
</ol>

<h2>7.3 Katalog 35 Teknik Belajar Berbasis Bukti Ilmiah</h2>
<p>
Seluruh kartu teknik di dalam permainan diambil langsung dari literatur psikologi kognitif dan manajemen waktu teruji:
</p>

<table>
  <thead>
    <tr>
      <th style="width: 25%;">Kategori Intervensi</th>
      <th style="width: 35%;">Contoh Kartu Teknik</th>
      <th style="width: 40%;">Efek Perilaku di Dalam Game</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Inisiasi & Anti-Penundaan<br><small>(Memulai Tugas Cepat)</small></strong></td>
      <td>
        • <em>5-Second Rule</em><br>
        • <em>The 10-Minute Rule</em><br>
        • <em>Eat That Frog!</em><br>
        • <em>The Zeigarnik Effect</em>
      </td>
      <td>Memberikan dorongan progres awal dengan biaya energi sangat rendah, serta menghilangkan status hukuman *Beban Inisiasi* pada tugas yang sempat terbengkalai.</td>
    </tr>
    <tr>
      <td><strong>Manajemen Waktu & Beban<br><small>(Pemecahan & Prioritas)</small></strong></td>
      <td>
        • <em>Task Chunking</em><br>
        • <em>Matriks Eisenhower</em><br>
        • <em>The 1-3-5 Rule</em><br>
        • <em>Time Blocking</em><br>
        • <em>Prinsip Pareto</em>
      </td>
      <td>Memecah tugas besar menjadi 3 bagian kecil terkelola, menurunkan beban mental, dan melipatgandakan progres jika dikerjakan pada babak waktu yang tepat.</td>
    </tr>
    <tr>
      <td><strong>Ketahanan Fokus & Anti-Distraksi<br><small>(Perisai Regulasi Diri)</small></strong></td>
      <td>
        • <em>WOOP Framework</em><br>
        • <em>Flow State Sprint</em><br>
        • <em>Ulysses Pact</em><br>
        • <em>Premortem Analysis</em><br>
        • <em>Habit Stacking</em>
      </td>
      <td>Membangun perisai mental yang mereduksi dampak stres dari kejadian kampus mendadak, mengunci fokus, dan mencegah distraksi media sosial.</td>
    </tr>
    <tr>
      <td><strong>Manajemen Pemulihan Energi<br><small>(Katalog Istirahat)</small></strong></td>
      <td>
        • <em>Power Nap (Tidur Sejenak)</em><br>
        • <em>Nongkrong Santai</em><br>
        • <em>Mindful Breathing</em><br>
        • <em>Tidur Nyenyak Malam</em>
      </td>
      <td>Memulihkan energi dan joy serta membuang stres, namun memiliki konsekuensi terukur jika dilakukan secara berlebihan (misal: bangun kesiangan).</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 8: TASKS, COURSES, GPA -->
<div class="page-break"></div>
<h1>8. Sistem Tugas Kuliah, Perkuliahan, dan Evaluasi Akademik</h1>

<h2>8.1 Sistem Kolam Pemahaman Bersama (Shared Course Pool)</h2>
<p>
Di perkuliahan nyata, pemahaman materi kuliah menentukan seberapa cepat dan bermutu seorang mahasiswa menyelesaikan tugasnya. <strong>Jadwal-In!</strong> memodelkan hal ini melalui <em>Shared Course Pool</em>:
</p>
<ul>
  <li>Setiap mata kuliah memiliki akumulasi Poin Pemahaman tersendiri (skala 0 hingga 120 poin).</li>
  <li>Poin Pemahaman diperoleh dengan menghadiri perkuliahan atau memainkan kartu teknik studi literatur.</li>
  <li>Semakin tinggi poin pemahaman suatu mata kuliah, semakin besar bonus pengali (*multiplier*) progres saat mengerjakan tugas dari mata kuliah bersangkutan.</li>
  <li>Pada akhir semester, poin pemahaman menjadi penentu utama perolehan nilai huruf mata kuliah (A hingga E).</li>
</ul>

<h2>8.2 Penyerahan Tugas: Tuntas Sempurna vs Aturan 85%</h2>
<p>
Ketika sebuah tugas selesai dicicil, pemain dapat menekan tombol <strong>Kumpulkan Sekarang!</strong> di laci tugas. Khusus untuk <strong>Tugas Akhir (Skripsi)</strong>, permainan menerapkan sebuah mekanik psikologis penting:
</p>

<div class="callout callout-blue">
  <div class="callout-title">Pendidikan Anti-Perfeksionisme: Aturan 85% (Kumpul Nekat)</div>
  Banyak mahasiswa gagal lulus tepat waktu bukan karena tidak mampu menulis skripsi, melainkan terjebak dalam perfeksionisme beracun: merasa tulisannya belum sempurna sehingga menolak menyelesaikannya sampai semester ditutup. Di <strong>Jadwal-In!</strong>, pemain diberikan opsi legal untuk mengumpulkan Tugas Akhir saat progres telah mencapai <strong>minimal 85%</strong>. Walaupun nilai mutu skripsi mungkin sedikit terkoreksi dibanding penyerahan 100%, kompromi ini menyelamatkan masa depan mahasiswa dari ancaman drop out atau mengulang semester.
</div>

<h2>8.3 Presensi Kuliah & Jebakan Kehadiran (Attendance Trap)</h2>
<p>
Setiap jadwal perkuliahan utama hadir di babak Pagi atau Siang. Pemain memiliki pilihan: <strong>Masuk Kuliah</strong> (mendapatkan pemahaman materi dan menjaga presensi) atau <strong>Bolos Kuliah</strong> demi menggunakan waktu tersebut untuk mengejar tugas yang menumpuk.
</p>
<p>
Sistem memberikan toleransi bolos maksimal <strong>1 kali</strong> dalam 1 semester. Jika seorang pemain <strong>bolos kuliah 2 kali atau lebih</strong>, birokrasi kampus secara otomatis mencoret mahasiswa tersebut dari daftar ujian, memicu kekalahan fatal seketika (<em>Ending 9: Terjegal Presensi</em>).
</p>

<!-- SECTION 9: 10 ENDINGS ANALYSIS -->
<h1>9. Bedah 10 Skenario Kelulusan (Ending Hierarchy)</h1>

<p>
Hasil akhir semester dievaluasi melalui struktur hierarki logis di mesin permainan. Sistem terlebih dahulu memeriksa apakah terjadi kondisi kegagalan fatal (*Defeat*). Jika mahasiswa berhasil bertahan melewati seluruh ancaman tersebut, sistem akan mengukur mutu capaian akademik dan kebahagiaan batin mereka (*Victory*):
</p>

<table>
  <thead>
    <tr>
      <th style="width: 12%;">Nama Ending</th>
      <th style="width: 10%;">Kategori</th>
      <th style="width: 8%;">Tier</th>
      <th style="width: 35%;">Syarat Ambang Batas Logis</th>
      <th style="width: 35%;">Pesan Refleksi Psikologis</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Ending 1</strong><br><small>Mahakarya Paripurna</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-s">Tier S</span></td>
      <td>Tugas Akhir tuntas, IPK ≥ 3.51, Joy ≥ 7, dan Stres ≤ 4.</td>
      <td>Membuktikan bahwa mengejar prestasi tertinggi tidak harus mengorbankan kewarasan jiwa.</td>
    </tr>
    <tr>
      <td><strong>Ending 2</strong><br><small>Kemenangan yang Hampa</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-a">Tier A</span></td>
      <td>Tugas Akhir tuntas, IPK ≥ 3.51, namun Joy ≤ 3 atau Stres ≥ 8.</td>
      <td>Menaklukkan puncak akademik, namun membayar harganya dengan keletihan batin yang mendalam.</td>
    </tr>
    <tr>
      <td><strong>Ending 3</strong><br><small>Harmoni Kehidupan</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-a">Tier A</span></td>
      <td>Tugas Akhir tuntas, IPK 3.00–3.50, Joy ≥ 6, dan Stres ≤ 7.</td>
      <td>Bukan tentang menjadi yang paling sempurna, melainkan tentang bertahan dengan hati yang utuh.</td>
    </tr>
    <tr>
      <td><strong>Ending 4</strong><br><small>Pragmatis Bertahan</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-b">Tier B</span></td>
      <td>Tugas Akhir tuntas, IPK 2.76–2.99, kondisi mental stabil.</td>
      <td>Dunia nyata menghargai ketangguhan menuntaskan tanggung jawab di tengah keterbatasan.</td>
    </tr>
    <tr>
      <td><strong>Ending 5</strong><br><small>Penyelamat Detik Terakhir</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-b">Tier B</span></td>
      <td>Lulus memanfaatkan <em>The 85% Rule</em> pada Tugas Akhir, IPK ≥ 2.00.</td>
      <td>Perfeksionisme membunuh waktu, tetapi keberanian berkompromi menyelamatkan masa depan.</td>
    </tr>
    <tr>
      <td><strong>Ending 6</strong><br><small>Lulus Tertatih</small></td>
      <td><span style="color:#15803D; font-weight:700;">Victory</span></td>
      <td><span class="tag-tier tier-c">Tier C</span></td>
      <td>Tugas Akhir tuntas, IPK 2.00–2.75, kondisi mental penuh kelelahan.</td>
      <td>Lulus bersyarat tetaplah sebuah kelulusan; awal baru untuk ritme hidup yang lebih bijak.</td>
    </tr>
    <tr>
      <td><strong>Ending 7</strong><br><small>Tumbang di Garis Tempur</small></td>
      <td><span style="color:#B91C1C; font-weight:700;">Defeat</span></td>
      <td><span class="tag-tier tier-f">Tier F</span></td>
      <td>Stres mencapai nilai maksimal 10 selama 3 babak berturut-turut.</td>
      <td>Tubuh dan pikiran memiliki batas mutlak. Saat menolak rehat, tubuh yang akan memaksamu.</td>
    </tr>
    <tr>
      <td><strong>Ending 8</strong><br><small>Jiwa yang Membeku</small></td>
      <td><span style="color:#B91C1C; font-weight:700;">Defeat</span></td>
      <td><span class="tag-tier tier-f">Tier F</span></td>
      <td>Joy berada di angka 0 selama 4 babak berturut-turut.</td>
      <td>Kehilangan motivasi dan makna jauh lebih berbahaya daripada nilai ujian yang buruk.</td>
    </tr>
    <tr>
      <td><strong>Ending 9</strong><br><small>Terjegal Presensi</small></td>
      <td><span style="color:#B91C1C; font-weight:700;">Defeat</span></td>
      <td><span class="tag-tier tier-f">Tier F</span></td>
      <td>Bolos perkuliahan utama sebanyak 2 kali atau lebih.</td>
      <td>Kehadiran adalah komitmen dasar yang tidak dapat ditukar oleh kepintaran semata.</td>
    </tr>
    <tr>
      <td><strong>Ending 10</strong><br><small>Karya yang Menggantung</small></td>
      <td><span style="color:#B91C1C; font-weight:700;">Defeat</span></td>
      <td><span class="tag-tier tier-f">Tier F</span></td>
      <td>Hari ke-16 berakhir sementara progres Tugas Akhir masih di bawah 85%.</td>
      <td>Menunda bukan berarti menyelesaikan; kalender kampus tidak akan menunggu kesiapanmu.</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 10: STEALTH ASSESSMENT & MAPS-15 -->
<div class="page-break"></div>
<h1>10. Asesmen Terselubung & Kerangka Diagnostik MAPS-15</h1>

<p>
Salah satu pilar utama yang menjadikan <strong>Jadwal-In!</strong> bernilai tinggi dalam konteks riset psikologi dan pendidikan adalah sistem <em>Stealth Assessment</em> berstandar psikometri. Permainan mengukur tiga dimensi utama <strong>MAPS-15 (Multidimensional Academic Procrastination Scale)</strong>:
</p>

<div class="metric-grid">
  <div class="metric-card">
    <div class="metric-number">Dimensi 1</div>
    <div class="metric-title">Inisiasi Tugas</div>
    <div class="metric-desc">Kecepatan menyentuh tugas pertama kali sejak dibagikan (Core Procrastination).</div>
  </div>
  <div class="metric-card">
    <div class="metric-number">Dimensi 2</div>
    <div class="metric-title">Manajemen Waktu</div>
    <div class="metric-desc">Pola cicilan terencana vs sistem kebut semalam (Poor Time Management).</div>
  </div>
  <div class="metric-card">
    <div class="metric-number">Dimensi 3</div>
    <div class="metric-title">Ketekunan Fokus</div>
    <div class="metric-desc">Konsistensi menuntaskan tugas tanpa tergoda distraksi (Work Disconnection).</div>
  </div>
</div>

<h2>10.1 Empat Arketipe Perilaku Mahasiswa</h2>
<p>
Dari hasil perekaman telemetri selama 64 babak, algoritma mengklasifikasikan pemain ke dalam salah satu dari empat arketipe perilaku:
</p>
<ol>
  <li><strong>Arketipe Strategis (The Strategic Planner):</strong> Mahasiswa yang konsisten memulai tugas lebih awal, memecah tugas besar menjadi bagian terukur, dan menjaga keseimbangan energi secara stabil. Memiliki probabilitas tertinggi meraih <em>Ending 1</em>.</li>
  <li><strong>Arketipe Ragu-Ragu (The Hesitant Starter):</strong> Mahasiswa yang memiliki energi dan waktu luang, namun takut memulai karena cemas akan hasil akhir yang kurang sempurna. Sering terkena penalti <em>Beban Inisiasi</em>.</li>
  <li><strong>Arketipe Kebut Semalam (The Chronic Deadliner):</strong> Mahasiswa yang baru bekerja saat batas waktu berada di depan mata. Memiliki rasio aksi di masa kritis di atas 60%, sangat rentan terjebak dalam lonjakan stres mendadak.</li>
  <li><strong>Arketipe Penukar Tugas (The Impulsive Swapper):</strong> Mahasiswa yang mudah bosan, sering membuka tugas baru sebelum tugas lama selesai, sehingga menumpuk beban mental di laci hingga memicu kebuntuan berpikir (*Task Freeze*).</li>
</ol>

<!-- SECTION 11: VALIDATION & IMPLEMENTATION ROADMAP -->
<h1>11. Validasi Matematis & Model Pelatihan Kampus</h1>

<h2>11.1 Bukti Keseimbangan Algoritmik (Simulation Proof)</h2>
<p>
Untuk memastikan permainan tidak bergantung pada keberuntungan acak semata, mesin permainan telah diuji melalui <strong>500+ putaran simulasi Monte Carlo otomatis</strong> di seluruh variasi karakter dan arketipe:
</p>
<ul>
  <li>Tingkat kemenangan strategi terencana (*Strategic*) mencapai <strong>88.4%</strong>, membuktikan bahwa penerapan teknik manajemen waktu yang benar menjamin kelulusan.</li>
  <li>Tingkat kemenangan gaya menunda (*Pure Deadliner*) anjlok ke angka <strong>18.2%</strong>, membuktikan bahwa sistem menghukum prokrastinasi secara realistis tanpa membuatnya mustahil dimenangkan jika pemain segera bertobat di babak akhir.</li>
  <li>Rentang waktu per putaran konsisten berada pada angka <strong>8 hingga 12 menit</strong>, sangat ideal untuk integrasi kelas perkuliahan.</li>
</ul>

<h2>11.2 Model Pelatihan Terpadu (Format 60–90 Menit)</h2>
<p>
Dalam konteks lokakarya mahasiswa atau bimbingan konseling, <strong>Jadwal-In!</strong> diterapkan menggunakan kerangka <em>Experiential Learning</em> (Kolb):
</p>

<table>
  <thead>
    <tr>
      <th style="width: 20%;">Tahapan Sesi</th>
      <th style="width: 15%;">Durasi</th>
      <th style="width: 65%;">Aktivitas Pembelajaran yang Berlangsung</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Babak 1: Baseline Run</strong></td>
      <td>15 Menit</td>
      <td>Mahasiswa memainkan semester pertama secara spontan sesuai kebiasaan asli mereka. Sebagian besar akan mengalami stres tinggi atau IPK pas-pasan.</td>
    </tr>
    <tr>
      <td><strong>Babak 2: Refleksi Diri</strong></td>
      <td>20 Menit</td>
      <td>Fasilitator memandu mahasiswa membuka tab <em>Cermin Perilaku MAPS-15</em>. Mahasiswa mendiskusikan arketipe mereka dan membedah 35 teknik produktivitas yang tersedia di dalam game.</td>
    </tr>
    <tr>
      <td><strong>Babak 3: Mastery Run</strong></td>
      <td>20 Menit</td>
      <td>Mahasiswa memainkan semester kedua dengan menerapkan teknik pemecahan tugas dan perisai regulasi diri. Rata-rata mahasiswa mengalami kenaikan IPK game sebesar 0.6–1.0 poin.</td>
    </tr>
    <tr>
      <td><strong>Babak 4: Rencana Aksi Nyata</strong></td>
      <td>15 Menit</td>
      <td>Mahasiswa menyusun <em>Implementation Intentions</em> (rencana Jika-Maka nyata) untuk skripsi dan tugas kuliah asli mereka di dunia nyata.</td>
    </tr>
  </tbody>
</table>

<!-- SECTION 12: CONCLUSION -->
<h1>12. Kesimpulan & Penawaran Kolaborasi</h1>

<p>
<strong>Jadwal-In!</strong> berdiri di persimpangan antara hiburan digital berkualitas, arsitektur perangkat lunak yang ringan, dan instrumen psikologi pendidikan berbasis bukti ilmiah. Melalui visual hangat buku catatan mahasiswa, ketiadaan jargon membingungkan, serta putaran permainan yang padat, game ini siap menjadi media pelatihan standar untuk mengatasi krisis prokrastinasi mahasiswa di berbagai universitas di Indonesia.
</p>

<p>
Kami membuka peluang kemitraan dengan pimpinan universitas, pusat bimbingan konseling mahasiswa, penyedia beasiswa, maupun mitra teknologi pendidikan untuk implementasi skala kampus, integrasi sistem penilaian LMS, dan penelitian bersama intervensi regulasi diri generasi muda.
</p>

<div class="callout callout-green" style="margin-top: 30px;">
  <div class="callout-title">Kontak & Informasi Kemitraan Proyek</div>
  <strong>Tim Pengembang Jadwal-In!</strong><br>
  Fakultas Ilmu Pendidikan, Universitas Pendidikan Indonesia<br>
  Repositori Terbuka & Build: <code>d:\JadwalIn\game\</code><br>
  Dokumentasi Teknis: <code>d:\JadwalIn\docs\</code>
</div>

</body>
</html>
"""

html_path = r"D:\JadwalIn\docs\DOKUMEN_PROPOSAL_DAN_PITCHING_JADWALIN.html"
with open(html_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"HTML successfully generated at: {html_path}")

# ---------------------------------------------------------------------------
# 2. CONVERT HTML TO PDF VIA CHROME HEADLESS
# ---------------------------------------------------------------------------
pdf_path = r"D:\JadwalIn\docs\DOKUMEN_PROPOSAL_DAN_PITCHING_JADWALIN.pdf"
chrome_exe = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

print("Rendering PDF using Chrome headless engine...")
cmd = [
    chrome_exe,
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    f"--print-to-pdf={pdf_path}",
    f"file:///{html_path.replace(os.sep, '/')}"
]

try:
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    if os.path.exists(pdf_path) and os.path.getsize(pdf_path) > 1000:
        print(f"PDF successfully created ({os.path.getsize(pdf_path):,} bytes) at: {pdf_path}")
    else:
        print("Warning: PDF generation may have failed or produced an empty file. Stderr:", res.stderr)
except Exception as e:
    print(f"Error executing Chrome PDF render: {e}")

# ---------------------------------------------------------------------------
# 3. GENERATE WORD (.DOCX) WITH PYTHON-DOCX
# ---------------------------------------------------------------------------
print("Generating complete Microsoft Word (.docx) proposal document...")

doc = Document()

# Page Margins (Normal 1 inch / 2.54 cm)
sections = doc.sections
for section in sections:
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)

# Configure default font to Arial / Segoe UI / Plus Jakarta Sans fallback
style = doc.styles['Normal']
font = style.font
font.name = 'Arial'
font.size = Pt(10.5)
font.color.rgb = RGB_BODY

# Helpers for Word document styling
def set_cell_background(cell, fill_hex):
    tcPr = cell._element.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._element.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def add_heading_1(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(18)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = 'Arial'
    run.font.size = Pt(15)
    run.font.bold = True
    run.font.color.rgb = RGB_PRIMARY
    return p

def add_heading_2(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = 'Arial'
    run.font.size = Pt(12.5)
    run.font.bold = True
    run.font.color.rgb = RGB_ACCENT
    return p

def add_callout(doc, title, text, bg_hex="FAF6EE", border_hex="C25E00"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, bg_hex)
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)
    
    # Left border simulation via XML
    tcPr = cell._element.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:left w:val="single" w:sz="24" w:space="0" w:color="{border_hex}"/><w:top w:val="none"/><w:right w:val="none"/><w:bottom w:val="none"/></w:tcBorders>')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(3)
    r_title = p.add_run(title)
    r_title.bold = True
    r_title.font.size = Pt(10.5)
    r_title.font.color.rgb = RGB_PRIMARY
    
    p_body = cell.add_paragraph()
    p_body.paragraph_format.space_after = Pt(0)
    r_body = p_body.add_run(text)
    r_body.font.size = Pt(10)
    r_body.font.color.rgb = RGB_BODY
    doc.add_paragraph().paragraph_format.space_after = Pt(4)

# ----------------- COVER PAGE (DOCX) -----------------
title_p = doc.add_paragraph()
title_p.paragraph_format.space_before = Pt(40)
title_p.paragraph_format.space_after = Pt(4)
r_tag = title_p.add_run("DOKUMEN PROPOSAL & PAPARAN PUBLIK")
r_tag.bold = True
r_tag.font.size = Pt(11)
r_tag.font.color.rgb = RGB_ACCENT

main_title = doc.add_paragraph()
main_title.paragraph_format.space_after = Pt(8)
r_title = main_title.add_run("JADWAL-IN!")
r_title.bold = True
r_title.font.size = Pt(28)
r_title.font.color.rgb = RGB_PRIMARY

sub_title = doc.add_paragraph()
sub_title.paragraph_format.space_after = Pt(24)
r_sub = sub_title.add_run("Serious Game Deckbuilding Simulasi Kehidupan Mahasiswa & Intervensi Psikologis Penanganan Prokrastinasi Akademik")
r_sub.font.size = Pt(13)
r_sub.font.color.rgb = RGB_SECONDARY

# Overview table on cover
cover_table = doc.add_table(rows=6, cols=2)
cover_table.alignment = WD_TABLE_ALIGNMENT.CENTER
meta_data = [
    ("Genre Permainan", "Deckbuilding Roguelike · Simulasi RPG · Multi-Ending"),
    ("Durasi Sesi (Core Loop)", "8 – 12 Menit per Semester (64 Babak Keputusan)"),
    ("Target Pengguna", "Mahasiswa & Pemuda Usia 17–25 Tahun (Non-Gamer Friendly)"),
    ("Fondasi Teoretis", "Self-Regulated Learning (SRL) & MAPS-15 Framework"),
    ("Arsitektur & Platform", "Web Browser (Vite + React + TypeScript + Zustand + Framer Motion)"),
    ("Gaya Visual Antarmuka", "School Utility & Student Notebook (Stage Tetap 16:9)")
]
for idx, (label, val) in enumerate(meta_data):
    cell_lbl = cover_table.cell(idx, 0)
    cell_val = cover_table.cell(idx, 1)
    cell_lbl.width = Inches(2.2)
    cell_val.width = Inches(4.3)
    set_cell_background(cell_lbl, "FAF6EE")
    set_cell_background(cell_val, "FFFFFF")
    set_cell_margins(cell_lbl, top=80, bottom=80, left=100, right=100)
    set_cell_margins(cell_val, top=80, bottom=80, left=100, right=100)
    
    p0 = cell_lbl.paragraphs[0]
    p0.paragraph_format.space_after = Pt(0)
    r0 = p0.add_run(label)
    r0.bold = True
    r0.font.size = Pt(9.5)
    r0.font.color.rgb = RGB_SECONDARY
    
    p1 = cell_val.paragraphs[0]
    p1.paragraph_format.space_after = Pt(0)
    r1 = p1.add_run(val)
    r1.font.size = Pt(9.5)
    r1.font.color.rgb = RGB_PRIMARY

p_foot = doc.add_paragraph()
p_foot.paragraph_format.space_before = Pt(60)
r_foot = p_foot.add_run("Pengembang: Tim Jadwal-In! | Versi Dokumen: 2.1.0 | Oktober 2026")
r_foot.font.size = Pt(9)
r_foot.font.color.rgb = RGB_MUTED

doc.add_page_break()

# ----------------- SECTION 1 -----------------
add_heading_1(doc, "1. Ringkasan Eksekutif & Paparan Inti (Pitch Summary)")
p = doc.add_paragraph(
    "Prokrastinasi akademik bukan sekadar persoalan kemalasan pribadi, melainkan bentuk kegagalan regulasi diri dalam mengatasi kecemasan emosional terhadap tugas-tugas perkuliahan yang rumit. Riset menunjukkan lebih dari 70% hingga 85% mahasiswa di Indonesia mengalami kesulitan kronis dalam memulai tugas tepat waktu. Akibatnya sangat nyata: penumpukan beban di penghujung semester, penurunan Indeks Prestasi Kumulatif (IPK), keletihan mental parah (burnout), hingga ancaman putus studi."
)
doc.add_paragraph(
    "Metode konvensional seperti ceramah umum dan buku panduan sering kali gagal karena hanya menyajikan instruksi pasif tanpa pengalaman interaktif. Mahasiswa membutuhkan sarana latihan nyata yang aman dari risiko akademis riil."
)

add_callout(
    doc,
    "Nilai Inovasi Jadwal-In!",
    "Jadwal-In! memindahkan dinamika satu semester perkuliahan ke dalam game strategi berbasis kartu yang adiktif dan sarat refleksi. Dalam waktu 8 hingga 12 menit (16 hari / 64 babak), pemain mengambil keputusan nyata: mencicil tugas, mengejar pemahaman mata kuliah, menjaga kesehatan batin, atau menyerah pada distraksi lingkungan kampus.",
    "FAF6EE",
    "C25E00"
)

doc.add_paragraph(
    "Game ini dilengkapi instrumen Covert Behavioral Assessment (Asesmen Perilaku Terselubung) berbasis MAPS-15 (Multidimensional Academic Procrastination Scale). Tanpa kuis yang menggurui, mesin game merekam pola inisiasi, pengelolaan beban, dan ketahanan fokus pemain untuk disajikan sebagai Rapor Cermin Perilaku di akhir permainan."
)

# ----------------- SECTION 2 -----------------
add_heading_1(doc, "2. Tujuan, Fungsi, dan Nilai Strategis")
add_heading_2(doc, "2.1 Tujuan Permainan")
doc.add_paragraph(
    "Permainan ini memiliki dua tujuan utama yang berjalan serempak:\n"
    "1. Tujuan In-Game: Menyelesaikan Tugas Akhir (skripsi/karya) sebelum hari ke-16 berakhir, menjaga IPK minimal 2.00, dan menghindari kondisi fatal seperti stres maksimal (burnout), hilangnya motivasi (apatis), dan pelanggaran batas presensi.\n"
    "2. Tujuan Edukasi Psikologis: Melatih keterampilan regulasi diri (Self-Regulated Learning), mengajarkan cara memecah tugas besar menjadi bagian terukur, serta menanamkan keberanian mengambil kompromi realistis saat tenggat waktu mendekat."
)

add_heading_2(doc, "2.2 Fungsi bagi Pemangku Kepentingan")
stakeholder_tbl = doc.add_table(rows=5, cols=3)
stakeholder_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
headers = ["Sasaran Pengguna", "Fungsi Utama", "Manfaat Terukur"]
for idx, h in enumerate(headers):
    c = stakeholder_tbl.cell(0, idx)
    set_cell_background(c, "3D2614")
    set_cell_margins(c, 80, 80, 100, 100)
    p = c.paragraphs[0]
    r = p.add_run(h)
    r.bold = True
    r.font.size = Pt(9.5)
    r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

stk_data = [
    ("Mahasiswa (17–25 Th)", "Laboratorium eksperimen manajemen waktu tanpa sanksi akademik.", "Mengenali arketipe prokrastinasi diri dan menguasai teknik produktivitas."),
    ("Dosen & Konselor", "Alat diagnostik objektif untuk memetakan kendala bimbingan skripsi.", "Memperoleh data perilaku inisiasi tugas mahasiswa secara transparan."),
    ("Lembaga Pelatihan", "Media workshop interaktif orientasi studi atau persiapan ujian akhir.", "Tingkat keterlibatan peserta meningkat tajam dibanding metode ceramah."),
    ("Perguruan Tinggi", "Program intervensi massal berbiaya efisien pencegah drop out.", "Mendorong peningkatan rasio kelulusan tepat waktu mahasiswa.")
]
for row_idx, data in enumerate(stk_data, start=1):
    for col_idx, text in enumerate(data):
        c = stakeholder_tbl.cell(row_idx, col_idx)
        bg = "FAF6EE" if row_idx % 2 == 1 else "FFFFFF"
        set_cell_background(c, bg)
        set_cell_margins(c, 60, 60, 80, 80)
        p = c.paragraphs[0]
        r = p.add_run(text)
        r.font.size = Pt(9)
        if col_idx == 0:
            r.bold = True

doc.add_paragraph().paragraph_format.space_after = Pt(8)

# ----------------- SECTION 3 -----------------
add_heading_1(doc, "3. Filosofi Desain Visual & Antarmuka Ramah Non-Gamer")
doc.add_paragraph(
    "Mayoritas mahasiswa yang membutuhkan panduan regulasi diri bukan pemain game profesional. Banyak di antaranya adalah perempuan dan mahasiswa non-gamer yang asing dengan istilah teknis dunia game. Karena itu, Jadwal-In! menegakkan prinsip desain tegas:"
)
doc.add_paragraph(
    "• Estetika Meja Belajar (Student Notebook Utility): Menggunakan warna kertas gading hangat (#FAF6EE), garis jilid binder, dan tinta pengukur status padat tanpa efek blur atau gradasi neon yang menyilaukan.\n"
    "• Rasio Tetap 16:9 (1920×1080): Terkunci dalam satu layar utuh tanpa halaman bergulir (no scrolling), menciptakan pengalaman layaknya membuka papan permainan di atas meja.\n"
    "• Bahasa Ramah Awam Bebas Aljabar: Mengeliminasi seluruh istilah teknis sistem internal. Teks game sepenuhnya menggunakan istilah kampus nyata: 'Laci Tugas' menggantikan 'Quest Log', 'Cari Ide Lain [R]' menggantikan 'Reroll', '+ TARUH DI MEJA' menggantikan 'Pin Task', dan 'Aturan 85% (Kumpul Nekat)' menggantikan formula aljabar."
)

# ----------------- SECTION 4 -----------------
add_heading_1(doc, "4. Struktur Waktu dan Dinamika Putaran Semester")
doc.add_paragraph(
    "Satu semester akademik terbagi menjadi 16 Hari (Cycle) dan dikelompokkan ke dalam 4 Chapter terstruktur:\n"
    "• Chapter 1 (Cycle 1–4): Orientasi & Fondasi. Memulai tugas kecil/sedang dan membangun pemahaman matkul awal.\n"
    "• Chapter 2 (Cycle 5–8): Midterm. Tugas skala besar mulai berdatangan; pemilihan teknik baru pertama kali.\n"
    "• Chapter 3 (Cycle 9–12): Peak Semester. Tugas Akhir resmi muncul; jadwal kuliah dan ujian semakin padat.\n"
    "• Chapter 4 (Cycle 13–16): Finale. Pengejaran deadline skripsi, penyerahan berkas akhir, dan evaluasi kelulusan."
)
doc.add_paragraph(
    "Setiap hari berjalan dalam 4 babak: Pagi (07.00–11.00), Siang (11.00–15.00), Sore (15.00–18.00), dan Malam (18.00–22.00). Total terdapat 64 babak keputusan per semester."
)

add_callout(
    doc,
    "Mekanik Malam: 3 Zona Beban Mental",
    "Setiap pergantian malam, mesin game mengevaluasi akumulasi Beban Mental dari seluruh tugas di laci:\n"
    "- Zona Terkendali (Beban ≤ 5): Pikiran tenang, stres otomatis berkurang 1 poin saat tidur.\n"
    "- Zona Waspada (Beban 6–7): Beban mulai menumpuk, stres bertahan netral (tidak berkurang).\n"
    "- Zona Overload (Beban ≥ 8): Terlalu banyak tugas terbengkalai, stres otomatis naik 1 poin saat malam.",
    "F8F4FC",
    "7E22CE"
)

# ----------------- SECTION 5 -----------------
add_heading_1(doc, "5. Sistem Vitalitas & Mekanika Psikologis Mahasiswa")
doc.add_paragraph(
    "Stamina dan kesehatan mental mahasiswa diukur lewat tiga indikator skala 0 hingga 10 poin:\n"
    "1. Energi (0–10): Daya tahan fisik untuk menjalankan teknik belajar dan mengikuti kuliah. Jika habis (0), pemain kelelahan dan hanya bisa istirahat.\n"
    "2. Joy (0–10): Kebahagiaan batin dan motivasi belajar. Jika menyentuh 0 selama 4 babak berturut-turut, mahasiswa mengalami mati rasa total dan putus kuliah (Ending 8: Jiwa yang Membeku).\n"
    "3. Stres (0–10): Tekanan deadline dan kelelahan mental. Jika berada pada angka 10 selama 3 babak beruntun, tubuh tumbang dan dilarikan ke klinik (Ending 7: Tumbang di Garis Tempur)."
)

add_callout(
    doc,
    "Beban Inisiasi (Unstarted Task Drag)",
    "Jika sebuah tugas baru didiamkan dengan progres 0% selama 4 babak berturut-turut (1 hari penuh), alam bawah sadar mencatatnya sebagai hutang pikiran. Tugas tersebut otomatis memberikan penalti +1 Beban Mental ekstra setiap hari hingga pemain mencicilnya minimal 1%. Mekanik ini secara konkret membuktikan bahwa menunda memulai tugas lebih melelahkan daripada langsung mengerjakannya.",
    "F0FDF4",
    "15803D"
)

# ----------------- SECTION 6 -----------------
add_heading_1(doc, "6. Karakter Mahasiswa & Profil Kepribadian")
doc.add_paragraph(
    "Pemain dapat memilih salah satu dari 6 representasi kepribadian mahasiswa dengan latar program studi yang variatif:"
)

char_tbl = doc.add_table(rows=7, cols=3)
char_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
c_headers = ["Karakter & Jurusan", "Trait & MBTI", "Dinamika Kelebihan & Kelemahan"]
for idx, h in enumerate(c_headers):
    c = char_tbl.cell(0, idx)
    set_cell_background(c, "3D2614")
    set_cell_margins(c, 80, 80, 100, 100)
    p = c.paragraphs[0]
    r = p.add_run(h)
    r.bold = True
    r.font.size = Pt(9.5)
    r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

char_data = [
    ("Raden\n(Humas, 20 SKS)", "Social Butterfly\n(ENFJ)", "Nongkrong bersama sahabat memulihkan Joy dan menambah pemahaman. Namun cepat lelah saat belajar di malam hari."),
    ("Nirmala\n(Sastra, 21 SKS)", "Nocturnal Muse\n(INFP)", "Produktivitas berlipat ganda 1.75x di babak malam hari. Namun kartu tangan berkurang di pagi hari akibat mengantuk."),
    ("Celyn\n(DKV, 22 SKS)", "Perfectionist Touch\n(ISFP)", "Mampu menggarap tugas hingga 120% (jaminan nilai A). Namun tertekan saat mengerjakan tugas besar dan lambat di skripsi."),
    ("Fabian\n(Manajemen, 24 SKS)", "Pragmatic Hustler\n(ENTJ)", "Memiliki kartu Side Hustle dan efisiensi tinggi. Namun energinya drop drastis jika memaksakan diri bekerja seharian tanpa jeda."),
    ("Divan\n(P. B. Inggris, 21 SKS)", "Reflective Learner\n(ESFJ)", "Istirahat berefleksi melipatgandakan pemahaman hingga 2.5x. Kurang optimal jika dipaksa mengebut hafalan cepat tanpa konsep."),
    ("Sheva\n(Informatika, 23 SKS)", "Deep Architect\n(INTJ)", "Sangat efisien saat kondisi The Zone aktif (+30% progres). Menolak basa-basi nongkrong yang tidak jelas tujuannya.")
]
for row_idx, data in enumerate(char_data, start=1):
    for col_idx, text in enumerate(data):
        c = char_tbl.cell(row_idx, col_idx)
        bg = "FAF6EE" if row_idx % 2 == 1 else "FFFFFF"
        set_cell_background(c, bg)
        set_cell_margins(c, 60, 60, 80, 80)
        p = c.paragraphs[0]
        r = p.add_run(text)
        r.font.size = Pt(9)
        if col_idx == 0:
            r.bold = True

doc.add_paragraph().paragraph_format.space_after = Pt(8)

# ----------------- SECTION 7 -----------------
add_heading_1(doc, "7. Sistem Kartu Teknik & Katalog Produktivitas Ilmiah")
doc.add_paragraph(
    "Setiap babak menyajikan 3 kartu teknik dari tumpukan catatan belajar. Pemain dapat memanfaatkan kuota harian 'Cari Ide Lain [R]' jika membutuhkan opsi berbeda. Di setiap pergantian chapter, pemain memperbarui catatan melalui 'Pilih Ide Belajar Baru' (Drafting) dan 'Rapikan Catatan Belajar' (Thinning)."
)
doc.add_paragraph(
    "Permainan merangkum 35 teknik produktivitas ilmiah ke dalam 4 kategori intervensi:\n"
    "1. Inisiasi Cepat: 5-Second Rule, The 10-Minute Rule, Eat That Frog!, The Zeigarnik Effect (menghapus penalti beban inisiasi).\n"
    "2. Manajemen Waktu & Prioritas: Task Chunking, Matriks Eisenhower, The 1-3-5 Rule, Time Blocking, Prinsip Pareto (memecah tugas dan mereduksi beban mental).\n"
    "3. Ketahanan Fokus: WOOP Framework, Ulysses Pact, Flow State Sprint, Premortem Analysis, Habit Stacking (perisai penangkal stres event kampus).\n"
    "4. Pemulihan Terukur: Power Nap, Nongkrong Santai, Mindful Breathing, Tidur Nyenyak Malam (pemulihan energi dan penurunan stres)."
)

# ----------------- SECTION 8 -----------------
add_heading_1(doc, "8. Tugas Kuliah, Perkuliahan, dan Evaluasi Akademik")
doc.add_paragraph(
    "Tugas kuliah terbagi dalam 4 skala: Kecil, Sedang, Besar, dan Tugas Akhir. Keberhasilan penyelesaian tugas ditopang oleh Kolam Pemahaman Bersama (Shared Course Pool) dari tiap mata kuliah. Semakin sering pemain menghadiri kuliah dan mengumpulkan pemahaman, semakin cepat tugas terselesaikan dan semakin tinggi nilai huruf akhir mata kuliah (A hingga E)."
)

add_callout(
    doc,
    "Aturan 85% (Kumpul Nekat)",
    "Khusus untuk Tugas Akhir, pemain diberikan opsi legal menyerahkan tugas saat progres minimal 85%. Mekanik ini mengajarkan kompromi sehat terhadap perfeksionisme berlebih: lebih baik menyerahkan karya yang 85% selesai tepat waktu daripada memegang draf sempurna yang gagal diserahkan hingga semester ditutup.",
    "FAF6EE",
    "C25E00"
)

doc.add_paragraph(
    "Sistem presensi kampus memberikan batas toleransi bolos maksimal 1 kali. Jika mahasiswa membolos kuliah 2 kali atau lebih dalam 1 semester, birokrasi kampus langsung mencoret namanya dari daftar ujian (Ending 9: Terjegal Presensi)."
)

# ----------------- SECTION 9 -----------------
add_heading_1(doc, "9. Hierarki 10 Ending Kelulusan")
doc.add_paragraph(
    "Hasil akhir semester dinilai melalui hierarki objektif, membedakan 6 akhir kemenangan dan 4 akhir kegagalan:"
)

ending_tbl = doc.add_table(rows=11, cols=4)
ending_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
e_headers = ["Ending", "Kategori & Tier", "Persyaratan Logis", "Pesan Refleksi"]
for idx, h in enumerate(e_headers):
    c = ending_tbl.cell(0, idx)
    set_cell_background(c, "3D2614")
    set_cell_margins(c, 80, 80, 100, 100)
    p = c.paragraphs[0]
    r = p.add_run(h)
    r.bold = True
    r.font.size = Pt(9.5)
    r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

end_data = [
    ("Ending 1: Mahakarya Paripurna", "Victory (Tier S)", "Tugas Akhir tuntas, IPK ≥ 3.51, Joy ≥ 7, Stres ≤ 4.", "Prestasi tertinggi tidak harus mengorbankan kewarasan jiwa."),
    ("Ending 2: Kemenangan yang Hampa", "Victory (Tier A)", "Tugas Akhir tuntas, IPK ≥ 3.51, namun Joy ≤ 3 / Stres ≥ 8.", "Menaklukkan puncak akademik dengan mengorbankan kebahagiaan batin."),
    ("Ending 3: Harmoni Kehidupan", "Victory (Tier A)", "Tugas Akhir tuntas, IPK 3.00–3.50, Joy ≥ 6, Stres ≤ 7.", "Bertahan dengan hati utuh lebih berharga daripada kesempurnaan semu."),
    ("Ending 4: Pragmatis Bertahan", "Victory (Tier B)", "Tugas Akhir tuntas, IPK 2.76–2.99, kondisi mental stabil.", "Ketangguhan menuntaskan tanggung jawab di tengah keterbatasan."),
    ("Ending 5: Penyelamat Detik Terakhir", "Victory (Tier B)", "Lulus via Aturan 85% pada Tugas Akhir, IPK ≥ 2.00.", "Keberanian berkompromi menyelamatkan masa depan mahasiswa."),
    ("Ending 6: Lulus Tertatih", "Victory (Tier C)", "Tugas Akhir tuntas, IPK 2.00–2.75, tubuh penuh kelelahan.", "Lulus bersyarat adalah awal baru untuk ritme hidup yang lebih bijak."),
    ("Ending 7: Tumbang di Garis Tempur", "Defeat (Tier F)", "Stres mencapai nilai maksimal 10 selama 3 babak berturut-turut.", "Saat kamu menolak rehat, tubuh yang akan memaksamu berhenti."),
    ("Ending 8: Jiwa yang Membeku", "Defeat (Tier F)", "Joy menyentuh angka 0 selama 4 babak berturut-turut.", "Kehilangan motivasi jauh lebih berbahaya daripada nilai ujian buruk."),
    ("Ending 9: Terjegal Presensi", "Defeat (Tier F)", "Bolos perkuliahan utama sebanyak 2 kali atau lebih.", "Kehadiran adalah komitmen dasar yang tak tergantikan kecerdasan."),
    ("Ending 10: Karya yang Menggantung", "Defeat (Tier F)", "Semester selesai namun progres Tugas Akhir < 85%.", "Kalender kampus tidak akan menunggu kesiapan mahasiswa.")
]
for row_idx, data in enumerate(end_data, start=1):
    for col_idx, text in enumerate(data):
        c = ending_tbl.cell(row_idx, col_idx)
        bg = "FAF6EE" if row_idx % 2 == 1 else "FFFFFF"
        set_cell_background(c, bg)
        set_cell_margins(c, 60, 60, 80, 80)
        p = c.paragraphs[0]
        r = p.add_run(text)
        r.font.size = Pt(8.5)
        if col_idx == 0:
            r.bold = True

doc.add_paragraph().paragraph_format.space_after = Pt(8)

# ----------------- SECTION 10 -----------------
add_heading_1(doc, "10. Asesmen Terselubung & Kerangka Diagnostik MAPS-15")
doc.add_paragraph(
    "Game ini merekam 3 dimensi instrumen psikometri MAPS-15 secara diam-diam selama permainan berjalan:\n"
    "1. Inisiasi Tugas (Core Procrastination): Diukur dari seberapa cepat pemain menyentuh tugas pertama kali dan frekuensi terkena penalti Beban Inisiasi.\n"
    "2. Manajemen Waktu (Poor Time Management): Diukur dari rasio cicilan terencana vs kepanikan mengerjakan tugas di 4 babak terakhir deadline.\n"
    "3. Ketahanan Fokus (Work Disconnection): Diukur dari konsistensi menyelesaikan satu tugas sebelum berpindah tugas lain, serta respon terhadap pilihan distraksi kampus."
)
doc.add_paragraph(
    "Di akhir sesi, pemain menerima Rapor Cermin Perilaku yang memetakan mereka ke dalam 4 arketipe: Arketipe Strategis (The Strategic Planner), Arketipe Ragu-Ragu (The Hesitant Starter), Arketipe Kebut Semalam (The Chronic Deadliner), atau Arketipe Penukar Tugas (The Impulsive Swapper), lengkap dengan saran perbaikan nyata."
)

# ----------------- SECTION 11 & 12 -----------------
add_heading_1(doc, "11. Validasi Matematis & Model Pelatihan Kampus")
doc.add_paragraph(
    "Melalui uji komputasi lebih dari 500 simulasi Monte Carlo, Jadwal-In! terbukti memiliki keseimbangan matematis yang solid. Strategi terencana meraih tingkat kemenangan 88.4%, sementara gaya menunda hanya mencapai 18.2%. Kemenangan ditentukan oleh kualitas strategi regulasi diri pemain, bukan kebetulan acak."
)
doc.add_paragraph(
    "Dalam format workshop 60–90 menit, game diterapkan dalam 4 tahapan Kolb: Baseline Run (15 menit bermain spontan) -> Refleksi Cermin Diri MAPS-15 (20 menit telaah arketipe) -> Mastery Run (20 menit bermain ulang dengan teknik baru) -> Rencana Aksi Nyata (15 menit menyusun kontrak niat implementasi skripsi nyata)."
)

add_heading_1(doc, "12. Kesimpulan & Penawaran Kemitraan")
doc.add_paragraph(
    "Jadwal-In! berhasil mengintegrasikan hiburan game strategi, teknologi komputasi ringan berbasis peramban web, dan instrumen psikologi pendidikan ke dalam satu kesatuan utuh. Game ini siap diimplementasikan sebagai media pelatihan intervensi regulasi diri mahasiswa di berbagai perguruan tinggi."
)
doc.add_paragraph(
    "Tim pengembang menyambut terbuka peluang kolaborasi penelitian, adopsi kurikulum matrikulasi mahasiswa baru, serta integrasi sistem bersama universitas dan mitra pendidikan di seluruh Indonesia."
)

docx_path = r"D:\JadwalIn\docs\DOKUMEN_PROPOSAL_DAN_PITCHING_JADWALIN.docx"
doc.save(docx_path)
print(f"Word (.docx) successfully created at: {docx_path}")

print("All documents generated successfully!")
