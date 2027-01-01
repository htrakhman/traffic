import ProductGrid from '../catalog/ProductGrid'
import { CATEGORIES, getProduct, type Product } from '../../data/catalog'
import { COMPARISONS } from '../../data/comparisons'
import { USE_CASES } from '../../data/useCases'

/** Category tiles on the homepage, in priority order. Also feeds the homepage ItemList schema. */
export const HOME_CATEGORIES = CATEGORIES.map((c) => ({ name: c.name, path: c.path, blurb: c.description }))

const POPULAR = [
  'steel-crowd-control-barricade-8-5-ft',
  'steel-crowd-control-barricade-6-5-ft',
  'water-filled-barrier-42-inch',
  'water-filled-barrier-with-fence-panel',
  'traffic-cone-28-inch-reflective',
  'delineator-post-42-inch-with-base',
]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p))

function SectionHead({ eyebrow, title, id, children }: { eyebrow: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <>
      <p className="tcs-mono text-xs uppercase tracking-[0.14em] text-zone">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-tcsDisplay text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 max-w-3xl text-lg text-muted">{children}</p>}
    </>
  )
}

/** Photo alt text and the short line under each category name. Photos: /photos/categories/<path>.webp */
const TILES: Record<string, { line: string; alt: string }> = {
  '/crowd-control-barricades': { line: 'Steel bike rack barricades, 6.5 to 8.5 ft', alt: 'Steel crowd control barricades lined up on a city street' },
  '/water-filled-barriers': { line: 'Plastic barriers you fill on site', alt: 'Curved row of yellow plastic barriers on pavement' },
  '/traffic-cones-for-sale': { line: '12 to 36 in, plain or reflective', alt: 'Row of orange traffic cones along a road edge' },
  '/delineator-posts': { line: 'Portable and surface mount', alt: 'Row of red and white delineator posts on pavement' },
  '/temporary-fence-panels': { line: 'Chain link and plastic panels', alt: 'Temporary fence panels around a construction site' },
  '/barricades': { line: 'Road closures and lane closures', alt: 'Type III barricade with a road closed sign' },
  '/channelizing-drums': { line: 'Traffic barrels and vertical panels', alt: 'Orange and white traffic drums stored together' },
  '/work-zone-signs': { line: 'Roll-up, rigid and stands', alt: 'Orange road work ahead sign on a street' },
  '/arrow-boards': { line: 'Trailers, message boards, signals', alt: 'Truck-mounted arrow board closing a highway lane' },
  '/traffic-signs': { line: 'Stop, speed limit, parking, street name', alt: 'Red stop sign against a blue sky' },
  '/safety-signs': { line: 'Danger, no trespassing, exit, wet floor', alt: 'Private property no trespassing sign on a chain link fence' },
  '/safety-vests-and-ppe': { line: 'Vests, hard hats, gloves, rain gear', alt: 'Orange safety vests and blue helmets on hooks' },
  '/parking-lot-safety': { line: 'Speed bumps, wheel stops, bollards', alt: 'Black and yellow rubber speed bump' },
  '/barricade-lights': { line: 'Flashing and steady warning lights', alt: 'Amber barricade light glowing at night' },
  '/flagger-and-site-supplies': { line: 'Paddles, wands, tape, sandbags', alt: 'Flagger holding a stop paddle on a road' },
  '/tarps-and-sheeting': { line: 'Poly, mesh and canvas tarps, scaffold sheeting, debris netting', alt: 'Building wrapped in white and yellow scaffold netting' },
  '/rope-cable-and-tie-downs': { line: 'Ratchet straps, rope, aircraft cable, bungees, tarp clips', alt: 'Steel cable wound on a winch drum' },
  '/pavement-marking': { line: 'Paint, tape, stencils, markers', alt: 'Parking lot with fresh yellow stripes' },
}

function TilePhoto({ path, name, width, height }: { path: string; name: string; width: number; height: number }) {
  return (
    <img
      src={`/photos/categories${path}.webp`}
      alt={TILES[path]?.alt ?? name}
      width={width}
      height={height}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />
  )
}

