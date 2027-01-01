import { SITE_CONTACT_EMAIL, SITE_NAME, SITE_PHONE, SITE_PHONE_HREF } from '../../config/site'

const PAGES = [
  { label: 'All products', href: '/products' },
  { label: 'Crowd control barricades', href: '/crowd-control-barricades' },
  { label: 'Water filled barriers', href: '/water-filled-barriers' },
  { label: 'Delineator posts', href: '/delineator-posts' },
  { label: 'Temporary fence panels', href: '/temporary-fence-panels' },
  { label: 'Traffic safety supplies', href: '/traffic-safety-supplies' },
  { label: 'Traffic cones for sale', href: '/traffic-cones-for-sale' },
  { label: 'Traffic control equipment', href: '/traffic-control-equipment' },
  { label: 'Traffic safety equipment', href: '/traffic-safety-equipment' },
  { label: 'Barricades', href: '/barricades' },
  { label: 'Arrow boards', href: '/arrow-boards' },
  { label: 'Channelizing drums', href: '/channelizing-drums' },
  { label: 'Work zone signs', href: '/work-zone-signs' },
  { label: 'Traffic signs', href: '/traffic-signs' },
  { label: 'Safety signs', href: '/safety-signs' },
  { label: 'Safety vests & PPE', href: '/safety-vests-and-ppe' },
  { label: 'Parking lot safety', href: '/parking-lot-safety' },
  { label: 'Pavement marking', href: '/pavement-marking' },
  { label: 'Tarps & sheeting', href: '/tarps-and-sheeting' },
  { label: 'Rope & tie-downs', href: '/rope-cable-and-tie-downs' },
]

const RESOURCES = [
  { label: 'Barricade calculator', href: '/tools/barricade-calculator' },
  { label: 'Cone taper calculator', href: '/tools/cone-taper-calculator' },
  { label: 'Water vs concrete barriers', href: '/compare/water-filled-vs-concrete-jersey-barriers' },
  { label: 'Steel vs plastic barricades', href: '/compare/steel-vs-plastic-crowd-control-barricades' },
  { label: '28 vs 36 inch cones', href: '/compare/28-vs-36-inch-traffic-cones' },
  { label: 'Glossary', href: '/glossary' },
  { label: 'Event crowd control', href: '/uses/event-crowd-control' },
  { label: 'Sidewalk closures', href: '/uses/sidewalk-and-street-closures' },
  { label: 'Blog', href: '/blog' },
]

const COMPANY = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Request a quote', href: '/request-quote' },
  { label: 'Wholesale', href: '/wholesale' },
  { label: 'Shipping and delivery', href: '/shipping-and-delivery' },
]

export default function BuyerFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <img src="/brand/tcs-logo.svg" alt={SITE_NAME} width={1762} height={390} loading="lazy" className="h-14 w-auto" />
            <div className="tcs-mono mt-3 text-sm text-muted">
              <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="block hover:text-ink">
                {SITE_CONTACT_EMAIL}
              </a>
              {SITE_PHONE && (
                <a href={SITE_PHONE_HREF} className="mt-1 block hover:text-ink">
                  {SITE_PHONE}
                </a>
              )}
            </div>
          </div>
          <nav aria-label="Product pages">
            <p className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">Shop by category</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="text-sm text-ink hover:text-zone">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {[
            { title: 'Resources', links: RESOURCES },
            { title: 'Company', links: COMPANY },
          ].map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="text-sm text-ink hover:text-zone">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 border-t border-line pt-6 text-xs text-muted">
          © {year} {SITE_NAME}. Purchase only.
        </div>
      </div>
    </footer>
  )
}
