// Layout check for a running Slidev dev server.
// Usage (from the repository root, with `npm run dev` running):
//   node .claude/skills/iansseijelly-slides/check-layout.mjs [base-url] [slide-count]
// Reports, per slide: code or traces that scroll or wrap, content taller than the
// slide, and elements that stick out past the side margins. Prints nothing else.
import { chromium } from 'playwright-chromium'

const base = (process.argv[2] || 'http://localhost:3030').replace(/\/$/, '')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
const errors = new Set()
page.on('console', m => { if (m.type() === 'error' && !/FloatingVue/.test(m.text())) errors.add(m.text().slice(0, 160)) })

await page.goto(`${base}/1?print`, { waitUntil: 'networkidle' })
const total = Number(process.argv[3]) || await page.evaluate(() => Number(document.querySelector('[data-slide-count]')?.dataset.slideCount || 0))
if (!total) { console.error('Could not read the slide count; pass it as the second argument.'); process.exit(2) }

let problems = 0
for (let n = 1; n <= total; n++) {
  await page.goto(`${base}/${n}?print`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  const found = await page.evaluate(async () => {
    await document.fonts.ready
    const out = []
    const main = document.querySelector('.slidev-layout .deck-content')
    if (main) {
      if (main.scrollHeight > main.clientHeight + 1) out.push(`content is ${main.scrollHeight - main.clientHeight}px taller than the slide`)
      const box = main.getBoundingClientRect()
      for (const el of main.querySelectorAll('*')) {
        if (el.matches('h1')) continue // headings are shifted left by 0.05em on purpose
        const r = el.getBoundingClientRect()
        if (r.width && (r.right > box.right + 1 || r.left < box.left - 1)) { out.push(`<${el.tagName.toLowerCase()}> sticks out past the side margin`); break }
      }
    }
    const range = document.createRange()
    for (const pre of document.querySelectorAll('.slidev-layout pre')) {
      if (!pre.offsetParent) continue
      if (pre.scrollWidth > pre.clientWidth) out.push('a code or trace panel scrolls')
      const lines = pre.querySelectorAll('.line')
      for (const l of lines) {
        range.selectNodeContents(l)
        if (new Set([...range.getClientRects()].map(r => Math.round(r.top))).size > 1) out.push(`code line wraps: ${l.textContent.trim()}`)
      }
      if (!lines.length) {
        range.selectNodeContents(pre)
        if (new Set([...range.getClientRects()].map(r => Math.round(r.top))).size > pre.textContent.split('\n').length) out.push('a trace line wraps')
      }
    }
    return out
  })
  if (found.length) { problems++; console.log(`slide ${n}: ${found.join('; ')}`) }
}
if (errors.size) console.log('console errors:\n  ' + [...errors].join('\n  '))
console.log(problems ? `${problems} of ${total} slides need attention` : `all ${total} slides pass`)
await browser.close()
process.exit(problems || errors.size ? 1 : 0)
