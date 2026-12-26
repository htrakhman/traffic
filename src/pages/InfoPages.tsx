import type { ReactNode } from 'react'
import BuyerLayout from '../components/buyer/BuyerLayout'
import QuoteForm from '../components/buyer/QuoteForm'
import BuyerFAQ from '../components/buyer/BuyerFAQ'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import { SITE_AUTHOR, SITE_CONTACT_EMAIL, SITE_NAME, SITE_ORIGIN, SITE_PHONE, SITE_PHONE_HREF } from '../config/site'

function InfoLayout({
  path,
  title,
  description,
  eyebrow,
  h1,
  children,
  faqs,
  quoteLabel,
}: {
  path: string
  title: string
  description: string
  eyebrow: string
  h1: string
  children: ReactNode
  faqs?: { q: string; a: string }[]
  quoteLabel: string
}) {
  return (
    <BuyerLayout>
      <SEO title={title} description={description} canonicalPath={path} />
      <JsonLd
        data={schema.breadcrumb([
          { name: 'Home', path: '/' },
          { name: eyebrow, path },
        ])}
      />
      {faqs && <JsonLd data={schema.faqPage(faqs)} />}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="tcs-mono text-xs uppercase tracking-[0.14em] text-zone">{eyebrow}</p>
            <h1 className="mt-3 font-tcsDisplay text-4xl font-bold leading-tight text-ink sm:text-5xl">{h1}</h1>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink/90">{children}</div>
            {faqs && (
              <div className="mt-12">
                <h2 className="font-tcsDisplay text-2xl font-bold text-ink">Questions</h2>
                <div className="mt-6">
                  <BuyerFAQ items={faqs} />
                </div>
              </div>
            )}
          </div>
          <div>
            <QuoteForm productCategory={quoteLabel} anchorId="quote" orderTypes={['Retail', 'Wholesale']} />
          </div>
        </div>
      </section>
    </BuyerLayout>
  )
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="pt-4 font-tcsDisplay text-2xl font-bold text-ink">{children}</h2>
}

export function About() {
  return (
    <InfoLayout
      path="/about"
      title={`About ${SITE_NAME} | Traffic & Crowd Control Equipment Supplier`}
      description={`${SITE_NAME} is a supplier of crowd control barricades, water-filled barriers, cones and delineators, sold wholesale and retail.`}
      eyebrow="About"
      h1="About Traffic Control Supply"
      quoteLabel="About page"
    >
      <JsonLd data={schema.organization()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE_AUTHOR.name,
          jobTitle: SITE_AUTHOR.jobTitle,
          url: SITE_ORIGIN + SITE_AUTHOR.path,
          worksFor: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN },
        }}
      />
      <p>
        {SITE_NAME} is a supplier of traffic and crowd control equipment. We sell steel
        crowd control barricades, water-filled barriers, traffic cones, delineator posts and temporary
        fence to contractors, municipalities, event producers, rental companies and resellers.
      </p>
      <p>
        We do not run a warehouse full of one brand. We source from a network of manufacturers and
        distributors, so an order can combine products from more than one maker.
      </p>
      <H2>How we quote</H2>
      <p>
        Prices depend on the product, the quantity and freight, so we quote each order instead of publishing
        a price list. Things that affect a quote include unloading, delivery appointments, and tax or resale
        paperwork.
      </p>
      <H2>Who we work with</H2>
      <ul className="list-disc space-y-1 pl-5">
        <li>General and utility contractors</li>
        <li>Towns, counties and public works departments</li>
        <li>Event, festival and venue operators</li>
        <li>Equipment rental companies and resellers</li>
      </ul>
      <H2>Who runs it</H2>
      <p>{SITE_AUTHOR.bio}</p>
      <p>
        Questions? Email <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="underline">{SITE_CONTACT_EMAIL}</a>.
      </p>
    </InfoLayout>
  )
}

