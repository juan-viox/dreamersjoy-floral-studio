#!/usr/bin/env node
/**
 * Stamp every image reference on the static marketing site with a short hash
 * of that image's own bytes, e.g.
 *
 *   assets/images/winter-softgarden-signature.webp
 *   assets/images/winter-softgarden-signature.webp?v=2f6b9c41
 *
 * WHY THIS EXISTS
 *
 * next.config.ts serves everything under /cinematic/assets/images/ with
 * `public, max-age=2592000, immutable`. `immutable` is a promise to the
 * browser that the bytes at this URL will never change, and it is honoured
 * literally: for thirty days the browser will not so much as ask whether
 * there is a newer copy. An ordinary reload does not clear it.
 *
 * That promise held only as long as nobody re-exported a photograph. The
 * filenames here are fixed and descriptive, not hashed, so regrading the
 * palette images in December 2026 replaced the bytes while leaving every URL
 * identical — and anyone who had visited the site in the preceding month kept
 * seeing the old photographs, with no way to tell. The images were live and
 * invisible at the same time.
 *
 * Appending the content hash as a query string restores the promise instead
 * of abandoning it. The cache key is the whole URL, query string included, so
 * new bytes mean a new URL, which the browser has never seen and therefore
 * fetches; unchanged bytes keep their URL and stay cached for the full thirty
 * days. The pages and stylesheet that carry these URLs are served with
 * max-age=0 and revalidated against their ETag, so a changed reference
 * reaches people on their next visit.
 *
 * Renaming the files per export would do the same job. It would also mean
 * every image on the site has a name like a build artifact, and that the
 * tooling, the journal posts and anything Sarah links to by hand all have to
 * agree on the new name. The query string keeps the names readable.
 *
 * RUNNING IT
 *
 *   node tools/stamp-image-versions.mjs
 *
 * It runs on every build via the `prebuild` script in package.json, so the
 * stamps cannot silently fall out of step with the images. It is idempotent:
 * a reference whose hash is already correct is left untouched, so a build on
 * an up-to-date checkout rewrites nothing and the commit stays clean. Commit
 * the result when you change an image, so what deploys is what is in git.
 *
 * A reference to an image that is not on disk is reported and left alone. It
 * is already broken, and failing the build over it would take the whole site
 * down to fix one missing photograph.
 */

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const SITE = resolve(HERE, '..', 'public', 'cinematic')
const IMAGE_DIR = join(SITE, 'assets', 'images')

/**
 * The site writes image URLs four ways, and they all have to end up carrying
 * the same hash: a preload link and the stylesheet background that follows it
 * must agree, or the browser treats them as two URLs and downloads the hero
 * photograph twice.
 *
 *   assets/images/x.webp                                  pages at the root
 *   ../assets/images/x.webp                               journal posts
 *   /cinematic/assets/images/x.webp                       absolute paths
 *   https://dreamersjoystudio.com/cinematic/assets/...    og:image, JSON-LD
 *
 * Group 2 is the filename, group 3 any stamp already there. Matching the
 * extension rather than any trailing characters keeps this off the directory
 * paths in assets/images/client-deliveries/README.txt and friends.
 */
const REFERENCE =
  /((?:\.\.\/)*assets\/images\/|\/cinematic\/assets\/images\/|https:\/\/dreamersjoystudio\.com\/cinematic\/assets\/images\/)([A-Za-z0-9._-]+\.(?:webp|avif|jpg|jpeg|png|gif|svg))(\?v=[0-9a-f]+)?/g

/** Files that carry image URLs. The images themselves are never rewritten. */
const CARRIES_IMAGE_URLS = (name) => name.endsWith('.html') || name === 'style.css'

const hashes = new Map()

/** First 8 hex of the file's SHA-256 — plenty to tell two exports apart. */
function versionOf(filename) {
  if (!hashes.has(filename)) {
    try {
      const bytes = readFileSync(join(IMAGE_DIR, filename))
      hashes.set(filename, createHash('sha256').update(bytes).digest('hex').slice(0, 8))
    } catch {
      hashes.set(filename, null)
    }
  }
  return hashes.get(filename)
}

/** Every .html and style.css under the site, skipping the assets tree. */
function carriers(dir) {
  const found = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'assets' || entry.name.startsWith('.')) continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) found.push(...carriers(path))
    else if (CARRIES_IMAGE_URLS(entry.name)) found.push(path)
  }
  return found
}

const missing = new Set()
let changedFiles = 0
let changedRefs = 0
let totalRefs = 0

for (const path of carriers(SITE)) {
  const before = readFileSync(path, 'utf8')
  let hits = 0

  const after = before.replace(REFERENCE, (whole, prefix, filename, stamp) => {
    totalRefs += 1
    const version = versionOf(filename)
    if (version === null) {
      missing.add(filename)
      return whole
    }
    const wanted = `${prefix}${filename}?v=${version}`
    if (wanted !== whole) hits += 1
    return wanted
  })

  if (hits > 0) {
    writeFileSync(path, after)
    changedFiles += 1
    changedRefs += hits
    console.log(`  ${relative(SITE, path)} — ${hits} reference${hits === 1 ? '' : 's'}`)
  }
}

console.log(
  changedRefs === 0
    ? `stamp-image-versions: ${totalRefs} image references already current`
    : `stamp-image-versions: restamped ${changedRefs} of ${totalRefs} references across ${changedFiles} file${changedFiles === 1 ? '' : 's'}`,
)

for (const filename of missing) {
  console.warn(`stamp-image-versions: WARNING no such image, left unstamped — ${filename}`)
}
