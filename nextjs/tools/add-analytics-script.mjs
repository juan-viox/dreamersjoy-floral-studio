#!/usr/bin/env node
/**
 * Put the Vercel Web Analytics script into every public HTML page.
 *
 * The public site is hand-written HTML in public/cinematic, not React, so
 * the @vercel/analytics component has nothing to mount into. The hosted
 * script tag is the supported route for a static site: Vercel serves
 * /_vercel/insights/script.js on the deployment itself, so there is no
 * third-party request and nothing to configure at runtime.
 *
 * Idempotent. Run it again after adding a page and only the new page is
 * touched. It is wired into prebuild, so a new page cannot ship
 * uninstrumented by anyone forgetting this step.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('../public/cinematic/', import.meta.url).pathname
const MARKER = '/_vercel/insights/script.js'
const TAG = `<script defer src="${MARKER}"></script>`

function htmlFiles(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...htmlFiles(full))
    else if (entry.endsWith('.html')) out.push(full)
  }
  return out
}

let added = 0
let already = 0
const skipped = []

for (const file of htmlFiles(ROOT)) {
  const name = relative(ROOT, file)
  const html = readFileSync(file, 'utf8')

  if (html.includes(MARKER)) {
    already++
    continue
  }

  // Anchor on the closing head tag. A page without one is left alone and
  // reported rather than guessed at, so a malformed page fails loudly
  // instead of silently going uninstrumented.
  const close = html.lastIndexOf('</head>')
  if (close === -1) {
    skipped.push(name)
    continue
  }

  const updated = html.slice(0, close) + TAG + '\n' + html.slice(close)
  writeFileSync(file, updated)
  added++
}

console.log(
  `[analytics] ${added} page(s) instrumented, ${already} already had it.`
)

if (skipped.length) {
  console.error(
    `[analytics] No </head> in: ${skipped.join(', ')} — these pages will ` +
      `record nothing. Fix the markup or instrument them by hand.`
  )
  process.exit(1)
}
