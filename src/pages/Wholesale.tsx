import type { ReactNode } from 'react'
import BuyerLayout from '../components/buyer/BuyerLayout'
import QuoteForm from '../components/buyer/QuoteForm'
import BuyerFAQ from '../components/buyer/BuyerFAQ'
import HeroImage from '../components/catalog/HeroImage'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import { getCategory } from '../data/catalog'

const PATH = '/wholesale'
const TITLE = 'Wholesale Traffic Control Equipment & Bulk Orders'
const DESCRIPTION =
  'How bulk orders of cones, barricades, barriers and drums are quoted, what to put in the request, and how towns and contractors buy work zone equipment.'

const FAQS = [
  {
    q: 'Can I get wholesale pricing on work zone traffic safety equipment?',
    a: 'Yes. Wholesale pricing is given by quote, because it depends on the exact product, the quantity and the freight. Send the item, size, quantity and delivery ZIP code for each line.',
  },
  {
    q: 'Is there a minimum wholesale order?',
    a: 'There is no fixed minimum. The cost per piece usually falls with volume, mostly because full pallets and truckloads use freight better.',
  },
  {
    q: 'How do municipalities and DOT contractors buy traffic cones in bulk?',
    a: 'Towns usually buy through written quotes, a sealed bid or a cooperative contract, depending on the size of the purchase and their own rules. Contractors usually send a line-item list to suppliers and check each item against the project spec. Both should state cone height, weight, reflective collars and quantity.',
  },
  {
    q: 'Where can contractors order work zone safety equipment in bulk?',
    a: 'From manufacturers, distributors and suppliers that quote by the pallet or truckload. A distributor or supplier can combine cones, drums, barricades and signs from several makers in one request, which is useful when the list is mixed.',
  },
  {
    q: 'Does volume pricing apply to traffic cones?',
    a: 'Usually. Cones ship on pallets, so the cost per cone tends to fall as an order gets closer to full pallets of one size. Ask for the quote at two quantities, such as the count you need and the next full pallet.',
  },
  {
    q: 'How many cones come on a pallet?',
    a: 'It varies by maker, cone height and base weight. Published pallet counts for 28 inch cones run from about 100 to more than 300. Ask for the count on the exact cone before you round an order to full pallets.',
  },
  {
    q: 'Do you sell to resellers and rental companies?',
    a: 'Yes. Include your resale certificate with the first request so sales tax can be handled correctly where it applies.',
  },
  {
    q: 'Do you rent traffic control equipment?',
    a: 'No, this site is purchase only. Renting often makes more sense for a one-time job. Buying suits equipment you will use again and have room to store.',
  },
  {
    q: 'What should a town or school send with a request?',
    a: 'The item list, the delivery address, the tax-exempt certificate, and the bid or spec sheet if there is one. Add the date quotes are due and any form the quote has to be on.',
  },
]

/** What a bulk line item has to say so that two quotes can be compared. Figures match the product pages. */
const SPEC_ROWS: { label: string; href: string; state: string; check: string }[] = [
  {
    label: 'Traffic cones',
    href: '/traffic-cones-for-sale',
    state: 'Height, total weight, collars, color',
    check: '28 in cones are sold at about 7 lb and 10 lb. A quote that only says "28 in cone" could be either.',
  },
  {
    label: 'Channelizer drums',
    href: '/channelizing-drums',
    state: 'Stripe width, sheeting grade, base weight',
    check: 'Whether the tire ring base is included or is a separate line.',
  },
  {
    label: 'Type I, II and III barricades',
    href: '/barricades',
    state: 'Type, rail width, sheeting, lights',
    check: 'Type III rails, uprights and feet ship as separate parts. Ask whether signs, lights and sandbags are included.',
  },
  {
    label: 'Steel crowd control barricades',
    href: '/crowd-control-barricades',
    state: 'Length, foot type, finish, gauge',
    check: 'Flat feet or bridge feet, and hot-dip galvanized, pre-galvanized or powder-coated.',
  },
  {
    label: 'Water-filled barriers',
    href: '/water-filled-barriers',
    state: 'Height, length, color, connection pins',
    check: 'Empty weight and fill volume. If the spec asks for a crash-tested barrier, get the test level for the exact model.',
  },
  {
    label: 'Delineator posts',
    href: '/delineator-posts',
    state: 'Height, base type, reflective bands',
    check: 'Whether the base is included. Posts and bases are often sold separately.',
  },
]

