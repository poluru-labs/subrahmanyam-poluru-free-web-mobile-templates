#!/usr/bin/env node
/** Full-page PNG per template under assets/images/ (tailwind-{slug}-full-page.png). */
import { mkdir } from 'node:fs/promises'
import http from 'node:http'
import { createReadStream, existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TAILWIND_ROOT = path.resolve(__dirname, '..')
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
  const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? 8774)
  return { only, port }
}

function listTemplateSlugs() {
  return [...new Set(
    readdirSync(TAILWIND_ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== 'assets' && d.name !== 'scripts')
      .map((d) => d.name)
      .filter((name) => existsSync(path.join(TAILWIND_ROOT, name, 'index.html'))),
  )].sort()
}

function startStaticServer(port) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url?.split('?')[0] ?? '/')
    let rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '')
    let filePath = path.join(TAILWIND_ROOT, rel)
    if (existsSync(filePath) && !path.extname(filePath)) {
      filePath = path.join(filePath, 'index.html')
    }
    if (!filePath.startsWith(TAILWIND_ROOT) || !existsSync(filePath)) {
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
  .js [class*="reveal"], [class*="-reveal"] {
    opacity: 1 !important;
    transform: none !important;
    visibility: visible !important;
  }
`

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
    document.querySelectorAll('[class*="reveal"]').forEach((el) => {
      el.classList.add('is-in', 'is-visible', 'revealed', 'in-view')
    })
    const step = Math.max(window.innerHeight * 0.85, 360)
    const max = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
    for (let y = 0; y <= max; y += step) {
      window.scrollTo(0, y)
      await sleep(120)
    }
    window.scrollTo(0, max)
    await sleep(250)
    window.scrollTo(0, 0)
    await sleep(150)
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

  for (const slug of slugs) {
    const outDir = path.join(TAILWIND_ROOT, slug, 'assets', 'images')
    await mkdir(outDir, { recursive: true })
    const filename = `tailwind-${slug}-full-page.png`
    const outPath = path.join(outDir, filename)
    const legacy = path.join(outDir, `bootstrap-${slug}-full-page.png`)
    if (existsSync(legacy)) {
      await import('node:fs/promises').then((fs) => fs.unlink(legacy))
    }
    const url = `http://127.0.0.1:${port}/${slug}/`
    const page = await context.newPage()
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 120_000 })
      try {
        await page.waitForLoadState('networkidle', { timeout: 25_000 })
      } catch {
        /* ignore */
      }
      await stabilizePage(page)
      await page.screenshot({ path: outPath, fullPage: true, type: 'png', animations: 'disabled' })
      console.log('OK', slug)
    } catch (err) {
      console.error('FAIL', slug, err)
      process.exitCode = 1
    } finally {
      await page.close()
    }
  }

  await browser.close()
  server.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})