#!/usr/bin/env node
/**
 * Serves web/bootstrap and saves a full-page PNG per template under assets/images/.
 * Usage: node scripts/capture-bootstrap-full-page-screenshots.mjs [--port=8765] [--only=slug]
 */
import { mkdir } from 'node:fs/promises'
import http from 'node:http'
import { createReadStream, existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'


const __dirname = path.dirname(fileURLToPath(import.meta.url))
const BOOTSTRAP_ROOT = path.resolve(__dirname, '..')
const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}

function parseArgs() {
  const only = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1]
  const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? 8765)
  return { only, port }
}

function listTemplateSlugs() {
  return [...new Set(
    readdirSync(BOOTSTRAP_ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== 'assets' && d.name !== 'scripts')
      .map((d) => d.name)
      .filter((name) => existsSync(path.join(BOOTSTRAP_ROOT, name, 'index.html'))),
  )].sort()
}

function startStaticServer(port) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url?.split('?')[0] ?? '/')
    let rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '')
    let filePath = path.join(BOOTSTRAP_ROOT, rel)
    if (existsSync(filePath) && !filePath.includes('.')) {
      filePath = path.join(filePath, 'index.html')
    }
    if (!filePath.startsWith(BOOTSTRAP_ROOT) || !existsSync(filePath)) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' })
    createReadStream(filePath).pipe(res)
  })
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve(server))
  })
}

const STABILIZE_CSS = `
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    transition-delay: 0s !important;
  }
  .js [class*="reveal"],
  [class*="-reveal"]:not(.toast):not(.modal) {
    opacity: 1 !important;
    transform: none !important;
    visibility: visible !important;
  }
  .js [class*="reveal"].is-in,
  [class*="-reveal"].is-in,
  [class*="-reveal"].is-visible,
  [class*="-reveal"].revealed,
  [class*="-reveal"].in-view {
    opacity: 1 !important;
    transform: none !important;
  }
`

/** Scroll the page, fire intersection observers, then freeze reveal/animation state. */
async function stabilizePage(page) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addStyleTag({ content: STABILIZE_CSS })

  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready
      } catch {
        /* ignore */
      }
    }

    const revealSelectors = [
      '[class*="-reveal"]',
      '[class*="reveal"]',
      '.aos-animate',
      '[data-aos]',
    ]
    const seen = new Set()
    const nodes = []
    for (const sel of revealSelectors) {
      document.querySelectorAll(sel).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el)
          nodes.push(el)
        }
      })
    }
    const stateClasses = ['is-in', 'is-visible', 'revealed', 'in-view', 'aos-animate']
    nodes.forEach((el) => {
      stateClasses.forEach((c) => el.classList.add(c))
      el.removeAttribute('data-aos')
    })

    const step = Math.max(window.innerHeight * 0.85, 360)
    const max = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
    )
    for (let y = 0; y <= max; y += step) {
      window.scrollTo(0, y)
      await sleep(120)
    }
    window.scrollTo(0, max)
    await sleep(250)
    window.scrollTo(0, 0)
    await sleep(150)

    nodes.forEach((el) => {
      stateClasses.forEach((c) => el.classList.add(c))
    })

    await Promise.all(
      [...document.images].map((img) => {
        if (img.complete) return Promise.resolve()
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
        })
      }),
    )
  })

  await page.waitForTimeout(400)
}

async function main() {
  const { only, port } = parseArgs()
  let slugs = listTemplateSlugs()
  if (only) slugs = slugs.filter((s) => s === only)
  if (!slugs.length) {
    console.error('No templates to capture')
    process.exit(1)
  }

  const server = await startStaticServer(port)
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  })

  const results = []
  for (const slug of slugs) {
    const outDir = path.join(BOOTSTRAP_ROOT, slug, 'assets', 'images')
    await mkdir(outDir, { recursive: true })
    const filename = `bootstrap-${slug}-full-page.png`
    const outPath = path.join(outDir, filename)
    const url = `http://127.0.0.1:${port}/${slug}/`

    const page = await context.newPage()
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 120_000 })
      try {
        await page.waitForLoadState('networkidle', { timeout: 25_000 })
      } catch {
        /* long-polling or fonts may never reach networkidle */
      }
      await stabilizePage(page)
      await page.screenshot({ path: outPath, fullPage: true, type: 'png', animations: 'disabled' })
      results.push({ slug, ok: true, path: outPath })
      console.log('OK', slug, '->', path.relative(BOOTSTRAP_ROOT, outPath))
    } catch (err) {
      results.push({ slug, ok: false, error: String(err) })
      console.error('FAIL', slug, err)
    } finally {
      await page.close()
    }
  }

  await browser.close()
  server.close()

  const failed = results.filter((r) => !r.ok)
  if (failed.length) {
    process.exitCode = 1
    console.error(`\n${failed.length} failed of ${results.length}`)
  } else {
    console.log(`\nCaptured ${results.length} full-page screenshots`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})