/** Taper: L = WS²/60 up to 40 mph, L = WS from 45 mph, 12 ft lane. Spacing: S in the taper, 2S along the work area. */
const CONE_ROWS = [
  ['30 mph', '180 ft', '7', '17', '24'],
  ['45 mph', '540 ft', '13', '12', '25'],
  ['65 mph', '780 ft', '13', '8', '21'],
]

const LINKS = [
  { label: 'Cone taper calculator', href: '/tools/cone-taper-calculator' },
  { label: 'Barricade calculator', href: '/tools/barricade-calculator' },
  { label: 'How many cones for a lane closure', href: '/blog/how-many-cones-for-lane-closure' },
  { label: 'How to choose a traffic safety supplier', href: '/blog/traffic-safety-supply-buying-guide' },
  { label: 'Freight and unloading', href: '/shipping-and-delivery' },
]

function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="mt-14 first:mt-0">
      <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">{heading}</h2>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/90">{children}</div>
    </div>
  )
}

const th = 'border-b border-line px-4 py-3 text-left align-bottom font-semibold text-ink'
const td = 'border-b border-line px-4 py-3 align-top text-ink/90'
const link = 'underline hover:text-zone'

export default function Wholesale() {
  const cat = getCategory('traffic-cones')
  return (
    <BuyerLayout>
      <SEO title={TITLE} description={DESCRIPTION} canonicalPath={PATH} />
      <JsonLd
        data={schema.breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Wholesale', path: PATH },
        ])}
      />
      <JsonLd data={schema.faqPage(FAQS)} />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="tcs-mono text-xs uppercase tracking-[0.14em] text-zone">Wholesale</p>
            <h1 className="mt-3 font-tcsDisplay text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Wholesale traffic control equipment
            </h1>
            <div className="mt-5 max-w-2xl space-y-4 text-lg text-muted">
              <p>
                Bulk traffic control equipment is priced by quote. The price depends on the exact item, the quantity and
                the freight, so a useful request lists the size, count and delivery ZIP code for every line.
              </p>
              <p>
                This page covers what to put in that request, how public agencies usually buy, and how many cones a new
                crew needs. It is written for contractors, towns, schools, rental companies and resellers.
              </p>
            </div>
            <HeroImage src={cat.heroImage} alt={cat.heroAlt} />
          </div>
          <QuoteForm productCategory="Wholesale page" anchorId="quote" orderTypes={['Wholesale', 'Retail']} />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          <Block heading="What to put in a bulk request">
            <p>Two quotes can only be compared when they describe the same item. State these for each line:</p>
            <div className="overflow-x-auto rounded-lg border border-line">
              <table className="w-full min-w-[640px] border-collapse text-[15px]">
                <caption className="sr-only">What to state for each product in a bulk order</caption>
                <thead className="bg-surface">
                  <tr>
                    <th scope="col" className={th}>Product</th>
                    <th scope="col" className={th}>State this</th>
                    <th scope="col" className={th}>Check this</th>
                  </tr>
                </thead>
                <tbody>
                  {SPEC_ROWS.map((r) => (
                    <tr key={r.href}>
                      <th scope="row" className={th.replace('align-bottom', 'align-top')}>
                        <a href={r.href} className={link}>{r.label}</a>
                      </th>
                      <td className={td}>{r.state}</td>
                      <td className={td}>{r.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>Then add the details that apply to the whole order:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Delivery ZIP code, and the date the job or event starts</li>
              <li>Whether there is a forklift or loading dock at the site</li>
              <li>Resale or tax-exempt certificate, if you have one</li>
              <li>The project spec, bid sheet or approved-products list the items have to meet</li>
            </ul>
          </Block>

          <Block heading="How to find competitively priced traffic control equipment">
            <p>
              Send the same written item list to at least three suppliers, ask for each line priced with freight, and
              compare the total delivered cost for the same spec. A lower price often turns out to be a lighter cone, a
              lower grade of reflective sheeting, or freight left off.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Ask for the maker and model on every line, not only the size.</li>
              <li>Ask what is not included: bases, connection pins, lights, signs, sandbags or unloading.</li>
              <li>Ask for a second quantity, such as the next full pallet.</li>
              <li>Combine departments or crews into one order when they need the same items.</li>
            </ul>
          </Block>

          <Block heading="How towns, schools and agencies usually buy">
            <p>
              The method depends on the size of the purchase and on local rules. Check with your purchasing office first,
              because the limits differ from place to place.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li><strong>Small purchase:</strong> bought directly, often without competing quotes.</li>
              <li><strong>Written quotes:</strong> several suppliers price the same item list.</li>
              <li><strong>Sealed bid:</strong> a formal, advertised process for larger purchases.</li>
              <li>
                <strong>Cooperative contract:</strong> a contract that another public body has already bid. The order goes
                to a supplier listed on that contract.
              </li>
            </ul>
            <p>
              If a federal grant pays for the equipment, federal purchasing rules can apply as well. They are in{' '}
              <a href="https://www.ecfr.gov/current/title-2/section-200.320" rel="noopener" className={link}>
                2 CFR 200.320
              </a>
              .
            </p>
          </Block>

          <Block heading="How contractors check a bulk order">
            <p>
              Start with the traffic control plan and the project spec. The MUTCD sets a 28 inch minimum cone height for
              high-speed roads and for night work, and calls for reflective bands at night. It does not require 36 inch
              cones, but some agencies do in their own specs.
            </p>
            <p>
              Many public projects also ask for crash test documents or limit you to an approved-products list. Ask for
              the paperwork on the exact model before ordering a truckload, not after it arrives.
            </p>
          </Block>

          <Block heading="How many cones does a new traffic control company need?">
            <p>
              Plan on about 21 to 26 cones for each single-lane closure with 1,000 ft of work area, then multiply by the
              number of closures you will run at the same time. The count changes little with speed: faster roads need a
              longer taper, but the cones sit farther apart.
            </p>
            <div className="overflow-x-auto rounded-lg border border-line">
              <table className="w-full min-w-[560px] border-collapse text-[15px]">
                <caption className="sr-only">Cones for one 12 ft lane closure with a 1,000 ft work area</caption>
                <thead className="bg-surface">
                  <tr>
                    {['Speed limit', 'Merging taper', 'Cones in taper', 'Cones along 1,000 ft', 'Total'].map((h) => (
                      <th key={h} scope="col" className={th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CONE_ROWS.map(([speed, ...rest]) => (
                    <tr key={speed}>
                      <th scope="row" className={th}>{speed}</th>
                      {rest.map((c, i) => (
                        <td key={i} className={td}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              This assumes a 12 ft lane and the widest spacing in the MUTCD guidance: the speed limit in feet through the
              taper, and twice that along the work area. Buffer space, a downstream taper, driveways and closer spacing
              all add cones, and so do spares for the ones that get hit. The traffic control plan sets the final number.
            </p>
            <p>
              For a first order, 28 inch cones with reflective collars meet the MUTCD minimum both on high-speed roads and
              at night, so one size can cover most work. Signs, stands, paddles and vests are separate lines.
            </p>
          </Block>

          <Block heading="What changes a bulk quote">
            <ul className="list-disc space-y-2 pl-5">
              <li><strong>Pallets and truckloads:</strong> drums and empty plastic barriers take up a lot of trailer space for their weight, so freight can be a large share of the cost.</li>
              <li><strong>Mixed orders:</strong> items from different makers may ship separately.</li>
              <li><strong>Custom work:</strong> stenciled names, special colors and printed covers need extra time and usually have a minimum run.</li>
              <li><strong>Unloading:</strong> most freight is curbside. Say so if you need a liftgate or an appointment.</li>
            </ul>
          </Block>

          <Block heading="Questions about bulk orders">
            <BuyerFAQ items={FAQS} />
          </Block>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-block rounded-md bg-zone px-5 py-3 font-semibold text-white">
              Send your list for a quote
            </a>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="inline-block rounded-md border border-line px-4 py-2 text-sm text-ink hover:border-zone">
                {l.label} →
              </a>
            ))}
          </div>
        </div>
      </section>
    </BuyerLayout>
  )
}