export function Contact() {
  return (
    <InfoLayout
      path="/contact"
      title={`Contact ${SITE_NAME} | Request a Quote`}
      description={`Contact ${SITE_NAME} by email or the quote form. Send product, quantity and delivery ZIP for a delivered quote on barricades, barriers, cones and more.`}
      eyebrow="Contact"
      h1="Get in touch"
      quoteLabel="Contact page"
    >
      <p>
        Use the quote form on this page, or email{' '}
        <a href={`mailto:${SITE_CONTACT_EMAIL}`} className="underline">{SITE_CONTACT_EMAIL}</a>
        {SITE_PHONE && (
          <>
            {' '}or call <a href={SITE_PHONE_HREF} className="underline">{SITE_PHONE}</a>
          </>
        )}
        .
      </p>
      <H2>What to include</H2>
      <ul className="list-disc space-y-1 pl-5">
        <li>The item, size and quantity (or the footage you need to cover)</li>
        <li>Delivery ZIP code, or say if you want to pick up</li>
        <li>When you need it on site</li>
        <li>Whether you have a forklift or crew to unload</li>
        <li>Your resale or tax-exempt certificate, if you have one</li>
      </ul>
    </InfoLayout>
  )
}

const SHIPPING_FAQS = [
  {
    q: 'Is delivery included in the quote?',
    a: 'Yes. Include your delivery ZIP code so freight can be quoted with the products.',
  },
  {
    q: 'Will the driver unload?',
    a: 'Most freight deliveries are curbside, and many carriers require someone on site to unload. If you need a liftgate or have no forklift, tell us when you request the quote so we can price it in.',
  },
  {
    q: 'How long does delivery take?',
    a: 'It depends on the item, the quantity and the freight type. Large and custom orders take longer. Put the date you need the order on site in your request.',
  },
  {
    q: 'Can I pick up?',
    a: 'Some supply points allow will-call pickup. Ask about it in your quote request.',
  },
]

export function Shipping() {
  return (
    <InfoLayout
      path="/shipping-and-delivery"
      title="Shipping & Delivery | Freight Types and Unloading"
      description="How delivery works: parcel, LTL and truckload freight, unloading, delivery appointments and will-call pickup."
      eyebrow="Shipping and delivery"
      h1="How delivery works"
      faqs={SHIPPING_FAQS}
      quoteLabel="Shipping page"
    >
      <p>
        Freight depends on what you order, how much of it, and the delivery site. This page explains the freight
        types and what to have ready before the truck arrives.
      </p>
      <H2>Freight types</H2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Parcel:</strong> small cone and delineator orders.
        </li>
        <li>
          <strong>LTL (palletized):</strong> most barricade and barrier orders, delivered curbside.
        </li>
        <li>
          <strong>Full truckload:</strong> large event and fleet orders.
        </li>
      </ul>
      <H2>Before your delivery</H2>
      <p>
        Plan for people or a forklift to unload, and tell us about tight streets, delivery windows or
        job-site rules. City deliveries often need a scheduled appointment.
      </p>
    </InfoLayout>
  )
}

const WHOLESALE_FAQS = [
  {
    q: 'Is there a minimum wholesale order?',
    a: 'No fixed minimum. Per-unit cost usually falls with volume, mostly because full pallets and truckloads use freight better.',
  },
  {
    q: 'Do you sell to resellers and rental companies?',
    a: 'Yes. Send your resale certificate with your first request so quotes come back without sales tax where it applies.',
  },
  {
    q: 'Can municipalities buy from you?',
    a: 'Yes. Send your tax-exempt certificate and any bid or spec sheet, and we will quote to the specification.',
  },
]

export function Wholesale() {
  return (
    <InfoLayout
      path="/wholesale"
      title="Wholesale Traffic Control Equipment | Contractors, Resellers & Municipalities"
      description="Wholesale crowd control barricades, water-filled barriers, cones and delineators for contractors, rental companies, resellers and municipalities."
      eyebrow="Wholesale"
      h1="Wholesale orders for fleets, resellers and agencies"
      faqs={WHOLESALE_FAQS}
      quoteLabel="Wholesale page"
    >
      <p>
        Wholesale requests cover barricades, barriers, cones and delineators bought by the pallet or truckload.
      </p>
      <H2>Who qualifies</H2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Rental companies building or refreshing a fleet</li>
        <li>Resellers and safety distributors</li>
        <li>Contractors stocking multiple crews</li>
        <li>Towns, counties, schools and public agencies</li>
      </ul>
      <H2>What to send</H2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Products and quantities, or a full equipment list</li>
        <li>Delivery ZIP codes and timing</li>
        <li>Resale or tax-exempt certificate</li>
        <li>Any spec, bid or approved-product requirement</li>
      </ul>
    </InfoLayout>
  )
}
