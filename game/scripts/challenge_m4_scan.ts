import fs from 'fs'
import path from 'path'

const dir = path.resolve('src/components')
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tsx') || f.endsWith('.ts'))

console.log('Total component files found:', files.length)

console.log('\n=== 1. FONT-MONO SCAN ===')
const monoMatches: Array<{ file: string; line: number; content: string }> = []
files.forEach((f) => {
  const content = fs.readFileSync(path.join(dir, f), 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    if (line.includes('font-mono')) {
      monoMatches.push({ file: f, line: idx + 1, content: line.trim() })
    }
  })
})
console.log('Total font-mono instances in src/components:', monoMatches.length)
monoMatches.forEach((m) => console.log(`  [${m.file}:${m.line}] ${m.content}`))

console.log('\n=== 2. RAW ALGEBRAIC FORMULAS SCAN ===')
const formulaMatches: Array<{ file: string; line: number; content: string }> = []
const formulaPatterns = [/min\s*\(/i, /max\s*\(/i, /\b0\.5\s*[×*]\s*Paham/i, /Peluang.*%/i]
files.forEach((f) => {
  if (f.endsWith('.test.ts') || f.endsWith('.test.tsx')) return
  const content = fs.readFileSync(path.join(dir, f), 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    const trimmed = line.trim()
    // Skip imports, Math.min, Math.max, standard comments
    if (trimmed.includes('Math.min') || trimmed.includes('Math.max') || trimmed.startsWith('//') || trimmed.startsWith('import')) {
      return
    }
    for (const pat of formulaPatterns) {
      if (pat.test(trimmed)) {
        formulaMatches.push({ file: f, line: idx + 1, content: trimmed })
        break
      }
    }
  })
})
console.log('Potential raw algebraic formula matches in UI components:', formulaMatches.length)
formulaMatches.forEach((m) => console.log(`  [${m.file}:${m.line}] ${m.content}`))

console.log('\n=== 3. CHR-10 IN PLAYER UI STRINGS SCAN ===')
const chr10Matches: Array<{ file: string; line: number; content: string }> = []
files.forEach((f) => {
  if (f.endsWith('.test.ts') || f.endsWith('.test.tsx')) return
  const content = fs.readFileSync(path.join(dir, f), 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    const trimmed = line.trim()
    if (trimmed.includes('CHR-10')) {
      // Check if it's code comparison vs player UI text
      if (trimmed.includes("=== 'CHR-10'") || trimmed.includes('=== "CHR-10"')) {
        return
      }
      chr10Matches.push({ file: f, line: idx + 1, content: trimmed })
    }
  })
})
console.log('CHR-10 in player UI strings:', chr10Matches.length)
chr10Matches.forEach((m) => console.log(`  [${m.file}:${m.line}] ${m.content}`))

console.log('\n=== 4. GAMER JARGON IN PLAYER UI (REROLL, BUFF, DEBUFF) SCAN ===')
const jargonMatches: Array<{ file: string; line: number; jargon: string; content: string }> = []
const jargonTerms = ['reroll', 'buff', 'debuff']
files.forEach((f) => {
  if (f.endsWith('.test.ts') || f.endsWith('.test.tsx')) return
  const content = fs.readFileSync(path.join(dir, f), 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    const trimmed = line.trim()
    // Skip comments, imports, types, CSS styles, and chemical buffers
    if (
      trimmed.startsWith('//') ||
      trimmed.startsWith('/*') ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('import') ||
      trimmed.includes('Phosphate-Buffered') ||
      trimmed.includes('Alkaline Buffer') ||
      trimmed.includes("type: 'BUFF'") ||
      trimmed.includes("type: 'DEBUFF'") ||
      trimmed.includes("'BUFF' | 'DEBUFF'") ||
      trimmed.includes("type === 'BUFF'")
    ) {
      return
    }
    const lower = trimmed.toLowerCase()
    for (const term of jargonTerms) {
      // Look for whole word or term in player text
      const wordRegex = new RegExp(`\\b${term}\\b`, 'i')
      if (wordRegex.test(trimmed)) {
        jargonMatches.push({ file: f, line: idx + 1, jargon: term, content: trimmed })
      }
    }
  })
})
console.log('Gamer jargon matches in player-facing UI lines:', jargonMatches.length)
jargonMatches.forEach((m) => console.log(`  [${m.file}:${m.line}] (${m.jargon}) ${m.content}`))

console.log('\n=== 5. M4 FILES LINE COUNT VERIFICATION (<= 750) ===')
const m4Files = [
  'CriticalConditionNoticeModal.tsx',
  'LecturerAssistanceModal.tsx',
  'SudokuDebugModal.tsx',
  'PiaReagentModal.tsx',
  'CourtModal.tsx',
  'PinnedTasksDocket.tsx',
  'CardInspectorPanel.tsx',
  'GameplayModals.tsx',
]
m4Files.forEach((f) => {
  const content = fs.readFileSync(path.join(dir, f), 'utf8')
  const count = content.split('\n').length
  console.log(`  ${f}: ${count} lines (<=750: ${count <= 750})`)
})