export function ShopByCategory() {
  return (
    <section id="categories" aria-labelledby="categories-heading" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead eyebrow="Shop by category" title="Traffic and crowd control equipment for sale" id="categories-heading">
          Pick a category to compare types and sizes, then request a quote by the piece or by the truckload.
        </SectionHead>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {HOME_CATEGORIES.slice(0, 3).map((c, i) => (
            <li key={c.path} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}>
              <a href={c.path} className={`group relative block overflow-hidden rounded-xl sm:h-72 lg:h-80 ${i === 0 ? 'h-60' : 'h-48'}`}>
                <TilePhoto path={c.path} name={c.name} width={900} height={640} />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 block p-4 sm:p-6">
                  <h3 className="font-tcsDisplay text-lg font-bold leading-tight text-white sm:text-2xl">{c.name}</h3>
                  <span className={`mt-1 text-sm leading-snug text-white ${i === 0 ? 'block' : 'hidden sm:block'}`}>{TILES[c.path]?.line}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-12">
          {HOME_CATEGORIES.slice(3).map((c, i) => (
            <li key={c.path} className={i >= 12 ? 'lg:col-span-4' : 'lg:col-span-3'}>
              <a href={c.path} className="group block">
                <span className={`relative block aspect-[4/3] overflow-hidden rounded-xl ${i >= 12 ? 'lg:aspect-[16/9]' : ''}`}>
                  <TilePhoto path={c.path} name={c.name} width={680} height={560} />
                </span>
                <h3 className="mt-3 font-tcsDisplay text-base font-bold leading-snug text-ink group-hover:text-zone sm:text-lg">{c.name}</h3>
                <span className="mt-0.5 block text-sm leading-snug text-muted">{TILES[c.path]?.line}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <a
            href="/products"
            className="inline-block rounded-md border border-line px-6 py-3 font-semibold text-ink transition hover:border-ink"
          >
            Browse all products
          </a>
        </p>
      </div>
    </section>
  )
}

export function ShopByJob() {
  return (
    <section aria-labelledby="jobs-heading" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <SectionHead eyebrow="Shop by job" title="Equipment lists for common jobs" id="jobs-heading">
          Not sure what to order? Start from the job and we list what it takes.
        </SectionHead>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u) => (
            <li key={u.slug}>
              <a
                href={`/uses/${u.slug}`}
                className="block rounded-lg border border-line bg-surface px-5 py-4 font-semibold text-ink hover:border-zone hover:text-zone"
              >
                {u.h1} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PopularProducts() {
  return (
    <section aria-labelledby="popular-heading" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead eyebrow="Most requested" title="Popular products" id="popular-heading" />
        <div className="mt-10">
          <ProductGrid products={POPULAR} />
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  {
    title: 'Send your list',
    body: 'Tell us the items, quantities and delivery ZIP code, or the footage you need to cover. A rough list is fine.',
  },
  {
    title: 'We compare suppliers',
    body: 'We check manufacturers and distributors for the item, the quantity and freight to your site.',
  },
  {
    title: 'Get your quote',
    body: 'The quote covers the products and freight, and notes what you need on site for unloading.',
  },
]

const AUDIENCES = [
  'Event producers, festivals, stadiums and venues',
  'General, paving and utility contractors',
  'Towns, counties, police and public works',
  'Equipment rental companies and resellers',
  'Property managers, schools and parking operators',
  'Film, TV and production crews',
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHead eyebrow="How ordering works" title="How a quote request works" id="how-heading" />
          <ol className="mt-8 space-y-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="tcs-mono flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zone text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-tcsDisplay text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-tcsDisplay text-2xl font-bold text-ink">Who buys from us</h2>
          <ul className="mt-6 space-y-3">
            {AUDIENCES.map((a) => (
              <li key={a} className="flex items-start gap-3 text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zone" aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
          <a href="/wholesale" className="mt-6 inline-block font-semibold text-zone hover:underline">
            Wholesale and fleet accounts →
          </a>
        </div>
      </div>
    </section>
  )
}

const GUIDES = [
  { label: 'How many cones for a lane closure', href: '/blog/how-many-cones-for-lane-closure' },
  { label: 'Water-filled barrier buying guide', href: '/blog/water-filled-barriers-buying-guide' },
  { label: 'Type I vs Type II vs Type III barricades', href: '/blog/type-iii-barricade-vs-type-i-type-ii' },
  { label: 'MUTCD taper length formula', href: '/blog/mutcd-taper-length-formula' },
]

export function GuidesAndTools() {
  return (
    <section aria-labelledby="guides-heading" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead eyebrow="Plan the job" title="Calculators and buying guides" id="guides-heading">
          Free tools and plain-English guides for sizing a barricade line, laying out a lane closure and picking
          the right barrier.
        </SectionHead>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-tcsDisplay text-lg font-bold text-ink">Calculators</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="/tools/barricade-calculator" className="text-ink underline hover:text-zone">
                  Crowd control barricade calculator
                </a>
              </li>
              <li>
                <a href="/tools/cone-taper-calculator" className="text-ink underline hover:text-zone">
                  Cone taper and lane closure calculator
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-tcsDisplay text-lg font-bold text-ink">Comparisons</h3>
            <ul className="mt-3 space-y-2">
              {COMPARISONS.map((c) => (
                <li key={c.slug}>
                  <a href={`/compare/${c.slug}`} className="text-ink underline hover:text-zone">
                    {c.h1.charAt(0).toUpperCase() + c.h1.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-tcsDisplay text-lg font-bold text-ink">Popular guides</h3>
            <ul className="mt-3 space-y-2">
              {GUIDES.map((g) => (
                <li key={g.href}>
                  <a href={g.href} className="text-ink underline hover:text-zone">
                    {g.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/glossary" className="text-ink underline hover:text-zone">
                  Traffic control glossary
                </a>
              </li>
              <li>
                <a href="/blog" className="font-semibold text-zone hover:underline">
                  All guides →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

