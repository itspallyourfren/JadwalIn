/**
 * Zero-dependency build-time static HTML generator for Jadwal-In! discovery pages.
 * Generates crawlable HTML pages from canonical src/data/*.json without altering
 * the 16:9 SPA game runtime at `/`.
 *
 * Output:
 *  - dist/id/index.html          (Indonesian overview, features, characters, FAQ, CTA -> /)
 *  - dist/about/index.html       (Bilingual About, MAPS-15 research, 5 Logical Fallacies, FAQ)
 *  - dist/techniques/index.html  (58 evidence-based study techniques encyclopedia with citations)
 *  - dist/sitemap.xml            (Updated lastmod date)
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const GAME_ROOT = path.resolve(__dirname, '..')
const DATA_DIR = path.join(GAME_ROOT, 'src', 'data')
const DIST_DIR = path.join(GAME_ROOT, 'dist')
const SITE_URL = 'https://jadwalin.xyz'
const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg?v=2`
const GITHUB_REPOS = [
  'https://github.com/itspallyourfren/JadwalIn',
  'https://github.com/itspallyourfren/jadwalin-app',
]

type TechniqueJson = {
  id: string
  name: string
  rarity?: string
  description?: string
}

type TechniqueRealitaJson = {
  id: string
  name: string
  category?: string
  creator?: string
  originYear?: string
  sourceBookOrPaper?: string
  realDefinition?: string
  cognitiveMechanism?: string
  practicalApplication?: string
}

type CharacterJson = {
  id: string
  name: string
  faculty?: string
  major?: string
  traitName?: string
  description?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Strip any accidental internal code tokens (Law #13 compliance). */
function sanitizePublicText(value: string | undefined): string {
  if (!value) return ''
  return value
    .replace(/\b(?:TEK|FAL|END|ACH|IST|ACT|EVT)_\d+\b/g, '')
    .replace(/\b(?:CHR|TSK)-\d+\b/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T
}

function writeFileEnsureDir(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, content, 'utf-8')
}

const SHARED_STYLES = `
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background-color: #241711;
    color: #3D2614;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    line-height: 1.65;
  }
  a { color: #5C3D24; }
  .wrap {
    max-width: 980px;
    margin: 0 auto;
    padding: 32px 20px 64px;
  }
  .sheet {
    background-color: #FAF6EE;
    border: 3px solid #3D2614;
    border-radius: 20px;
    padding: 36px 32px;
  }
  .topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 18px;
    margin-bottom: 24px;
    border-bottom: 2px solid #D4C3A3;
  }
  .brand {
    font-size: 22px;
    font-weight: 900;
    color: #3D2614;
    text-decoration: none;
  }
  .nav {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .nav a {
    text-decoration: none;
    font-weight: 700;
    font-size: 14px;
    padding: 6px 12px;
    border-radius: 10px;
    border: 1.5px solid #CBB59D;
    background-color: #F5EFE6;
    color: #3D2614;
  }
  .nav a.active {
    background-color: #3D2614;
    color: #FAF6EE;
    border-color: #3D2614;
  }
  .badge {
    display: inline-block;
    background-color: #EADBCE;
    color: #5C3D24;
    border: 1.5px solid #CBB59D;
    border-radius: 8px;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  h1 {
    margin: 14px 0 12px;
    font-size: 34px;
    line-height: 1.2;
    font-weight: 900;
    color: #241711;
  }
  h2 {
    margin: 32px 0 12px;
    font-size: 22px;
    font-weight: 900;
    color: #241711;
    border-bottom: 2px solid #EADBCE;
    padding-bottom: 6px;
  }
  h3 {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 800;
    color: #241711;
  }
  p { margin: 0 0 14px; font-size: 16px; color: #3D2614; }
  .lead { font-size: 18px; font-weight: 600; color: #5C3D24; }
  .cta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 22px 0 28px;
  }
  .cta-primary {
    display: inline-block;
    background-color: #3D2614;
    color: #FAF6EE;
    text-decoration: none;
    font-weight: 900;
    font-size: 16px;
    padding: 14px 26px;
    border-radius: 12px;
    border: 2px solid #241711;
  }
  .cta-secondary {
    display: inline-block;
    background-color: #F5EFE6;
    color: #3D2614;
    text-decoration: none;
    font-weight: 800;
    font-size: 15px;
    padding: 14px 20px;
    border-radius: 12px;
    border: 2px solid #CBB59D;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 16px;
    margin-top: 14px;
  }
  .card {
    background-color: #F5EFE6;
    border: 2px solid #D4C3A3;
    border-radius: 14px;
    padding: 18px;
  }
  .meta {
    font-size: 13px;
    font-weight: 700;
    color: #7A583A;
    margin-bottom: 8px;
  }
  .faq-item {
    background-color: #F5EFE6;
    border: 1.5px solid #D4C3A3;
    border-radius: 12px;
    padding: 16px 18px;
    margin-bottom: 12px;
  }
  .footer {
    margin-top: 36px;
    padding-top: 18px;
    border-top: 2px solid #D4C3A3;
    font-size: 14px;
    color: #7A583A;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
  }
  @media (max-width: 640px) {
    .sheet { padding: 24px 18px; }
    h1 { font-size: 26px; }
  }
`

