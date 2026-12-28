#!/usr/bin/env node
/**
 * Prerender every route to static HTML after `vite build`, so crawlers and AI
 * answer engines that do not run JavaScript get the full page: title, meta,
 * canonical, JSON-LD and body text. The browser app still boots and takes over.
 *
 * Writes dist/<route>/index.html for each route, dist/404.html, dist/llms.txt,
 * dist/sitemap.xml and dist/indexnow-manifest.json (read by scripts/indexnow.mjs).
 */
import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SSR_OUT = join(ROOT, 'node_modules/.prerender')
const ORIGIN = 'https://www.trafficcontrolsupply.com'

const HEAD_RE = /<!--head:start-->[\s\S]*?<!--head:end-->/
const APP_RE = /<!--app:start-->[\s\S]*?<!--app:end-->/

async function main() {
  await rm(SSR_OUT, { recursive: true, force: true })
  await build({
    root: ROOT,
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: SSR_OUT, emptyOutDir: true },
  })
  const { render, routes, lastModified } = await import(pathToFileURL(join(SSR_OUT, 'entry-server.js')).href)

  const template = await readFile(join(DIST, 'index.html'), 'utf8')
  if (!HEAD_RE.test(template) || !APP_RE.test(template)) {
    throw new Error('index.html is missing the <!--head:start/end--> or <!--app:start/end--> markers')
  }

  const fill = (head, html) => template.replace(HEAD_RE, () => head).replace(APP_RE, () => html)
  const titleOf = (head) => head.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
  const pages = []
  /** [page, internal link] pairs, checked once every route is known. */
  const links = []
  /** url → hash of the rendered page (not the asset-hashed template), for IndexNow diffs. */
  const manifest = {}

  /** hash of each article photo → route, so no two articles share one. */
  const photos = new Map()

  for (const route of routes()) {
    const { html, head } = await render(route)
    if (!/<h1[\s>]/.test(html)) throw new Error(`Prerender: no <h1> on ${route}`)
    if (!html.includes('name="deliveryState"')) throw new Error(`Prerender: no quote form on ${route}`)
    if (route.startsWith('/blog/') && html.split('data-cta=').length !== 3) throw new Error(`Prerender: missing call to action on ${route}`)
    if (route.startsWith('/blog/')) {
      const src = html.match(/\/photos\/blog\/[\w-]+\.webp/)?.[0].replace('-640.webp', '.webp')
      if (!src) throw new Error(`Prerender: no article photo on ${route}`)
      const hash = createHash('sha1').update(await readFile(join(DIST, src))).digest('hex')
      await readFile(join(DIST, src.replace('.webp', '-640.webp')))
      if (photos.has(hash)) throw new Error(`Prerender: ${route} and ${photos.get(hash)} use the same photo`)
      photos.set(hash, route)
    }
    const price = findPrice(head + html)
    if (price) throw new Error(`Prerender: price on ${route} (we sell by quote only): "${price}"`)
    const claim = findClaim(head + html)
    if (claim) throw new Error(`Prerender: location or promise on ${route}: "${claim}"`)
    if (!head.includes('rel="canonical"')) throw new Error(`Prerender: no canonical on ${route}`)
    const file = route === '/' ? join(DIST, 'index.html') : join(DIST, route.slice(1), 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, fill(head, html))
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.push([route, href])
    pages.push({ route, title: titleOf(head).replace(/&amp;/g, '&') })
    manifest[ORIGIN + (route === '/' ? '/' : route)] = createHash('sha1').update(head + html).digest('hex')
  }

  const known = new Set(pages.map((p) => p.route))
  const dead = links.filter(([, href]) => !known.has(href) && !/\.\w+$/.test(href))
  if (dead.length) throw new Error(`Prerender: broken links\n${dead.map(([page, href]) => `  ${page} -> ${href}`).join('\n')}`)

  const notFound = await render('/__not-found__')
  await writeFile(join(DIST, '404.html'), fill(notFound.head, notFound.html))

  await writeFile(join(DIST, 'llms.txt'), llmsTxt(pages))
  await writeFile(join(DIST, 'indexnow-manifest.json'), JSON.stringify(manifest))
  await writeFile(join(DIST, 'sitemap.xml'), sitemapXml(pages.map((p) => p.route), lastModified()))
  console.log(`Prerendered ${pages.length} routes + 404.html + llms.txt + sitemap.xml + indexnow-manifest.json`)
}

