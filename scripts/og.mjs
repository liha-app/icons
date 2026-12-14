// OG 画像（1200×630）と apple-touch-icon を作り直す。先に `pnpm build` してから流す。
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const port = 4331
const server = spawn('pnpm', ['exec', 'astro', 'preview', '--port', String(port)], { stdio: 'ignore' })
const base = `http://localhost:${port}`
for (let i = 0; i < 50; i++) {
  try {
    await fetch(base)
    break
  } catch {
    await new Promise((r) => setTimeout(r, 200))
  }
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const lang of ['ja', 'en']) {
    await page.goto(`${base}/og/${lang}/`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.og-card').screenshot({ path: `public/og/${lang}.png` })
  }
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } })
  await icon.goto(`${base}/og/ja/`)
  await icon.setContent(
    `<body style="margin:0;background:#f6f5f7;display:grid;place-items:center;width:180px;height:180px"><img src="${base}/favicon.svg" width="120" height="120"></body>`
  )
  await icon.screenshot({ path: 'public/apple-touch-icon.png' })
} finally {
  await browser.close()
  server.kill()
}