type PageShellOpts = {
  lang: string
  title: string
  description: string
  canonicalPath: string
  activeNav: 'id' | 'techniques' | 'about'
  hreflangs?: Array<{ lang: string; href: string }>
  jsonLd: Record<string, unknown>
  bodyHtml: string
}

function renderShell(opts: PageShellOpts): string {
  const canonical = `${SITE_URL}${opts.canonicalPath}`
  const hreflangTags = (opts.hreflangs ?? [])
    .map((h) => `    <link rel="alternate" hreflang="${escapeHtml(h.lang)}" href="${escapeHtml(h.href)}" />`)
    .join('\n')

  return `<!doctype html>
<html lang="${escapeHtml(opts.lang)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="icon" type="image/webp" href="/assets/logo/logo_1x1.webp" />
    <link rel="apple-touch-icon" href="/assets/logo/logo_1x1_192.png" />
    <title>${escapeHtml(opts.title)}</title>
    <meta name="description" content="${escapeHtml(opts.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#3D2614" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
${hreflangTags}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Jadwal-In!" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:title" content="${escapeHtml(opts.title)}" />
    <meta property="og:description" content="${escapeHtml(opts.description)}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(opts.title)}" />
    <meta name="twitter:description" content="${escapeHtml(opts.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <script type="application/ld+json">${JSON.stringify(opts.jsonLd)}</script>
    <link rel="stylesheet" href="/assets/fonts/fonts.css" />
    <style>${SHARED_STYLES}</style>
  </head>
  <body>
    <div class="wrap">
      <main class="sheet">
        <header class="topbar">
          <a class="brand" href="/">Jadwal-In!</a>
          <nav class="nav" aria-label="Navigasi Jadwal-In!">
            <a href="/">Mainkan Game</a>
            <a href="/id/"${opts.activeNav === 'id' ? ' class="active"' : ''}>Bahasa Indonesia</a>
            <a href="/techniques/"${opts.activeNav === 'techniques' ? ' class="active"' : ''}>58 Teknik Belajar</a>
            <a href="/about/"${opts.activeNav === 'about' ? ' class="active"' : ''}>About &amp; MAPS-15</a>
          </nav>
        </header>
        ${opts.bodyHtml}
        <footer class="footer">
          <span>Jadwal-In! — Game RPG Kartu Mahasiswa &amp; Manajemen Waktu (Gratis di Browser)</span>
          <span>
            <a href="/">Main Sekarang</a> ·
            <a href="/techniques/">58 Teknik Belajar</a> ·
            <a href="/about/">About &amp; MAPS-15</a> ·
            <a href="https://github.com/itspallyourfren/JadwalIn" rel="noopener noreferrer">GitHub</a>
          </span>
        </footer>
      </main>
    </div>
  </body>
</html>
`
}