/** Owner's rule: pages inform the buyer. No places, and no delivery or service promises. */
const CLAIMS = [
  /\b(NJ|NJDOT|NJTA|NYC|NYSDOT|PennDOT|TxDOT|FDOT|Caltrans|New Jersey|New York|Pennsylvania|Philadelphia|Florida|Texas|California|Newark|Jersey City|(Central|North|South) Jersey|Middlesex|Monmouth|Hunterdon|San Francisco|Turnpike|Garden State|Tri-?State)\b/,
  /\b(same[- ]day (delivery|shipping|pickup)|next[- ]day (delivery|shipping)|we (stock|deliver)|ships? same[- ]day|free (delivery|shipping)|we guarantee|nationwide)\b/i,
]
function findClaim(markup) {
  const text = markup.replace(/<(style|select)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  for (const re of CLAIMS) {
    const m = text.match(re)
    if (m) return text.slice(Math.max(0, m.index - 40), m.index + 60).trim()
  }
  return null
}

/** Dollar amounts are only allowed next to words such as "fine" or "insurance". Returns the first other one. */
function findPrice(markup) {
  const text = markup.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
  for (const m of text.matchAll(/\$\s?\d/g)) {
    const around = text.slice(Math.max(0, m.index - 160), m.index + 160)
    if (!/\b(fines?|fined|penalt(y|ies)|insurance|liability|threshold|citations?)\b/i.test(around)) {
      return text.slice(Math.max(0, m.index - 40), m.index + 40).trim()
    }
  }
  return null
}

/** Sitemap built from the same route list that was prerendered, so it can never drift. */
function sitemapXml(routes, lastmods) {
  const today = new Date().toISOString().slice(0, 10)
  const priority = (r) =>
    r === '/' ? '1.0'
    : /^\/(products|crowd-control-barricades|water-filled-barriers|traffic-cones-for-sale)$/.test(r) ? '0.9'
    : r.startsWith('/products/') || r.startsWith('/uses/') ? '0.8'
    : r.startsWith('/blog/') ? '0.6'
    : '0.7'
  const urls = routes.map(
    (r) =>
      `  <url>\n    <loc>${ORIGIN}${r}</loc>\n    <lastmod>${lastmods[r] || today}</lastmod>\n    <priority>${priority(r)}</priority>\n  </url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

/** https://llmstxt.org — a plain map of the site for AI answer engines. */
function llmsTxt(pages) {
  const section = (title, test) => {
    const items = pages.filter((p) => test(p.route))
    if (!items.length) return ''
    return `## ${title}\n\n${items.map((p) => `- [${p.title}](${ORIGIN}${p.route})`).join('\n')}\n`
  }
  return [
    '# Traffic Control Supply',
    '',
    '> Wholesale and retail supplier of traffic control and safety products: crowd control barricades, water-filled barriers, traffic cones, drums, delineators, Type I/II/III barricades, temporary fence, work zone and traffic signs, arrow boards, message signs, warning lights, safety vests, hard hats, parking lot products, flagger supplies and pavement marking. Prices are not published; request a quote. Contact: harold@trafficcontrolsupply.com',
    '',
    section('Product categories', (r) => !r.startsWith('/products/') && !r.startsWith('/blog') && !r.startsWith('/compare/') && !r.startsWith('/tools/') && !['/', '/about', '/contact', '/shipping-and-delivery', '/wholesale'].includes(r)),
    section('Products', (r) => r.startsWith('/products/')),
    section('Buying guides and comparisons', (r) => r.startsWith('/compare/')),
    section('Calculators', (r) => r.startsWith('/tools/')),
    section('Company', (r) => ['/', '/about', '/contact', '/shipping-and-delivery', '/wholesale'].includes(r)),
    section('Work zone guides', (r) => r.startsWith('/blog')),
  ]
    .filter(Boolean)
    .join('\n')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
