import BuyerLayout from '../../components/buyer/BuyerLayout'
import QuoteForm from '../../components/buyer/QuoteForm'
import SpecsTable from '../../components/buyer/SpecsTable'
import BuyerFAQ from '../../components/buyer/BuyerFAQ'
import ProductGrid from '../../components/catalog/ProductGrid'
import HeroImage from '../../components/catalog/HeroImage'
import { getCategory, productsIn } from '../../data/catalog'
import SEO from '../../components/seo/SEO'
import JsonLd, { schema } from '../../components/seo/JsonLd'

const FAQS = [
  {
    q: 'What size traffic cone do I need?',
    a: "The MUTCD minimum is 18\" for daytime work on low-speed roads, and 28\" for high-speed roads or any night work. 36\" cones are easier to see from farther away, and some agencies and project specs ask for them. Check your traffic control plan.",
  },
  {
    q: 'Why do cone weights vary?',
    a: 'Listed weights cover the whole cone. A 28" cone is usually about 7 lb and a 36" cone about 10 lb. Most of that sits in the base, which has to be heavy enough that wind and passing traffic don\'t walk it out of position, but light enough that a crew can set 50 of them in a shift without wrecking their backs. Heavier weighted-base options exist for high-wind sites.',
  },
  {
    q: 'Do cones need to be reflective?',
    a: "For any nighttime or low-light work, yes. The MUTCD calls for a 6\" band and a 4\" band on 28\" to 36\" cones used at night. For daytime-only lot work they're optional.",
  },
  {
    q: 'What does "MUTCD and NCHRP-350" mean on a cone listing?',
    a: 'MUTCD sets the color, height, and reflectivity rules. NCHRP-350 (and its successor MASH) are crash-test standards confirming the cone won\'t become a hazard if struck by a vehicle. Public road work generally requires both.',
  },
  {
    q: 'Can I order a mix of sizes?',
    a: 'Yes, put it in the notes field on the form below.',
  },
]

export default function TrafficConesForSale() {
  return (
    <BuyerLayout>
      <SEO
        title={'Traffic Cones for Sale | 28" & 36" MUTCD Cones'}
        description="28 inch and 36 inch orange traffic cones for sale. MUTCD size and color rules explained, with reflective options. Get a quote, no price posted on the site."
        canonicalPath="/traffic-cones-for-sale"
      />
      <JsonLd data={schema.faqPage(FAQS)} />
      <JsonLd
        data={schema.product({
          name: 'Traffic Cones',
          description: '28 inch and 36 inch orange traffic cones, with reflective options.',
          slug: 'traffic-cones-for-sale',
          category: 'Traffic Cones',
        })}
      />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h1 className="font-tcsDisplay text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Traffic cones for sale
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              12 to 36 inch orange cones. Reflective collars
              available. Tell us the size, quantity, and delivery state below.
            </p>
            <HeroImage src={getCategory('traffic-cones').heroImage} alt={getCategory('traffic-cones').heroAlt} />
          </div>
          <QuoteForm productCategory="Traffic Cones" anchorId="quote" />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
          <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Shop cones by size</h2>
          <div className="mt-8">
            <ProductGrid products={productsIn('traffic-cones')} />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 text-[17px] leading-relaxed text-ink/90">
            <p>
              The cone itself is simple. The decision that actually matters is height, and it's
              tied to how fast traffic is moving past your work. A
              driver needs to see and register the device with enough lead time to react, and a
              taller cone reads faster from a moving vehicle.
            </p>
            <p>
              28 inch cones cover parking lots, warehouse floors, event setups and most road work. It
              is the MUTCD minimum for high-speed roads and for night use. Some agencies and project
              specs ask for 36 inch cones on highways, so check the plan first. Weight goes up with height too: about 7 lb for a 28" cone and 10 lb for a 36",
              enough to resist wind and wake turbulence from passing trucks without needing sandbags.
            </p>
            <p>
              Reflective collars matter more than people expect. A cone with no reflective
              material is hard to see in headlights at night. The MUTCD calls for a 6" band and a 4"
              band on 28" to 36" cones used at night.
            </p>
          </div>

          <dl className="self-start space-y-5 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <div>
              <dt className="tcs-mono text-xs uppercase tracking-[0.1em] text-zone">28 inch</dt>
              <dd className="mt-1 text-base text-ink">Most road work, lots and events, about 7 lb</dd>
            </div>
            <div>
              <dt className="tcs-mono text-xs uppercase tracking-[0.1em] text-zone">36 inch</dt>
              <dd className="mt-1 text-base text-ink">Highways, or where the project spec asks for it, about 10 lb</dd>
            </div>
            <div>
              <dt className="tcs-mono text-xs uppercase tracking-[0.1em] text-zone">Compliance</dt>
              <dd className="mt-1 text-base text-ink">MUTCD sets color, height and night bands</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Cone specs</h2>
          <div className="mt-8">
            <SpecsTable
              title="Traffic cone specs"
              rows={[
                [
                  { label: '28" cone height', value: '28"' },
                  { label: '28" cone base', value: '14" × 14", about 7 lb in total' },
                ],
                [
                  { label: '36" cone height', value: '36"' },
                  { label: '36" cone weight', value: 'About 10 lb, 4" and 6" reflective collars' },
                ],
                [
                  { label: 'Color', value: 'Orange (MUTCD standard)' },
                  { label: 'Rules', value: 'MUTCD Part 6' },
                ],
              ]}
            />
          </div>
        </div>
      </section>

      <div className="tcs-stripe" />

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Cone questions</h2>
          <div className="mt-8">
            <BuyerFAQ items={FAQS} />
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-20">
          <QuoteForm productCategory="Traffic Cones" heading="Order cones — get a quote" />
        </div>
      </section>
    </BuyerLayout>
  )
}