function buildIndonesianPage(characters: CharacterJson[], techniqueCount: number): string {
  const characterCards = characters
    .slice(0, 6)
    .map((c) => {
      const name = escapeHtml(sanitizePublicText(c.name))
      const major = escapeHtml(sanitizePublicText([c.faculty, c.major].filter(Boolean).join(' · ')))
      const trait = escapeHtml(sanitizePublicText(c.traitName))
      const desc = escapeHtml(sanitizePublicText(c.description))
      return `          <article class="card">
            <div class="meta">${major}</div>
            <h3>${name} — ${trait}</h3>
            <p>${desc}</p>
          </article>`
    })
    .join('\n')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Jadwal-In!',
    alternateName: ['Jadwal-In! Game', 'Game Anti-Prokrastinasi Jadwal-In'],
    disambiguatingDescription:
      'Game RPG kartu manajemen waktu & anti-prokrastinasi mahasiswa gratis di browser; bukan aplikasi booking jadwal bisnis.',
    description:
      'Game deckbuilding roguelike RPG mahasiswa gratis di browser untuk melatih manajemen waktu, menguasai 58 teknik belajar berbasis psikologi, dan mengatasi prokrastinasi sebelum burnout.',
    url: `${SITE_URL}/id/`,
    mainEntityOfPage: `${SITE_URL}/id/`,
    image: OG_IMAGE,
    inLanguage: 'id',
    gamePlatform: 'Web Browser',
    applicationCategory: 'Game',
    isAccessibleForFree: true,
    sameAs: GITHUB_REPOS,
  }

  const bodyHtml = `
        <span class="badge">Gratis di Browser · Tanpa Instalasi · 6 Bahasa</span>
        <h1>Jadwal-In! — Game RPG Kartu Mahasiswa Anti-Prokrastinasi</h1>
        <p class="lead">
          Selamat datang di <strong>Jadwal-In!</strong> (<code>jadwalin.xyz</code>), game strategi kartu (<em>deckbuilding roguelike</em>) bertema kehidupan kuliah.
          Atur Energi, Joy, dan Stres selama 16 hari semester, kombinasikan <strong>${techniqueCount} kartu teknik belajar berbasis bukti ilmiah</strong>, dan tuntaskan tugas akhirmu sebelum <em>burnout</em>!
        </p>
        <div class="cta-row">
          <a class="cta-primary" href="/">Mainkan Jadwal-In! Sekarang</a>
          <a class="cta-secondary" href="/techniques/">Lihat Semua ${techniqueCount} Teknik Belajar</a>
          <a class="cta-secondary" href="/about/">Pelajari Analitik MAPS-15</a>
        </div>

        <h2>Kenapa Jadwal-In! Dibuat untuk Mahasiswa?</h2>
        <div class="grid">
          <div class="card">
            <h3>${techniqueCount} Teknik Belajar Dunia Nyata</h3>
            <p>Pelajari cara kerja <em>Pomodoro Technique</em>, <em>Feynman Technique</em>, <em>Active Recall</em>, <em>Task Chunking</em>, hingga <em>WOOP Framework</em> langsung lewat keputusan taktis di meja belajar.</p>
          </div>
          <div class="card">
            <h3>Hadapi Jebakan Pikiran (Logical Fallacy)</h3>
            <p>Saat stres menumpuk di malam hari, kartu rasionalisasi seperti <em>Ad Hominem</em>, <em>Straw Man</em>, dan <em>Survivorship Bias</em> menyusup ke deck dan menguji ketahanan fokusmu.</p>
          </div>
          <div class="card">
            <h3>Rapor &amp; Profil Prokrastinasi MAPS-15</h3>
            <p>Di akhir semester, dapatkan transkrip IPK beserta peta kebiasaan belajarmu: apakah kamu tipe <em>Strategic Student</em>, <em>Hesitant Procrastinator</em>, <em>Deadliner</em>, atau <em>Task Swapper</em>.</p>
          </div>
        </div>

        <h2>Kenali Karakter Mahasiswa Reguler</h2>
        <p>Total tersedia <strong>12 karakter mahasiswa</strong> (6 Reguler + 6 Expert) dengan jadwal kuliah, sifat unik, dan cerita visual novel tersendiri:</p>
        <div class="grid">
${characterCards}
        </div>

        <h2>Pertanyaan yang Sering Diajukan</h2>
        <div class="faq-item">
          <h3>Apakah Jadwal-In! gratis dan bisa dimainkan di HP maupun laptop?</h3>
          <p>Ya, 100% gratis dan berjalan langsung di semua browser modern (Chrome, Safari, Edge, Firefox, Brave, Opera) tanpa perlu mengunduh aplikasi.</p>
        </div>
        <div class="faq-item">
          <h3>Apakah Jadwal-In! cocok untuk non-gamer?</h3>
          <p>Sangat cocok. Seluruh kartu, panduan interaktif, dan istilah di dalam game dirancang ramah mahasiswa usia 17–25 tahun tanpa jargon game yang rumit.</p>
        </div>
        <div class="faq-item">
          <h3>Apakah jadwalin.xyz sama dengan aplikasi booking jadwal bisnis?</h3>
          <p>Bukan. <strong>Jadwal-In! (jadwalin.xyz)</strong> adalah game edukasi &amp; RPG kartu manajemen waktu mahasiswa, tidak berafiliasi dengan layanan booking komersial.</p>
        </div>`

  return renderShell({
    lang: 'id',
    title: 'Jadwal-In! — Game RPG Kartu Mahasiswa & Anti-Prokrastinasi Gratis di Browser',
    description:
      'Mainkan Jadwal-In! gratis di browser. Game manajemen waktu mahasiswa dengan 58 teknik belajar ilmiah (Pomodoro, Feynman, Active Recall), 12 karakter, dan analisis prokrastinasi MAPS-15.',
    canonicalPath: '/id/',
    activeNav: 'id',
    hreflangs: [
      { lang: 'x-default', href: `${SITE_URL}/` },
      { lang: 'en', href: `${SITE_URL}/` },
      { lang: 'id', href: `${SITE_URL}/id/` },
    ],
    jsonLd,
    bodyHtml,
  })
}

