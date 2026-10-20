// scripts/generate-html-slides.js
// Generates a standalone, beautiful 16:9 interactive HTML slide deck for Jadwal-In!

import fs from 'fs';
import path from 'path';

const slidesData = [
  {
    slideNum: 1,
    theme: 'dark',
    kicker: 'BUKU PETUNJUK UTAMA MAHASISWA — END TO END (A TO Z)',
    title: 'JADWAL-IN!',
    subtitle: 'Panduan Lengkap Permainan RPG Simulasi Mahasiswa & Roguelike Deckbuilding Akademik',
    content: `
      <div style="margin-top: 40px; text-align: center;">
        <div style="display: inline-block; width: 140px; height: 3px; background: #D9822B; margin-bottom: 24px;"></div>
        <p style="font-size: 16px; color: #D4C3A3; max-width: 650px; margin: 0 auto; line-height: 1.6;">
          Pedoman Komprehensif Seluruh Aspek Permainan: Dari Membuka Game, Memilih Karakter, Mengelola Kartu Teknik & Beban Mental, Menghadapi Kejadian Kampus, hingga Lulus Kuliah & Evaluasi MAPS-15.
        </p>
        <p style="font-size: 13px; color: #8F7256; margin-top: 40px;">
          Tim Pengembang Jadwal-In! · FIP UPI Psikologi 2026
        </p>
      </div>
    `,
    notes: 'Slide 1 (Cover): Pembuka presentasi. Jelaskan bahwa dokumen dan slide ini adalah panduan komprehensif dari membuka game hingga wisuda/evaluasi akhir.'
  },
  {
    slideNum: 2,
    theme: 'light',
    title: 'Konsep Dasar & Premis Permainan',
    subtitle: 'Simulasi Dinamika Kehidupan Mahasiswa dalam Menghadapi Deadline dan Kesehatan Mental',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Apa Itu Jadwal-In!?</h3>
          <ul class="card-list">
            <li><strong>Genre:</strong> Roguelike Deckbuilding + RPG Simulasi Akademik Mahasiswa.</li>
            <li><strong>Premis:</strong> Pemain menjalani 1 semester penuh (16 Hari / 64 Babak Keputusan).</li>
            <li><strong>Inti Permainan:</strong> Memainkan kartu teknik belajar, menghadiri kuliah, mengelola energi, meredam stres, dan menuntaskan skripsi (Tugas Akhir).</li>
            <li><strong>Gaya Visual:</strong> <em>School Utility & Student Notebook</em> (kertas lembaran, binder memo, tinta akademik hangat, tanpa efek neon/glassmorphism).</li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">Tujuan & Kondisi Kemenangan</h3>
          <ul class="card-list">
            <li><strong>Syarat Kemenangan (Victory):</strong>
              <ul>
                <li>Menyelesaikan Tugas Akhir (Skripsi) minimal 85% atau 100%.</li>
                <li>Mempertahankan IPK akhir minimal 2.00.</li>
              </ul>
            </li>
            <li><strong>Kondisi Kegagalan Fatal (Defeat):</strong>
              <ul>
                <li><strong>Burnout Total:</strong> Stres 10 selama 3 babak berturut-turut.</li>
                <li><strong>Apathy Drop-Out:</strong> Joy 0 selama 4-5 babak berturut-turut.</li>
                <li><strong>Terjegal Presensi:</strong> Bolos kuliah tatap muka &ge; 2 kali.</li>
                <li><strong>Skripsi Menggantung:</strong> Semester usai namun progres TA &lt; 85%.</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 2: Konsep dasar dan tujuan game. Tekankan pentingnya keseimbangan antara IPK tinggi dan kesehatan mental.'
  },
  {
    slideNum: 3,
    theme: 'light',
    title: 'Struktur Waktu: 16 Cycle & 4 Chapter',
    subtitle: 'Kalender Semester Terbagi Secara Berimbang ke Dalam 64 Babak Keputusan',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Pembagian 4 Chapter Akademik</h3>
          <ul class="card-list">
            <li><strong>Chapter 1: Orientasi (Cycle 1 s.d. 4)</strong><br>Pondasi pemahaman matkul & tugas skala kecil/sedang. Pahami ritme inisiasi tugas.</li>
            <li><strong>Chapter 2: Midterm / UTS (Cycle 5 s.d. 8)</strong><br>Tugas skala besar mulai masuk, ujian tengah semester, drafting kartu pertama.</li>
            <li><strong>Chapter 3: Peak / Masa Kritis (Cycle 9 s.d. 12)</strong><br>Tugas Akhir (skripsi) mulai muncul di meja. Tekanan beban mental memuncak.</li>
            <li><strong>Chapter 4: Finale / UAS & Deadline (Cycle 13 s.d. 16)</strong><br>Klimaks pengerjaan skripsi, kalkulasi submit darurat, dan evaluasi KHS.</li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">4 Babak Waktu Harian (Cycle)</h3>
          <ul class="card-list">
            <li><strong>1. Pagi (07.00 - 11.00):</strong><br>Stamina segar, ideal untuk kartu inisiasi cepat & menghadiri kuliah pagi.</li>
            <li><strong>2. Siang (11.00 - 15.00):</strong><br>Jam kuliah utama kampus, energi mulai terkuras, godaan lapar/ngantuk.</li>
            <li><strong>3. Sore (15.00 - 18.00):</strong><br>Waktu transisi, tugas kelompok, atau mengambil <em>Power Nap</em>.</li>
            <li><strong>4. Malam (18.00 - 22.00 / Larut):</strong><br>Pilihan strategis: mengebut tugas via <em>Night Surge</em> atau mengambil tidur lelap berkualitas.</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 3: Struktur waktu. Jelaskan bagaimana setiap hari memiliki 4 babak dan 1 semester diselesaikan dalam 16 hari.'
  },
  {
    slideNum: 4,
    theme: 'light',
    title: 'Transisi Pergantian Hari & Beban Mental',
    subtitle: 'Pengaruh Pengelolaan Tugas Aktif Terhadap Pemulihan Fisik dan Tekanan Stres Malam',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Mekanisme Transisi Malam ke Pagi</h3>
          <ul class="card-list">
            <li><strong>Pemulihan Energi Alami:</strong> +3 Energi masuk di pagi hari berikutnya.</li>
            <li><strong>Bonus Tidur Malam:</strong> Jika di babak Malam mengambil aksi tidur (<em>Tidur Nyenyak</em> atau <em>Power Nap</em>), Energi pulih <strong>PENUH ke 10/10</strong>!</li>
            <li><strong>Pengurangan Joy Pasif:</strong> Nilai Joy secara alami berkurang <strong>-1 poin</strong> akibat kejenuhan rutinitas harian.</li>
            <li><strong>Reset Kuota Reroll:</strong> Kuota kocok ulang kartu tangan kembali menjadi <strong>2x per hari</strong>.</li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">3 Zona Dinamika Stres Malam Hari</h3>
          <ul class="card-list">
            <li><strong>Zona 1: Terkendali (Beban Mental &le; 5)</strong><br>Tugas dikelola rapi &rarr; <strong>Stres Berkurang -1 poin</strong> saat tidur malam.</li>
            <li><strong>Zona 2: Waspada (Beban Mental 6 s.d. 7)</strong><br>Batas ambang toleransi &rarr; <strong>Stres Netral (Perubahan Stres = 0)</strong>.</li>
            <li><strong>Zona 3: Overload / Kelebihan Beban (Beban Mental &ge; 8)</strong><br>Terlalu banyak tugas menumpuk &rarr; <strong>Stres Pasif Bertambah +1 poin</strong>!</li>
            <li><em>Tips Emas: Segera selesaikan dan kumpulkan tugas kecil untuk menurunkan beban mental!</em></li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 4: Transisi harian. Jelaskan aturan 3 Zona Beban Mental yang menjadi inti strategi bertahan hidup mahasiswa.'
  },
  {
    slideNum: 5,
    theme: 'light',
    title: 'Sistem Vitals: Energi, Joy, & Stres',
    subtitle: 'Tiga Indikator Utama yang Mengatur Batasan Aksi dan Ambang Kritis Mahasiswa (Skala 0-10)',
    content: `
      <div class="grid-3">
        <div class="card" style="border-top: 4px solid #D9822B; background: #FFFDF9;">
          <h3 class="card-title" style="color: #92400E;">⚡ Energi (0 - 10)</h3>
          <ul class="card-list">
            <li>Stamina untuk beraksi.</li>
            <li>Kartu teknik belajar membutuhkan 2 hingga 5⚡.</li>
            <li>Jika energi kurang, kartu terkunci dan tidak bisa dimainkan.</li>
            <li>Dipulihkan lewat istirahat cepat atau tidur malam penuh.</li>
          </ul>
        </div>
        <div class="card" style="border-top: 4px solid #A62626; background: #FFFDF9;">
          <h3 class="card-title" style="color: #991B1B;">😊 Joy (0 - 10)</h3>
          <ul class="card-list">
            <li>Kebahagiaan & motivasi intrinsik.</li>
            <li><strong>Confidence Boost (Joy &ge; 8):</strong> Mengocok ulang hasil undian nilai terendah saat tugas dinilai!</li>
            <li><strong>Ambang Bahaya:</strong> Joy = 0 selama 4-5 babak memicu kekalahan <em>Apathy Drop-Out</em>.</li>
          </ul>
        </div>
        <div class="card" style="border-top: 4px solid #6B3074; background: #FFFDF9;">
          <h3 class="card-title" style="color: #581C87;">🔥 Stres (0 - 10)</h3>
          <ul class="card-list">
            <li>Tekanan mental & kecemasan.</li>
            <li><strong>High Stress (Stres &ge; 8):</strong> Efisiensi nugas turun jadi 0.75x (-25% progres).</li>
            <li><strong>Ambang Bahaya:</strong> Stres = 10 selama 3 babak berturut-turut memicu kekalahan <em>Total Burnout</em>.</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 5: Vitals utama. Tekankan bahwa mengabaikan Joy atau membiarkan Stres 10 akan langsung berakibat fatal.'
  },
  {
    slideNum: 6,
    theme: 'light',
    title: 'Karakter Mahasiswa (1): Raden, Nirmala, Celyn',
    subtitle: 'Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik',
    content: `
      <div class="grid-3">
        <div class="card">
          <h3 class="card-title">Raden (CHR-01)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>Humas (FIKOM) · ENFJ · 20 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 9⚡ · 6 Joy · 0 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Social Butterfly</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Aksi "Nongkrong" memberi bonus +2 Joy & +7 Pemahaman acak.</li>
            <li><strong>(-)</strong> Konsumsi energi +1⚡ lebih boros saat belajar di babak Malam.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Nirmala (CHR-02)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>Sastra (FIB) · INFP · 21 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 7⚡ · 5 Joy · 1 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Nocturnal Muse</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Babak Malam melipatgandakan progres & pemahaman 1.75x (Night Surge).</li>
            <li><strong>(-)</strong> Babak Pagi kartu sisa 2 dan pemulihan istirahat dipotong 50%.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Celyn (CHR-03)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>DKV (FSRD) · ISFP · 22 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 9⚡ · 5 Joy · 3 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Perfectionist Touch</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Progres tugas bisa tembus 120% (Jaminan Nilai A Mutlak).</li>
            <li><strong>(-)</strong> Stres +1 tiap main kartu progres besar; efisiensi Tugas Akhir -5%.</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 6: Karakter bagian 1. Jelaskan Raden (sosial), Nirmala (malam), dan Celyn (perfeksionis).'
  },
  {
    slideNum: 7,
    theme: 'light',
    title: 'Karakter Mahasiswa (2): Fabian, Divan, Sheva',
    subtitle: 'Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik',
    content: `
      <div class="grid-3">
        <div class="card">
          <h3 class="card-title">Fabian (CHR-04)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>Manajemen (FEB) · ENTJ · 24 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 10⚡ · 4 Joy · 1 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Pragmatic Hustler</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Starter deck 8 kartu (Side Hustle: kans joki tugas A- & bonus stat).</li>
            <li><strong>(-)</strong> Jika 1 hari penuh tidak istirahat sama sekali, pagi -2 Energi.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Divan (CHR-05)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>Pend. B. Inggris · ESFJ · 21 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 8⚡ · 7 Joy · 0 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Reflective Learner</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Pemahaman dari istirahat naik 2.5x dan semua istirahat +2⚡.</li>
            <li><strong>(-)</strong> Kartu progres murni tanpa pemahaman dipotong -15% efisiensi.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Sheva (CHR-06)</h3>
          <p style="font-size: 11px; color: #8F7256; margin-bottom: 8px;"><strong>Informatika · INTJ · 23 SKS</strong></p>
          <p style="font-size: 11px; color: #2C1E14; margin-bottom: 6px;">Stat Awal: 8⚡ · 5 Joy · 2 Stres</p>
          <p style="font-size: 11px; color: #D9822B; font-weight: bold;">Trait: Deep Architect</p>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>(+)</strong> Saat The Zone aktif: efisiensi +30% & diskon konsumsi -2⚡.</li>
            <li><strong>(-)</strong> Nongkrong mengurangi -1⚡; tugas kecil +10% progres pengerjaan.</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 7: Karakter bagian 2. Jelaskan Fabian (hustler), Divan (reflektif), dan Sheva (arsitek analitis).'
  },
  {
    slideNum: 8,
    theme: 'light',
    title: 'Layar Menu Utama (PG-01: Main Menu)',
    subtitle: 'Titik Masuk Utama Pemain ke Dalam Pengalaman Belajar Jadwal-In!',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Mulai Semester Baru:</strong> Memulai run dari pemilihan 6 karakter.</li>
            <li><strong>Lanjut Semester:</strong> Melanjutkan run aktif yang tersimpan otomatis di browser (*persist store*).</li>
            <li><strong>Cara Bermain:</strong> Membuka pilihan panduan teks cepat atau menjalankan Mode Tutorial Interaktif Driver.js.</li>
            <li><strong>Galeri Ending & Arsip:</strong> Memeriksa 10 koleksi kartu ending yang pernah diraih dan catatan semester lampau.</li>
            <li><strong>Pengaturan Audio:</strong> Mengatur volume suara dan memilih 4 varian preset musik ambience.</li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Layar Menu Utama (PG-01) di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar halaman depan game menampilkan meja belajar kayu, buku catatan, dan 5 tombol menu utama.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 8: Menu utama. Beri tahu audiens bahwa screenshot PG-01 dapat dipasang di kotak kanan.'
  },
  {
    slideNum: 9,
    theme: 'light',
    title: 'Layar Pemilihan Karakter (PG-02)',
    subtitle: 'Menentukan Gaya Bermain, Beban SKS, dan Strategi Menghadapi Semester',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Katalog 6 Mahasiswa:</strong> Klik salah satu kartu karakter untuk melihat lembar berkas akademiknya.</li>
            <li><strong>Lembar Bio Dossier:</strong> Menampilkan MBTI, jurusan, beban total SKS (20-24 SKS), dan stat awal.</li>
            <li><strong>Analisis Trait:</strong> Membaca kekuatan unik dan kelemahan karakter secara mendalam.</li>
            <li><strong>Jadwal Skripsi:</strong> Mengetahui timing munculnya Tugas Akhir (Midterm atau Peak).</li>
            <li><strong>Konfirmasi:</strong> Klik tombol emas "Pilih Karakter & Masuk Semester" untuk menginisialisasi hari pertama.</li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Layar Pemilihan Karakter (PG-02) di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar layar pemilihan 6 karakter, lembar bio dossier mahasiswa, dan rincian daftar mata kuliah.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 9: Layar pemilihan karakter. Jelaskan perbedaan beban SKS dan pengaruh trait terhadap gaya bermain.'
  },
  {
    slideNum: 10,
    theme: 'light',
    title: 'Panggung Utama Permainan (PG-03: Gameplay)',
    subtitle: 'Tata Letak Panggung Tetap 16:9 Meja Belajar Mahasiswa Tanpa Scroll Halaman',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>HUD Bilah Atas:</strong> Kalender (Cycle & Babak), Bar Vitals (⚡, Joy, Stres), dan Gauge Beban Mental (maks 6).</li>
            <li><strong>Area Tengah:</strong> Tray Kondisi aktif (The Zone/High Stress) dan Daftar Tugas Aktif dengan status progres.</li>
            <li><strong>Area Bawah:</strong> Kipas 3 kartu tangan, Inspektur Kartu, tombol Istirahat Cepat, Reroll, dan tombol "Kerjakan!".</li>
            <li><strong>Dock Samping Kanan:</strong> Tab cepat Action Log, Deck Tracker, dan tombol shortcut [Tab] Transkrip KHS.</li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Panggung Gameplay (PG-03) di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar antarmuka gameplay utuh: HUD atas, tugas di tengah, kartu di bawah, dan dock kanan.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 10: Gameplay utama. Jelaskan anatomi tata letak panggung 16:9 yang menyerupai meja belajar nyata.'
  },
  {
    slideNum: 11,
    theme: 'light',
    title: 'Mekanika Kartu Teknik & Siklus Deck',
    subtitle: 'Bagaimana Kartu Ditarik, Dikelola, dan Dimainkan untuk Menyelesaikan Tugas',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Siklus Penarikan Kartu (Deck Cycle)</h3>
          <ul class="card-list">
            <li><strong>Starter Deck:</strong> Memulai dengan 7 kartu teknik dasar (8 kartu untuk Fabian).</li>
            <li><strong>Draw Hand:</strong> Menarik 3 kartu secara otomatis di awal setiap babak.</li>
            <li><strong>Reroll Kuota:</strong> 2x kesempatan mengocok ulang 3 kartu tangan per Cycle.</li>
            <li><strong>Reshuffle Otomatis:</strong> Saat Draw Pile kosong, kartu di Discard Pile otomatis dikocok ulang secara deterministik.</li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">Anatomi & Atribut Kartu Teknik</h3>
          <ul class="card-list">
            <li><strong>Biaya Energi (⚡):</strong> Mengurangi stamina karakter (-2⚡ hingga -5⚡).</li>
            <li><strong>Progres Pengerjaan:</strong> Poin yang disalurkan ke tugas target.</li>
            <li><strong>Poin Pemahaman:</strong> Wawasan materi yang masuk ke Shared Course Pool.</li>
            <li><strong>Syarat Waktu:</strong> Jam berlakunya kartu (Pagi, Siang, Sore, Malam, atau Bebas).</li>
            <li><strong>Efek Prioritas:</strong> Mengunci stat karakter dan kebal terhadap penalti lain pada babak tersebut (mis. <em>Temptation Bundling</em>).</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 11: Sistem kartu teknik. Tekankan pentingnya memperhatikan syarat waktu dan biaya energi pada kartu.'
  },
  {
    slideNum: 12,
    theme: 'light',
    title: 'Aksi Istirahat Cepat (Quick Rest Modal)',
    subtitle: 'Solusi Pemulihan Stamina Saat Kehabisan Energi atau Mengalami Kejenuhan Mental',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Pilihan Istirahat Positif:</strong>
              <ul>
                <li><strong>Power Nap:</strong> +5⚡, +2 Joy, -3 Stres (Sangat kuat di babak Siang).</li>
                <li><strong>Tidur Nyenyak:</strong> +10⚡ (Penuh), +4 Joy, -6 Stres (Efek 1.5x di babak Malam).</li>
                <li><strong>Nongkrong:</strong> +5⚡, +6 Joy, -5 Stres (Set Joy = 8 jika Joy &lt; 5).</li>
                <li><strong>Podcast:</strong> +3⚡, +3 Joy, -3 Stres, +6 Pemahaman matkul acak.</li>
              </ul>
            </li>
            <li><strong>Jebakan Istirahat Negatif:</strong>
              <ul>
                <li><strong>Doomscrolling:</strong> -2⚡, +4 Stres, efektivitas belajar turun 20%.</li>
                <li><strong>Nongkrong Kemaleman:</strong> -5⚡, konsumsi energi babak berikutnya 2x lipat!</li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Modal Istirahat Cepat di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar modal istirahat cepat yang menampilkan kartu Power Nap, Nongkrong, dan Tidur Nyenyak.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 12: Istirahat cepat. Ingatkan pemain agar tidak terjebak doomscrolling saat stres.'
  },
  {
    slideNum: 13,
    theme: 'light',
    title: 'Sistem Tugas & Shared Course Pool',
    subtitle: 'Hubungan Antara Pengerjaan Tugas dan Pengumpulan Poin Pemahaman per Mata Kuliah',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">4 Skala Tugas & Masa Aktif (Lifespan)</h3>
          <ul class="card-list">
            <li><strong>Skala Kecil:</strong> Target 30 pt · Beban 1 · Batas 20 Babak (5 Hari).</li>
            <li><strong>Skala Sedang:</strong> Target 50 pt · Beban 2 · Batas 28 Babak (7 Hari).</li>
            <li><strong>Skala Besar:</strong> Target 75 pt · Beban 3 · Batas 40 Babak (10 Hari).</li>
            <li><strong>Tugas Akhir:</strong> Target 100 pt · Beban 4 · Berlaku hingga akhir semester.</li>
            <li><em>Peringatan: Tugas yang melewati batas waktu akan GUGUR (EXPIRED) dan bernilai E!</em></li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">Shared Course Pool & Multiplier</h3>
          <ul class="card-list">
            <li><strong>Wadah Pemahaman Bersama (0 - 120 pt):</strong><br>Poin pemahaman dikumpulkan per mata kuliah, bukan per lembar tugas.</li>
            <li><strong>Multiplier Kecepatan Pengerjaan:</strong>
              <ul>
                <li>Pemahaman 0-30 pt: 1.0x kecepatan standar.</li>
                <li>Pemahaman 31-70 pt: 1.35x lebih cepat.</li>
                <li>Pemahaman 71-100 pt: 1.70x lebih cepat.</li>
                <li>Pemahaman 101-120 pt: 2.0x (Puncak Produktivitas)!</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 13: Sistem tugas dan pemahaman. Jelaskan konsep Shared Course Pool di mana rajin kuliah mempercepat nugas.'
  },
  {
    slideNum: 14,
    theme: 'light',
    title: 'Penyerahan Tugas: Normal vs The 85% Rule',
    subtitle: 'Strategi Mengumpulkan Tugas Tuntas 100% atau Mengambil Opsi Kompromi Cepat',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Normal Submit (Progres 100%):</strong>
              <ul>
                <li>Tugas diserahkan dalam kondisi paripurna.</li>
                <li>Nilai huruf diundi murni dari pemahaman mata kuliah di Shared Course Pool.</li>
                <li>Membuka peluang predikat nilai A dan A-.</li>
              </ul>
            </li>
            <li><strong>The 85% Rule / Clutch Submit (Khusus Tugas Akhir):</strong>
              <ul>
                <li>Aktif di Chapter 4 (Cycle 13-16) jika progres skripsi minimal 85%.</li>
                <li>Opsi penyelamat kelulusan saat waktu semester sudah sangat kritis.</li>
                <li>Penalti: Nilai akhir skripsi diturunkan 1 tier (misal A menjadi B+).</li>
                <li>Prinsip Mahasiswa: <em>"Done is better than perfect!"</em></li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Pop-up Penyerahan Tugas di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar pop-up konfirmasi pengumpulan tugas lengkap dengan tombol Submit 100% dan The 85% Rule.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 14: Penyerahan tugas. Tekankan bahwa The 85% Rule adalah penyelamat kelulusan yang sah.'
  },
  {
    slideNum: 15,
    theme: 'light',
    title: 'Perkuliahan & Presensi (PG-08: Lecture Banner)',
    subtitle: 'Menghadiri Kuliah untuk Poin Pemahaman Tinggi vs Bahaya Drop Out Presensi',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Spanduk Perkuliahan (Lecture Banner):</strong>
              <ul>
                <li>Muncul di babak tertentu memberitahukan kelas tatap muka.</li>
                <li>Menghadiri kelas butuh 2⚡ dan memberi <strong>+10 s.d. +15 poin pemahaman</strong> seketika!</li>
              </ul>
            </li>
            <li><strong>Menimbang Keputusan Bolos:</strong>
              <ul>
                <li>Pemain bisa bolos untuk memakai babak tersebut tidur atau mengebut deadline tugas lain.</li>
              </ul>
            </li>
            <li><strong>Toleransi Presensi Sangat Ketat:</strong>
              <ul>
                <li>Toleransi bolos kampus hanya <strong>MAKSIMAL 1 KALI</strong>.</li>
                <li>Bolos kedua kalinya (&ge; 2x bolos) langsung memicu Drop Out Presensi (<strong>END_09</strong>)!</li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Spanduk Perkuliahan di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar banner perkuliahan emas di atas layar yang menampilkan info kelas dan tombol hadir/bolos.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 15: Kuliah dan presensi. Ingatkan aturan mutlak: jangan pernah bolos kuliah lebih dari 1 kali.'
  },
  {
    slideNum: 16,
    theme: 'light',
    title: 'Event Kampus Dinamis & Perisai Mental (PG-07)',
    subtitle: 'Ujian Regulasi Diri Melalui Pilihan Buta Kualitatif dan Mitigasi Distraksi',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Dilema Nyata Mahasiswa:</strong> Ajakan nongkrong kawan lama, wifi mati, tawaran panitia BEM, godaan belanja, laptop error.</li>
            <li><strong>Sistem Pilihan Buta (Covert Blind Choice):</strong> Angka pasti stat disembunyikan; hanya memuat indikator kualitatif (⚡, Mood, Akademik) agar pemain memilih sesuai regulasi dirinya.</li>
            <li><strong>Perisai Regulasi Diri:</strong>
              <ul>
                <li><strong>WOOP Framework (TEK_13):</strong> Menahan lonjakan stres event maksimal menjadi +1.</li>
                <li><strong>Premortem Analysis (TEK_14):</strong> Mencegah kehilangan stamina akibat insiden tak terduga.</li>
                <li><strong>Flow State (TEK_29):</strong> Kebal terhadap distraksi sosial.</li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Modal Kejadian Kampus di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar modal event kampus dengan narasi cerita, badge ikon kualitatif, dan 2-3 tombol pilihan.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 16: Event kampus. Jelaskan bahwa event ini melatih ketegasan mahasiswa dalam mengelola prioritas.'
  },
  {
    slideNum: 17,
    theme: 'light',
    title: 'Transisi Chapter: Card Draft & Thinning',
    subtitle: 'Memperkuat dan Merampingkan Deck di Akhir Chapter 1, Chapter 2, dan Chapter 3',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Card Drafting (PG-05):</strong>
              <ul>
                <li>Sistem menyajikan 3 kartu teknik baru secara acak.</li>
                <li>Pemain memilih 1 kartu untuk memperkuat strategi belajar ke depan.</li>
                <li>Prioritaskan kartu yang menutup kelemahan karakter (misal kartu penurun stres atau inisiasi).</li>
              </ul>
            </li>
            <li><strong>Deck Thinning (PG-06):</strong>
              <ul>
                <li>Pemain dapat memilih 1 kartu yang membebani untuk dihapus permanen dari deck.</li>
                <li>Membuang kartu berbiaya tinggi membuat kartu-kartu unggulan lebih sering ditarik ke tangan.</li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Modal Card Drafting di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar modal draft kartu menampilkan 3 kartu teknik besar beserta tombol pilih kartu.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 17: Transisi chapter. Jelaskan manfaat merampingkan deck (deck thinning) untuk efisiensi penarikan kartu.'
  },
  {
    slideNum: 18,
    theme: 'light',
    title: 'Sidebar Akademik & Transkrip KHS (PG-04)',
    subtitle: 'Akses Cepat Meninjau Nilai Sementara, SKS, dan Progres Skripsi Kapan Saja via [Tab]',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Navigasi Praktis:</strong> Tekan tombol [Tab] pada keyboard kapan saja untuk membuka/menutup laci transkrip.</li>
            <li><strong>Informasi yang Ditampilkan:</strong>
              <ul>
                <li>Indeks Prestasi Kumulatif (IPK) sementara.</li>
                <li>Rincian seluruh mata kuliah semester ini beserta bobot SKS.</li>
                <li>Poin pemahaman materi yang telah terkumpul (0-120 pt) per mata kuliah.</li>
                <li>Estimasi nilai huruf sementara (A s.d. E).</li>
                <li>Bar pelacak progres penyelesaian Tugas Akhir (skripsi).</li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Drawer Sidebar Akademik di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar drawer transkrip nilai akademik dari sisi kanan layar lengkap dengan tabel KHS.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 18: Sidebar KHS. Ajarkan pemain untuk rutin mengecek nilai via shortcut [Tab].'
  },
  {
    slideNum: 19,
    theme: 'light',
    title: 'Tutorial Interaktif: Tur UI 8 Langkah',
    subtitle: 'Sorotan Terpandu Menggunakan Driver.js Bertema Lembaran Kertas Mahasiswa',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list" style="font-size: 11px;">
            <li><strong>1. Vitals Bar (#tutorial-vitals):</strong> Bar Energi, Joy, Stres, dan Beban Mental.</li>
            <li><strong>2. Kalender Semester (#tutorial-cycle-phase):</strong> Hari 1-16 dan 4 Babak Waktu.</li>
            <li><strong>3. Tugas Aktif (#tutorial-active-tasks):</strong> Memilih tugas sasaran belajar.</li>
            <li><strong>4. Tangan Kartu (#tutorial-hand-cards):</strong> 3 kartu teknik yang ditarik.</li>
            <li><strong>5. Inspektur Kartu (#tutorial-card-inspector):</strong> Rincian biaya & efek kartu.</li>
            <li><strong>6. Aksi Cepat (#tutorial-quick-actions):</strong> Tombol Istirahat Cepat & Reroll.</li>
            <li><strong>7. Tombol Eksekusi (#tutorial-execute-button):</strong> Tombol "Kerjakan!".</li>
            <li><strong>8. Edge Dock (#tutorial-edge-dock):</strong> Deck tracker, log aksi, dan KHS [Tab].</li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Popover Tur Tutorial Driver.js di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar salah satu langkah popover tutorial Driver.js dengan bingkai sorotan dan tombol Lanjut.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 19: Tur tutorial. Jelaskan 8 langkah orientasi awal bagi pemain baru.'
  },
  {
    slideNum: 20,
    theme: 'light',
    title: 'Tutorial Interaktif: Praktik Siklus 1 Hari',
    subtitle: 'Simulasi Terpandu Memainkan Cycle 1 Penuh (Pagi hingga Malam) Sebelum Game Asli',
    content: `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Misi Praktik 4 Babak Terpandu</h3>
          <ul class="card-list">
            <li><strong>Pagi:</strong> Klik kartu Pomodoro, pilih tugas Rangkuman Jurnal, klik "Kerjakan!".</li>
            <li><strong>Siang:</strong> Perhatikan energi yang berkurang; ambil Istirahat Cepat (Power Nap) untuk mengisi ulang stamina.</li>
            <li><strong>Sore:</strong> Mainkan kartu belajar sekali lagi hingga tugas mencapai 100%, lalu klik "Kumpulkan!".</li>
            <li><strong>Malam:</strong> Akhiri hari dengan istirahat malam (Tidur Nyenyak) untuk menyambut hari ke-2.</li>
          </ul>
        </div>
        <div class="card card-warm">
          <h3 class="card-title">Sandbox Aman & Penyelesaian</h3>
          <ul class="card-list">
            <li><strong>Data Asli Aman 100%:</strong><br>Mode tutorial berjalan di memori sandbox terpisah tanpa mengubah save game aktif pemain di localStorage.</li>
            <li><strong>Tutorial Completion Modal:</strong><br>Menampilkan ucapan selamat dan menyediakan dua opsi navigasi:<br>1. "Mulai Semester Baru" (langsung ke seleksi karakter).<br>2. "Kembali ke Menu Utama".</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 20: Guided demo cycle 1. Tekankan bahwa mode tutorial memberi pengalaman nyata tanpa risiko.'
  },
  {
    slideNum: 21,
    theme: 'light',
    title: 'Evaluasi Akhir: 6 Ending Kemenangan',
    subtitle: 'Predikat Kelulusan Mahasiswa Berdasarkan Capaian IPK Akhir dan Keseimbangan Batin',
    content: `
      <div class="grid-3">
        <div class="card" style="border-top: 4px solid #2D7D46;">
          <h3 class="card-title" style="color: #2D7D46;">END_01: Golden Graduate</h3>
          <p style="font-size: 11px; font-weight: bold; color: #166534;">Tier S (Cum Laude)</p>
          <ul class="card-list" style="font-size: 11px;">
            <li>Tugas Akhir Tuntas (100%)</li>
            <li>IPK &ge; 3.51 · Joy &ge; 7 · Stres &le; 4</li>
            <li>Lulus sempurna dengan tubuh bugar dan jiwa bahagia!</li>
          </ul>
        </div>
        <div class="card" style="border-top: 4px solid #D9822B;">
          <h3 class="card-title" style="color: #B45309;">END_02: Hollow Achiever</h3>
          <p style="font-size: 11px; font-weight: bold; color: #92400E;">Tier A (Kemenangan Hampa)</p>
          <ul class="card-list" style="font-size: 11px;">
            <li>Tugas Akhir Tuntas (100%) · IPK &ge; 3.51</li>
            <li>Krisis batin: Joy &le; 3 ATAU Stres &ge; 8</li>
            <li>IPK tinggi dibayar dengan separuh jiwa yang hancur.</li>
          </ul>
        </div>
        <div class="card" style="border-top: 4px solid #1F5E89;">
          <h3 class="card-title" style="color: #1F5E89;">END_03: Balanced Journey</h3>
          <p style="font-size: 11px; font-weight: bold; color: #075985;">Tier A (Harmoni Kehidupan)</p>
          <ul class="card-list" style="font-size: 11px;">
            <li>Tugas Akhir Tuntas (100%)</li>
            <li>IPK 3.00 - 3.50 · Joy &ge; 6 · Stres &le; 7</li>
            <li>Nilai sangat baik dengan persahabatan & hati yang utuh.</li>
          </ul>
        </div>
      </div>
      <div style="margin-top: 15px; background: #FAF6EE; padding: 10px 15px; border-radius: 8px; border: 1px solid #D4C3A3; font-size: 11px; color: #6D5039;">
        <strong>3 Ending Kemenangan Lainnya:</strong> <strong>END_04 (The Pragmatic Survivor - Tier B):</strong> IPK 2.76-2.99 santai · <strong>END_05 (The 85% Clutch - Tier B):</strong> Lulus darurat via The 85% Rule · <strong>END_06 (Barely Made It - Tier C):</strong> IPK 2.00-2.75 lulus pas-pasan di bibir jurang.
      </div>
    `,
    notes: 'Slide 21: Ending kemenangan bagian atas (END_01, END_02, END_03).'
  },
  {
    slideNum: 22,
    theme: 'light',
    title: 'Evaluasi Akhir: 4 Ending Kekalahan (Defeat)',
    subtitle: 'Empat Skenario Kegagalan Fatal yang Wajib Dihindari Sepanjang Semester',
    content: `
      <div class="grid-2">
        <div class="card" style="border-left: 4px solid #A62626;">
          <h3 class="card-title" style="color: #991B1B;">END_07: The Total Burnout (Tier F)</h3>
          <p style="font-size: 12px; color: #2C1E14; margin-bottom: 6px;"><strong>Pemicu:</strong> Nilai Stres mencapai angka 10 selama 3 babak berturut-turut.</p>
          <p style="font-size: 11.5px; color: #6D5039; line-height: 1.5;">Karakter tumbang di kamar kos akibat kelelahan ekstrem dan harus dilarikan ke klinik. Dokter mewajibkan istirahat medis total tanpa kompromi.</p>
        </div>
        <div class="card" style="border-left: 4px solid #6B3074;">
          <h3 class="card-title" style="color: #581C87;">END_08: The Apathy Drop-Out (Tier F)</h3>
          <p style="font-size: 12px; color: #2C1E14; margin-bottom: 6px;"><strong>Pemicu:</strong> Nilai Joy berada di angka 0 selama 4 hingga 5 babak berturut-turut.</p>
          <p style="font-size: 11.5px; color: #6D5039; line-height: 1.5;">Kehilangan motivasi belajar total (mati rasa). Menutup laptop, menarik selimut, dan membiarkan batas waktu pendaftaran semester terlewat begitu saja.</p>
        </div>
        <div class="card" style="border-left: 4px solid #D9822B;">
          <h3 class="card-title" style="color: #92400E;">END_09: The Attendance Trap (Tier F)</h3>
          <p style="font-size: 12px; color: #2C1E14; margin-bottom: 6px;"><strong>Pemicu:</strong> Mengambil keputusan bolos kuliah tatap muka &ge; 2 kali.</p>
          <p style="font-size: 11.5px; color: #6D5039; line-height: 1.5;">Nama dicoret dari daftar hadir ujian utama. Mata kuliah langsung mendapat nilai E mutlak dan menggugurkan kelulusan semester.</p>
        </div>
        <div class="card" style="border-left: 4px solid #71717A;">
          <h3 class="card-title" style="color: #3F3F46;">END_10: The Unfinished Semester (Tier F)</h3>
          <p style="font-size: 12px; color: #2C1E14; margin-bottom: 6px;"><strong>Pemicu:</strong> Cycle 16 selesai namun progres Tugas Akhir &lt; 85%.</p>
          <p style="font-size: 11.5px; color: #6D5039; line-height: 1.5;">Skripsi masih berbentuk draft separuh jalan saat kalender ditutup. Dosen menolak perpanjangan waktu dan pemain harus mengulang semester depan.</p>
        </div>
      </div>
    `,
    notes: 'Slide 22: Ending kekalahan. Ingatkan pemain batas-batas kritis yang memicu game over.'
  },
  {
    slideNum: 23,
    theme: 'light',
    title: 'Layar Ending & Cermin MAPS-15 (PG-11)',
    subtitle: 'Klimaks Evaluasi Akhir: Piagam Kelulusan, Transkrip KHS, dan Refleksi Regulasi Diri',
    content: `
      <div class="grid-ss">
        <div class="card">
          <h3 class="card-title">Poin Kunci & Panduan Layar</h3>
          <ul class="card-list">
            <li><strong>Piagam Gelar Kelulusan:</strong> Menampilkan kartu ending, tier kelulusan (S/A/B/C/F), dan kutipan refleksi diri.</li>
            <li><strong>Transkrip KHS Final:</strong> Tabel resmi nilai akhir mata kuliah dan angka mutlak IPK kelulusan.</li>
            <li><strong>Cermin Perilaku MAPS-15:</strong> Mengukur 3 dimensi (Inisiasi Tugas, Manajemen Waktu, Ketekunan Fokus) lengkap dengan bukti perilaku bermain konkret.</li>
            <li><strong>Kode Telemetri:</strong> Kode ringkas terenkripsi untuk disalin ke Google Form evaluasi pelatihan.</li>
          </ul>
        </div>
        <div class="ss-box">
          <div class="ss-box-title">📸 TEMPAT TANGKAPAN LAYAR</div>
          <p class="ss-box-desc"><strong>[CATATAN SCREENSHOT: Masukkan Screenshot Layar Ending (PG-11) di Sini]</strong></p>
          <p class="ss-box-sub">Tangkapan layar layar ending lengkap dengan piagam kelulusan, transkrip KHS, dan tab cermin MAPS-15.<br><br><em>(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)</em></p>
        </div>
      </div>
    `,
    notes: 'Slide 23: Layar ending PG-11. Tekankan nilai edukatif dari Cermin Perilaku MAPS-15.'
  },
  {
    slideNum: 24,
    theme: 'light',
    title: 'Fitur Pendukung & Quality of Life (QoL)',
    subtitle: 'Berbagai Fasilitas Tambahan untuk Kenyamanan dan Kedalaman Pengalaman Bermain',
    content: `
      <div class="grid-3">
        <div class="card">
          <h3 class="card-title">Web Audio & Preset</h3>
          <ul class="card-list">
            <li>Audio sintetis prosedural tanpa beban aset berat.</li>
            <li><strong>4 Preset Ambience:</strong>
              <ol style="padding-left: 14px; margin-top: 4px;">
                <li>Lo-Fi Cozy Study</li>
                <li>Kafe Kampus Ramai</li>
                <li>Hujan & Perpustakaan</li>
                <li>Hening Malam Kos</li>
              </ol>
            </li>
            <li><strong>Focus Ducking:</strong> Volume musik mengecil 35% saat membaca kartu.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Dock & Log Pelacak</h3>
          <ul class="card-list">
            <li><strong>Action Log:</strong> Buku harian yang mencatat setiap aksi kartu, istirahat, dan event secara kronologis.</li>
            <li><strong>Deck Tracker:</strong> Memeriksa isi Draw Pile, Discard Pile, dan Exhaust Pile secara langsung.</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">Shortcut & Galeri</h3>
          <ul class="card-list">
            <li><strong>Tombol [Tab]:</strong> Akses instan ke Sidebar Transkrip KHS.</li>
            <li><strong>Tombol [Esc]:</strong> Pause Menu.</li>
            <li><strong>Galeri Ending:</strong> Koleksi kartu 10 ending yang pernah diraih.</li>
            <li><strong>Arsip Run:</strong> Rekap riwayat semester lampau.</li>
          </ul>
        </div>
      </div>
    `,
    notes: 'Slide 24: Side features. Jelaskan fitur-fitur QoL seperti preset musik ambience dan shortcut keyboard.'
  },
  {
    slideNum: 25,
    theme: 'dark',
    kicker: 'STRATEGI EMAS KELULUSAN CUM LAUDE',
    title: '5 Golden Rules Mahasiswa Berprestasi',
    subtitle: 'Rangkuman Kunci Menaklukkan Satu Semester Penuh di Jadwal-In!',
    content: `
      <div style="max-width: 650px; margin: 30px auto 0; text-align: left; background: rgba(0,0,0,0.25); padding: 20px 25px; border-radius: 12px; border: 1px solid rgba(212,195,163,0.3);">
        <p style="font-size: 13.5px; color: #FAF6EE; margin-bottom: 12px; line-height: 1.5;"><strong>1. Presensi Mutlak:</strong> Jangan pernah bolos kuliah tatap muka lebih dari 1 kali!</p>
        <p style="font-size: 13.5px; color: #FAF6EE; margin-bottom: 12px; line-height: 1.5;"><strong>2. Kendalikan Beban:</strong> Jaga Beban Mental selalu &le; 6 agar tidur malam mengurangi stres.</p>
        <p style="font-size: 13.5px; color: #FAF6EE; margin-bottom: 12px; line-height: 1.5;"><strong>3. Tidur Berkualitas:</strong> Ambil istirahat malam agar Energi terisi penuh 10/10 setiap pagi.</p>
        <p style="font-size: 13.5px; color: #FAF6EE; margin-bottom: 12px; line-height: 1.5;"><strong>4. Kompromi Skripsi:</strong> <em>Done is better than perfect!</em> Pakai The 85% Rule jika waktu kritis.</p>
        <p style="font-size: 13.5px; color: #FAF6EE; line-height: 1.5;"><strong>5. Rawat Jiwa:</strong> IPK 4.00 tidak ada artinya jika berakhir di ranjang rumah sakit akibat Burnout!</p>
      </div>
      <p style="font-size: 14px; color: #D9822B; margin-top: 30px; text-align: center; font-weight: bold;">
        Selamat Belajar & Raih Mahakarya Paripurnamu di Jadwal-In!
      </p>
    `,
    notes: 'Slide 25 (Closing): Rangkuman 5 aturan emas. Tutup presentasi dan buka sesi tanya jawab.'
  }
];

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slide Presentasi Jadwal-In! — Master Guide A to Z</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #2C1E14;
      --bg-light: #FAF6EE;
      --paper-cream: #FAF6EE;
      --paper-warm: #F4ECE1;
      --paper-card: #FFFFFF;
      --coffee-dark: #2C1E14;
      --coffee-umber: #3D2614;
      --coffee-roast: #5C3D24;
      --ink-muted: #6D5039;
      --ink-faint: #A38262;
      --line-solid: #D4C3A3;
      --accent-gold: #D9822B;
      --accent-green: #2D7D46;
      --accent-blue: #1F5E89;
      --accent-red: #A62626;
      --accent-purple: #6B3074;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: #18110B;
      color: var(--coffee-dark);
      display: flex;
      flex-direction: column;
      align-items: center;
      min-height: 100vh;
      padding: 20px 0;
      overflow-x: hidden;
    }

    /* TOP CONTROLLER BAR */
    .controller-bar {
      width: 100%;
      max-width: 1060px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #2C1E14;
      padding: 10px 20px;
      border-radius: 10px;
      margin-bottom: 16px;
      border: 1px solid #4D3524;
      color: #FAF6EE;
    }

    .controller-title {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: var(--accent-gold);
    }

    .controller-nav {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .btn-ctrl {
      background: #3D2614;
      color: #FAF6EE;
      border: 1px solid #5C3D24;
      padding: 6px 14px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .btn-ctrl:hover {
      background: var(--accent-gold);
      color: #2C1E14;
    }

    .slide-counter {
      font-size: 13px;
      font-weight: 700;
      color: #D4C3A3;
      padding: 0 10px;
    }

    /* STAGE 16:9 CONTAINER */
    .stage-wrapper {
      width: 100%;
      max-width: 1060px;
      aspect-ratio: 16 / 9;
      position: relative;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
      border-radius: 14px;
      overflow: hidden;
      border: 2px solid #3D2614;
    }

    .slide {
      position: absolute;
      inset: 0;
      padding: 30px 40px;
      display: none;
      flex-direction: column;
      justify-content: flex-start;
      opacity: 0;
      transition: opacity 0.25s ease-in-out;
    }

    .slide.active {
      display: flex;
      opacity: 1;
    }

    /* THEMES */
    .slide-dark {
      background: var(--bg-dark);
      color: #FAF6EE;
      text-align: center;
      justify-content: center;
      align-items: center;
    }

    .slide-light {
      background: var(--bg-light);
      color: var(--coffee-dark);
    }

    /* TYPOGRAPHY */
    .slide-kicker {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: var(--accent-gold);
      margin-bottom: 8px;
      text-transform: uppercase;
    }

    .slide-title-dark {
      font-size: 42px;
      font-weight: 900;
      color: #FAF6EE;
      margin-bottom: 10px;
    }

    .slide-subtitle-dark {
      font-size: 16px;
      font-weight: 500;
      color: #D4C3A3;
      max-width: 700px;
      line-height: 1.4;
    }

    .slide-header-light {
      margin-bottom: 16px;
      border-bottom: 2px solid var(--line-solid);
      padding-bottom: 12px;
    }

    .slide-title-light {
      font-size: 24px;
      font-weight: 800;
      color: var(--coffee-dark);
      margin-bottom: 4px;
    }

    .slide-subtitle-light {
      font-size: 13px;
      font-weight: 500;
      color: var(--ink-muted);
    }

    /* GRIDS */
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      flex: 1;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 16px;
      flex: 1;
    }

    .grid-ss {
      display: grid;
      grid-template-columns: 1.05fr 1.15fr;
      gap: 20px;
      flex: 1;
    }

    /* CARDS */
    .card {
      background: var(--paper-card);
      border: 1px solid var(--line-solid);
      border-radius: 10px;
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
    }

    .card-warm {
      background: var(--paper-warm);
    }

    .card-title {
      font-size: 15px;
      font-weight: 800;
      color: var(--coffee-dark);
      margin-bottom: 10px;
      border-bottom: 1.5px solid var(--line-solid);
      padding-bottom: 6px;
    }

    .card-list {
      list-style-type: none;
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.5;
    }

    .card-list li {
      margin-bottom: 8px;
      position: relative;
      padding-left: 14px;
    }

    .card-list li::before {
      content: '•';
      position: absolute;
      left: 0;
      color: var(--accent-gold);
      font-weight: bold;
    }

    .card-list ul {
      list-style-type: none;
      padding-left: 10px;
      margin-top: 4px;
    }

    .card-list ul li::before {
      content: '-';
      color: var(--ink-faint);
    }

    /* SCREENSHOT PLACEHOLDER BOX */
    .ss-box {
      background: #EFE7DA;
      border: 2px dashed #A68A70;
      border-radius: 10px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #5C442E;
    }

    .ss-box-title {
      font-size: 14px;
      font-weight: 800;
      color: var(--accent-gold);
      margin-bottom: 12px;
      letter-spacing: 0.05em;
    }

    .ss-box-desc {
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 8px;
      color: #3D2614;
      line-height: 1.4;
    }

    .ss-box-sub {
      font-size: 11.5px;
      color: #7A583A;
      line-height: 1.5;
    }

    /* SPEAKER NOTES PANEL */
    .notes-container {
      width: 100%;
      max-width: 1060px;
      background: #23180F;
      border: 1px solid #3D2614;
      border-radius: 10px;
      padding: 14px 20px;
      margin-top: 16px;
      color: #D4C3A3;
      font-size: 12.5px;
      line-height: 1.5;
    }

    .notes-title {
      font-size: 11px;
      font-weight: 800;
      color: var(--accent-gold);
      text-transform: uppercase;
      margin-bottom: 4px;
      letter-spacing: 0.05em;
    }

    /* FOOTER SHORTCUTS INFO */
    .footer-help {
      margin-top: 10px;
      font-size: 12px;
      color: #8F7256;
    }
  </style>
</head>
<body>

  <!-- CONTROLLER -->
  <div class="controller-bar">
    <div class="controller-title">JADWAL-IN! — PRESENTATION SLIDES (25 SLIDES)</div>
    <div class="controller-nav">
      <button class="btn-ctrl" onclick="prevSlide()">◀ Sebelumnya [Left]</button>
      <span class="slide-counter" id="slide-num">Slide 1 / 25</span>
      <button class="btn-ctrl" onclick="nextSlide()">Selanjutnya [Right] ▶</button>
      <button class="btn-ctrl" onclick="toggleFullscreen()">Layar Penuh [F]</button>
    </div>
  </div>

  <!-- STAGE 16:9 -->
  <div class="stage-wrapper" id="stage">
    ${slidesData.map((s, idx) => `
      <div class="slide ${idx === 0 ? 'active' : ''} ${s.theme === 'dark' ? 'slide-dark' : 'slide-light'}" id="slide-${s.slideNum}">
        ${s.theme === 'dark' ? `
          ${s.kicker ? `<div class="slide-kicker">${s.kicker}</div>` : ''}
          <div class="slide-title-dark">${s.title}</div>
          <div class="slide-subtitle-dark">${s.subtitle}</div>
          ${s.content}
        ` : `
          <div class="slide-header-light">
            <div class="slide-title-light">${s.title}</div>
            <div class="slide-subtitle-light">${s.subtitle}</div>
          </div>
          ${s.content}
        `}
      </div>
    `).join('')}
  </div>

  <!-- SPEAKER NOTES -->
  <div class="notes-container">
    <div class="notes-title">Catatan Pembicara (Speaker Notes):</div>
    <div id="notes-content">${slidesData[0].notes}</div>
  </div>

  <div class="footer-help">
    Navigasi: Tekan tombol panah <strong>[ &larr; ]</strong> dan <strong>[ &rarr; ]</strong> pada keyboard atau klik tombol di atas.
  </div>

  <script>
    const notes = ${JSON.stringify(slidesData.map(s => s.notes))};
    let currentIdx = 0;
    const totalSlides = ${slidesData.length};

    function updateSlide() {
      document.querySelectorAll('.slide').forEach((el, i) => {
        el.classList.toggle('active', i === currentIdx);
      });
      document.getElementById('slide-num').textContent = 'Slide ' + (currentIdx + 1) + ' / ' + totalSlides;
      document.getElementById('notes-content').textContent = notes[currentIdx];
    }

    function nextSlide() {
      if (currentIdx < totalSlides - 1) {
        currentIdx++;
        updateSlide();
      }
    }

    function prevSlide() {
      if (currentIdx > 0) {
        currentIdx--;
        updateSlide();
      }
    }

    function toggleFullscreen() {
      const el = document.getElementById('stage');
      if (!document.fullscreenElement) {
        el.requestFullscreen().catch(err => alert('Gagal masuk fullscreen: ' + err.message));
      } else {
        document.exitFullscreen();
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        prevSlide();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    });
  </script>
</body>
</html>
`;

const outPath = path.resolve('d:/JadwalIn/docs/SLIDES_JADWALIN_PRESENTATION.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Standalone HTML presentation created at: ${outPath}`);
