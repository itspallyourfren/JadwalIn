// scripts/convert-doc-to-html.js
import fs from 'fs';
import path from 'path';

const mdPath = path.resolve('d:/JadwalIn/docs/PANDUAN_LENGKAP_JADWALIN_MASTER.md');
const htmlPath = path.resolve('d:/JadwalIn/docs/PANDUAN_LENGKAP_JADWALIN_MASTER.html');

const md = fs.readFileSync(mdPath, 'utf8');

function simpleMarkdownToHtml(markdown) {
  const lines = markdown.split('\n');
  let inTable = false;
  let inList = false;
  let inCode = false;
  let html = [];

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Fenced code blocks
    if (line.startsWith('```')) {
      if (inCode) {
        html.push('</code></pre>');
        inCode = false;
      } else {
        if (inList) { html.push('</ul>'); inList = false; }
        if (inTable) { html.push('</tbody></table>'); inTable = false; }
        const lang = line.slice(3).trim();
        html.push(`<pre><code class="language-${lang}">`);
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      html.push(escapeHtml(line));
      continue;
    }

    // Tables
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      if (inList) { html.push('</ul>'); inList = false; }
      const cells = line.split('|').slice(1, -1).map(c => c.trim());
      // Check if separator line
      if (cells.every(c => /^:?-+:?$/.test(c))) {
        continue;
      }
      if (!inTable) {
        html.push('<table class="academic-table"><thead><tr>');
        cells.forEach(c => html.push(`<th>${parseInline(c)}</th>`));
        html.push('</tr></thead><tbody>');
        inTable = true;
      } else {
        html.push('<tr>');
        cells.forEach(c => html.push(`<td>${parseInline(c)}</td>`));
        html.push('</tr>');
      }
      continue;
    } else if (inTable) {
      html.push('</tbody></table>');
      inTable = false;
    }

    // Unordered lists
    if (/^\s*[-*]\s+/.test(line)) {
      if (!inList) {
        html.push('<ul class="academic-list">');
        inList = true;
      }
      const content = line.replace(/^\s*[-*]\s+/, '');
      html.push(`<li>${parseInline(content)}</li>`);
      continue;
    } else if (inList && !/^\s*[-*]\s+/.test(line) && line.trim() !== '') {
      // Check if nested item or end
      if (/^\s{2,}[-*]\s+/.test(line)) {
        const content = line.replace(/^\s+[-*]\s+/, '');
        html.push(`<li style="margin-left: 20px;">${parseInline(content)}</li>`);
        continue;
      } else {
        html.push('</ul>');
        inList = false;
      }
    } else if (inList && line.trim() === '') {
      html.push('</ul>');
      inList = false;
    }

    // Headings
    if (line.startsWith('# ')) {
      html.push(`<h1 class="h1-title">${parseInline(line.slice(2))}</h1>`);
      continue;
    }
    if (line.startsWith('## ')) {
      html.push(`<h2 class="h2-subtitle">${parseInline(line.slice(3))}</h2>`);
      continue;
    }
    if (line.startsWith('### ')) {
      html.push(`<h3 class="h3-section">${parseInline(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith('#### ')) {
      html.push(`<h4 class="h4-subsection">${parseInline(line.slice(5))}</h4>`);
      continue;
    }

    // Horizontal Rule
    if (/^---$/.test(line.trim())) {
      html.push('<hr class="divider">');
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      continue;
    }

    // Blockquotes
    if (line.startsWith('> ')) {
      html.push(`<blockquote class="academic-quote">${parseInline(line.slice(2))}</blockquote>`);
      continue;
    }

    // Regular paragraph
    html.push(`<p class="academic-p">${parseInline(line)}</p>`);
  }

  if (inTable) html.push('</tbody></table>');
  if (inList) html.push('</ul>');
  if (inCode) html.push('</code></pre>');

  return html.join('\n');
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseInline(str) {
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\[TANGKAPAN LAYAR: (.*?)\]/g, '<div class="ss-callout">📸 <strong>TANGKAPAN LAYAR:</strong> $1</div>');
}

const bodyHtml = simpleMarkdownToHtml(md);

const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Buku Panduan Lengkap Jadwal-In! — Master Guide A to Z</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-desk: #2C1E14;
      --paper-cream: #FAF6EE;
      --paper-warm: #F4ECE1;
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
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg-desk);
      color: var(--coffee-dark);
      padding: 40px 20px;
      line-height: 1.65;
      display: flex;
      justify-content: center;
    }

    .doc-container {
      max-width: 900px;
      width: 100%;
      background: var(--paper-cream);
      border: 2px solid var(--line-solid);
      border-radius: 12px;
      padding: 60px 70px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
    }

    .h1-title {
      font-size: 30px;
      font-weight: 900;
      color: var(--coffee-dark);
      margin-bottom: 8px;
      letter-spacing: -0.02em;
    }

    .h2-subtitle {
      font-size: 16px;
      font-weight: 600;
      color: var(--accent-gold);
      margin-bottom: 24px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .h3-section {
      font-size: 21px;
      font-weight: 800;
      color: var(--coffee-dark);
      margin-top: 40px;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--line-solid);
    }

    .h4-subsection {
      font-size: 16px;
      font-weight: 800;
      color: var(--coffee-roast);
      margin-top: 24px;
      margin-bottom: 10px;
    }

    .academic-p {
      font-size: 14.5px;
      color: #3D2614;
      margin-bottom: 14px;
      text-align: justify;
    }

    .divider {
      border: none;
      height: 2px;
      background: var(--line-solid);
      margin: 35px 0;
    }

    .academic-list {
      margin-left: 20px;
      margin-bottom: 16px;
      font-size: 14px;
      color: #3D2614;
    }

    .academic-list li {
      margin-bottom: 6px;
    }

    .academic-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0 24px 0;
      font-size: 13.5px;
      background: #FFFFFF;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--line-solid);
    }

    .academic-table th {
      background: #EFE7DA;
      color: var(--coffee-dark);
      font-weight: 800;
      padding: 10px 14px;
      text-align: left;
      border: 1px solid var(--line-solid);
    }

    .academic-table td {
      padding: 9px 14px;
      border: 1px solid var(--line-solid);
      color: #3D2614;
      vertical-align: top;
    }

    .academic-table tr:nth-child(even) td {
      background: #FAF6EE;
    }

    .inline-code {
      background: #EBE1D3;
      color: var(--coffee-dark);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: inherit;
      font-weight: 700;
      font-size: 13px;
    }

    pre {
      background: #23180F;
      color: #FAF6EE;
      padding: 18px 22px;
      border-radius: 8px;
      overflow-x: auto;
      font-size: 13px;
      margin: 20px 0;
      border: 1px solid #3D2614;
    }

    .ss-callout {
      background: #EFE7DA;
      border: 2px dashed #A68A70;
      border-radius: 8px;
      padding: 14px 18px;
      margin: 16px 0;
      font-size: 13.5px;
      color: #5C442E;
    }

    .print-bar {
      margin-bottom: 24px;
      display: flex;
      justify-content: flex-end;
    }

    .btn-print {
      background: var(--coffee-dark);
      color: #FAF6EE;
      border: 1px solid var(--coffee-roast);
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }

    .btn-print:hover {
      background: var(--accent-gold);
      color: #2C1E14;
    }

    @media print {
      body { background: #FFFFFF; padding: 0; }
      .doc-container { border: none; box-shadow: none; padding: 20px; }
      .print-bar { display: none; }
    }
  </style>
</head>
<body>
  <div class="doc-container">
    <div class="print-bar">
      <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan sebagai PDF</button>
    </div>
    ${bodyHtml}
  </div>
</body>
</html>
`;

fs.writeFileSync(htmlPath, fullHtml, 'utf8');
console.log(`Document HTML created at: ${htmlPath}`);
