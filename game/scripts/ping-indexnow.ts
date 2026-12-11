/**
 * IndexNow auto-notification script for Jadwal-In! (jadwalin.xyz).
 * Pushes updated canonical URLs to api.indexnow.org (which distributes to
 * Bing, Edge, DuckDuckGo, Yahoo, Ecosia, Yandex, Seznam, Naver, Yep).
 *
 * Usage:
 *   cd game && npm run seo:ping
 *   cd game && npm run seo:ping -- --dry-run
 */

const HOST = 'jadwalin.xyz'
const INDEXNOW_KEY = 'a7f3c9e24b81d6059e4c2a1f8b7d3e60'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`
const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/id/`,
  `https://${HOST}/techniques/`,
  `https://${HOST}/about/`,
]

async function main(): Promise<void> {
  const isDryRun = process.argv.includes('--dry-run')
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  }

  if (isDryRun) {
    console.log('[IndexNow] Dry run payload:', JSON.stringify(payload, null, 2))
    return
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  if (response.ok || response.status === 202) {
    console.log(`[IndexNow] Accepted (${response.status}) for ${URL_LIST.length} URLs on ${HOST}.`)
    return
  }

  const body = await response.text().catch(() => '')
  throw new Error(`[IndexNow] Failed (${response.status}): ${body}`)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