function buildTechniquesPage(techniques: TechniqueJson[], realita: TechniqueRealitaJson[]): string {
  const realitaById = new Map<string, TechniqueRealitaJson>()
  for (const item of realita) {
    realitaById.set(item.id, item)
  }

  const cardsHtml = techniques
    .map((tech) => {
      const r = realitaById.get(tech.id)
      const name = escapeHtml(sanitizePublicText(tech.name))
      const category = escapeHtml(sanitizePublicText(r?.category || 'Teknik Belajar'))
      const citationParts = [r?.creator, r?.originYear, r?.sourceBookOrPaper]
        .map((s) => sanitizePublicText(s))
        .filter(Boolean)
      const citation = citationParts.length > 0 ? escapeHtml(citationParts.join(' · ')) : ''
      const definition = escapeHtml(sanitizePublicText(r?.realDefinition || tech.description))
      const practice = escapeHtml(sanitizePublicText(r?.practicalApplication))

      return `          <article class="card">
            <div class="meta">${category}</div>
            <h3>${name}</h3>
            ${citation ? `<p class="meta">${citation}</p>` : ''}
            <p>${definition}</p>
            ${practice ? `<p><strong>Contoh Praktik:</strong> ${practice}</p>` : ''}
          </article>`
    })
    .join('\n')

  const itemListElements = techniques.map((tech, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: sanitizePublicText(tech.name),
    description: sanitizePublicText(realitaById.get(tech.id)?.realDefinition || tech.description),
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${techniques.length} Evidence-Based Study Techniques in Jadwal-In!`,
    description:
      'Complete catalog of evidence-based study techniques, cognitive psychology methods, and anti-procrastination habits playable as cards in Jadwal-In!.',
    url: `${SITE_URL}/techniques/`,
    numberOfItems: techniques.length,
    itemListElement: itemListElements,
  }

  const bodyHtml = `
        <span class="badge">Ensiklopedia Teknik Belajar · ${techniques.length} Metode Ilmiah</span>
        <h1>Daftar ${techniques.length} Teknik Belajar Berbasis Bukti di Jadwal-In!</h1>
        <p class="lead">
          Setiap kartu di game <strong>Jadwal-In!</strong> diadaptasi dari riset psikologi kognitif, manajemen waktu, dan regulasi diri nyata.
          Pelajari definisi, rujukan ilmiah, dan contoh penerapannya di kehidupan kuliah—lalu praktikkan langsung di dalam game!
        </p>
        <div class="cta-row">
          <a class="cta-primary" href="/">Coba Kartu Ini di Jadwal-In!</a>
          <a class="cta-secondary" href="/id/">Ringkasan Game (ID)</a>
        </div>

        <h2>Katalog Lengkap ${techniques.length} Teknik Belajar</h2>
        <div class="grid">
${cardsHtml}
        </div>`

  return renderShell({
    lang: 'id',
    title: `${techniques.length} Teknik Belajar Efektif Berbasis Bukti — Ensiklopedia Jadwal-In!`,
    description: `Pelajari ${techniques.length} teknik belajar efektif untuk mahasiswa seperti Pomodoro Technique, Feynman Technique, Active Recall, Task Chunking, dan WOOP lengkap dengan rujukan ilmiah di Jadwal-In!.`,
    canonicalPath: '/techniques/',
    activeNav: 'techniques',
    jsonLd,
    bodyHtml,
  })
}

function buildAboutPage(techniqueCount: number): string {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About Jadwal-In! — Serious Educational Game & MAPS-15 Analytics',
        url: `${SITE_URL}/about/`,
        description:
          'Learn how Jadwal-In! combines deckbuilding roguelike mechanics, 58 study techniques, logical fallacies, and MAPS-15 behavioral analytics for student time management and research.',
        mainEntity: {
          '@type': 'VideoGame',
          name: 'Jadwal-In!',
          url: `${SITE_URL}/`,
          sameAs: GITHUB_REPOS,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How does MAPS-15 work inside Jadwal-In!?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Jadwal-In! evaluates three self-regulation dimensions (Task Initiation, Time & Workload Management, and Focus Persistence) alongside decision latency telemetry to classify each run into one of four procrastination archetypes: Strategic Student, Hesitant Procrastinator, Deadliner, or Task Swapper.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which languages does Jadwal-In! support?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Jadwal-In! supports 6 locale options: Indonesian, English, English Slang, Simplified Chinese, Japanese, and Mexican Spanish.',
            },
          },
        ],
      },
    ],
  }

  const bodyHtml = `
        <span class="badge">Serious Educational Game · Psychology &amp; HCI</span>
        <h1>About Jadwal-In! &amp; MAPS-15 Behavioral Analytics</h1>
        <p class="lead">
          <strong>Jadwal-In!</strong> (<code>jadwalin.xyz</code>) is a free-to-play college survival deckbuilding roguelike RPG built as an experiential time-management and anti-procrastination training game for university students, educators, and psychology researchers.
        </p>
        <div class="cta-row">
          <a class="cta-primary" href="/">Play Jadwal-In! Free</a>
          <a class="cta-secondary" href="/techniques/">Browse ${techniqueCount} Study Techniques</a>
          <a class="cta-secondary" href="/id/">Baca dalam Bahasa Indonesia</a>
        </div>

        <h2>Core Design Pillars</h2>
        <div class="grid">
          <div class="card">
            <h3>16-Day Semester Loop</h3>
            <p>Navigate 4 chapters across 16 daily cycles (Morning, Afternoon, Evening, Night) while balancing Energy, Joy, Stress, Course Understanding, and Task Progress.</p>
          </div>
          <div class="card">
            <h3>5 Logical Fallacy Traps</h3>
            <p>High stress and late-night cramming invite cognitive traps—<em>Ad Hominem</em>, <em>Straw Man</em>, <em>Survivorship Bias</em>, <em>Appeal to Authority</em>, and <em>False Dilemma</em>—into your deck.</p>
          </div>
          <div class="card">
            <h3>Deterministic Engine &amp; 10 Endings</h3>
            <p>Powered by seeded RNG, 12 playable characters (6 Regular + 6 Expert), and 10 branching semester outcomes ranging from academic honors to burnout or apathy.</p>
          </div>
        </div>

        <h2>MAPS-15 Self-Regulation &amp; Procrastination Archetypes</h2>
        <p>
          Rather than relying on self-report questionnaires alone, Jadwal-In! measures in-game behavioral patterns across three dimensions—<strong>Task Initiation</strong>, <strong>Time &amp; Workload Management</strong>, and <strong>Focus Persistence</strong>—plus decision latency telemetry to classify each playthrough into one of four archetypes:
        </p>
        <div class="grid">
          <div class="card">
            <h3>Strategic Student</h3>
            <p>Balanced pacing, proactive task initiation, healthy recovery rhythm, and low late-night cramming.</p>
          </div>
          <div class="card">
            <h3>Hesitant Procrastinator</h3>
            <p>Delayed task starts and high deliberation latency driven by task aversion or perfectionism.</p>
          </div>
          <div class="card">
            <h3>Deadliner</h3>
            <p>Heavy reliance on last-minute pressure, night phases, and high-stress crunch runs.</p>
          </div>
          <div class="card">
            <h3>Task Swapper</h3>
            <p>Frequent context switching across assignments, accumulating mental burden before finishing active tasks.</p>
          </div>
        </div>

        <h2>Official Project Links</h2>
        <p>
          Jadwal-In! is developed openly for educational and serious-game purposes. Official repositories:
          <a href="https://github.com/itspallyourfren/JadwalIn" rel="noopener noreferrer">github.com/itspallyourfren/JadwalIn</a> and
          <a href="https://github.com/itspallyourfren/jadwalin-app" rel="noopener noreferrer">github.com/itspallyourfren/jadwalin-app</a>.
        </p>`

  return renderShell({
    lang: 'en',
    title: 'About Jadwal-In! — Serious Educational Game, MAPS-15 & Research',
    description:
      'Discover how Jadwal-In! combines deckbuilding roguelike gameplay, 58 study techniques, logical fallacies, and MAPS-15 behavioral analytics to help students beat procrastination.',
    canonicalPath: '/about/',
    activeNav: 'about',
    jsonLd,
    bodyHtml,
  })
}

function updateSitemapLastmod(distSitemapPath: string): void {
  if (!fs.existsSync(distSitemapPath)) return
  const today = new Date().toISOString().slice(0, 10)
  const raw = fs.readFileSync(distSitemapPath, 'utf-8')
  const updated = raw.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${today}</lastmod>`)
  fs.writeFileSync(distSitemapPath, updated, 'utf-8')
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Build output directory not found: ${DIST_DIR}. Run vite build first.`)
  }

  const techniques = readJson<TechniqueJson[]>(path.join(DATA_DIR, 'teknik.json'))
  const realita = readJson<TechniqueRealitaJson[]>(path.join(DATA_DIR, 'teknik_realita.json'))
  const characters = readJson<CharacterJson[]>(path.join(DATA_DIR, 'karakter.json'))

  writeFileEnsureDir(path.join(DIST_DIR, 'id', 'index.html'), buildIndonesianPage(characters, techniques.length))
  writeFileEnsureDir(path.join(DIST_DIR, 'techniques', 'index.html'), buildTechniquesPage(techniques, realita))
  writeFileEnsureDir(path.join(DIST_DIR, 'about', 'index.html'), buildAboutPage(techniques.length))
  updateSitemapLastmod(path.join(DIST_DIR, 'sitemap.xml'))

  console.log(
    `[generate-seo-pages] Generated /id/, /techniques/ (${techniques.length} cards), /about/, and updated sitemap lastmod.`
  )
}

main()
