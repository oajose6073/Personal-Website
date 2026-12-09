// Records a smooth top-to-bottom scroll of a live site for the Work section.
//
//   npm run record:rgprado
//   (or) node scripts/record-site.mjs [url] [name]
//
// Writes public/work/<name>.mp4 (H.264, no audio, 960px wide, under 2 MB) and
// public/work/<name>.jpg (the poster: the first frame).
//
// Needs Google Chrome and ffmpeg. Set FFMPEG to ffmpeg's path if it is not on PATH.
//
// Playwright's built-in recordVideo writes low-bitrate VP8 that blurs small text, so
// instead the scroll is stepped frame by frame on a fixed 30 fps timeline and each
// frame is a screenshot. The motion is exactly even and the text stays sharp.

import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const url = process.argv[2] ?? 'https://rgpradoappliance.ca/'
const name = process.argv[3] ?? 'rgprado'
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg'
const outDir = resolve('public/work')
const FPS = 30
const SCROLL_SECONDS = 12
const HOLD_SECONDS = 0.8 // still frames at the top and the bottom
const WIDTH = 960
const MAX_BYTES = 2 * 1024 * 1024

const frames = mkdtempSync(join(tmpdir(), 'record-site-'))
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome' })
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })

// Walk down once so lazy images load and scroll reveals have run, then go back up.
const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
for (let y = 0; y <= height; y += 600) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y)
  await page.waitForTimeout(150)
}
await page.waitForLoadState('networkidle')
await page.waitForTimeout(3000)

// Hold the page still: stop timers (the slideshow) on its first slide, no transitions.
await page.evaluate(async () => {
  const last = setTimeout(() => {}, 0)
  for (let i = 0; i <= last; i++) { clearTimeout(i); clearInterval(i) }
  const style = document.createElement('style')
  style.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}'
  document.head.appendChild(style)
  const slides = [...document.querySelectorAll('#slideshow .slide')]
  slides.forEach((s, i) => s.classList.toggle('is-active', i === 0))
  document.querySelectorAll('#slideDots [role=tab]').forEach((d, i) => d.setAttribute('aria-selected', String(i === 0)))
  await Promise.all([...document.images].map((img) => img.decode().catch(() => {})))
  window.scrollTo({ top: 0, behavior: 'instant' })
})
await page.waitForTimeout(500)

// Ease in and out so the scroll starts and stops gently.
const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2
const hold = Math.round(HOLD_SECONDS * FPS)
const moving = SCROLL_SECONDS * FPS
const positions = [
  ...Array(hold).fill(0),
  ...Array.from({ length: moving + 1 }, (_, i) => Math.round(ease(i / moving) * height)),
  ...Array(hold).fill(height),
]
for (const [i, y] of positions.entries()) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y)
  await page.screenshot({ path: join(frames, `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 })
}
await browser.close()

// Encode, raising CRF until the file is under 2 MB.
const mp4 = join(outDir, `${name}.mp4`)
for (let crf = 24; crf <= 36; crf += 2) {
  execFileSync(ffmpeg, [
    '-v', 'error', '-y', '-framerate', String(FPS), '-i', join(frames, '%04d.jpg'),
    '-vf', `scale=${WIDTH}:-2:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf),
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4,
  ])
  const size = statSync(mp4).size
  console.log(`crf ${crf}: ${(size / 1024).toFixed(0)} KB`)
  if (size < MAX_BYTES) break
}
execFileSync(ffmpeg, [
  '-v', 'error', '-y', '-i', join(frames, '0000.jpg'),
  '-vf', `scale=${WIDTH}:-2:flags=lanczos`, '-q:v', '4', join(outDir, `${name}.jpg`),
])
rmSync(frames, { recursive: true, force: true })
console.log(`Wrote ${mp4} and ${name}.jpg (${positions.length} frames, ${(positions.length / FPS).toFixed(1)} s)`)
