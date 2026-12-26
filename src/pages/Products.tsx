import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BuyerLayout from '../components/buyer/BuyerLayout'
import QuoteForm from '../components/buyer/QuoteForm'
import BuyerFAQ from '../components/buyer/BuyerFAQ'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import ProductCard from '../components/catalog/ProductCard'
import { CATEGORIES, PRODUCTS, productPath, productsIn } from '../data/catalog'
import { useQuoteList } from '../lib/quoteList'

const FAQS = [
  {
    q: 'What traffic control products can I order?',
    a: 'Cones, drums, delineators, Type I, II and III barricades, crowd control barricades, water-filled and concrete barriers, temporary fence, work zone signs and stands, permanent traffic signs and posts, arrow boards, message signs, warning lights, safety vests, hard hats and other PPE, parking lot products, flagger supplies and pavement marking materials.',
  },
  {
    q: 'What if the product or size I need is not listed?',
    a: 'Ask for it. The catalog shows the common sizes and options, and other sizes, colors, legends and specialty items can be sourced on request. Put the details in the quote form notes.',
  },
  {
    q: 'Why are there no prices on the site?',
    a: 'Every order is quoted, because the total depends on the quantity, the options and where it is going. Add items to your quote list, send the form, and you get one written quote for the whole list.',
  },
  {
    q: 'Can I order a mix of products on one quote?',
    a: 'Yes. Add as many items as you like to the quote list, from any category, and send them together.',
  },
]

const text = (s: string) => s.toLowerCase()

/** Marketplace view of the whole catalog: filter by category, search, add to quote from the grid. */
export default function Products() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const active = CATEGORIES.find((c) => c.id === params.get('category'))?.id ?? ''
  const quoteCount = useQuoteList().length

  const shown = useMemo(() => {
    const words = text(query).split(/\s+/).filter(Boolean)
    return PRODUCTS.filter((p) => {
      if (active && p.category !== active) return false
      if (!words.length) return true
      const hay = text(
        [p.name, p.summary, p.variant ?? '', ...p.specs.flat(), ...(p.options ?? []).flatMap((o) => [o.label, ...o.values])].join(' '),
      )
      return words.every((w) => hay.includes(w))
    })
  }, [active, query])

  const pick = (id: string) => {
    const next = new URLSearchParams(params)
    if (id) next.set('category', id)
    else next.delete('category')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const chip = (on: boolean) =>
    `flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-md border px-3 py-2 text-left text-sm lg:whitespace-normal transition ${
      on ? 'border-zone bg-zone-soft font-semibold text-ink' : 'border-line bg-surface text-ink hover:border-zone'
    }`

  return (
    <BuyerLayout>
      <SEO
        title="All Traffic Control Products | Cones, Barricades, Signs, Lights & PPE"
        description={`Browse ${PRODUCTS.length} traffic control products in ${CATEGORIES.length} categories: cones, barricades, barriers, signs, arrow boards, warning lights, safety vests, parking lot and pavement marking supplies. Every size and option, quoted to order.`}
        canonicalPath="/products"
      />
      <JsonLd data={schema.itemList(PRODUCTS.map((p) => ({ name: p.name, path: productPath(p) })))} />
      <JsonLd data={schema.breadcrumb([{ name: 'Home', path: '/' }, { name: 'All products', path: '/products' }])} />
      <JsonLd data={schema.faqPage(FAQS)} />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <nav aria-label="Breadcrumb" className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">
            <a href="/" className="hover:text-ink">Home</a>
            <span aria-hidden="true"> / </span>
            <span>All products</span>
          </nav>
          <h1 className="mt-4 font-tcsDisplay text-4xl font-bold leading-tight text-ink sm:text-5xl">
            All traffic control products
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            {PRODUCTS.length} products across {CATEGORIES.length} categories, from a single cone to a full road
            closure. Open any product to see its sizes and options, add what you need to your quote list, and send it
            for one written quote. If you need something that is not shown, ask and we will source it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label className="relative block w-full max-w-md">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: 36 in cone, stop sign, Type III, vest..."
                className="w-full rounded-md border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-muted"
              />
            </label>
            <a
              href={quoteCount ? '/request-quote' : '#quote'}
              className="whitespace-nowrap rounded-md border border-ink px-4 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              {quoteCount ? `View quote list (${quoteCount})` : 'Go to quote form'}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[15rem_1fr]">
          <aside aria-label="Categories" className="min-w-0">
            <h2 className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">Categories</h2>
            <ul className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
              <li>
                <button type="button" onClick={() => pick('')} aria-pressed={!active} className={chip(!active)}>
                  <span>All products</span>
                  <span className="tcs-mono text-xs text-muted">{PRODUCTS.length}</span>
                </button>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => pick(c.id)} aria-pressed={active === c.id} className={chip(active === c.id)}>
                    <span>{c.shortName}</span>
                    <span className="tcs-mono text-xs text-muted">{productsIn(c.id).length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="min-w-0">
            <p className="text-sm text-muted" aria-live="polite">
              Showing {shown.length} of {PRODUCTS.length} products
              {active && (
                <>
                  {' '}in{' '}
                  <a href={CATEGORIES.find((c) => c.id === active)!.path} className="font-semibold text-ink underline hover:text-zone">
                    {CATEGORIES.find((c) => c.id === active)!.shortName}
                  </a>
                </>
              )}
            </p>
            {shown.length > 0 ? (
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-lg border border-line bg-surface p-8">
                <p className="font-tcsDisplay text-lg font-bold text-ink">Nothing matches that search.</p>
                <p className="mt-2 text-muted">
                  We can still source it. Describe the item in the{' '}
                  <a href="#quote" className="font-semibold text-ink underline hover:text-zone">quote form</a> and we
                  will come back with options.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">Shop by category</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a href={c.path} className="font-semibold text-ink underline-offset-2 hover:text-zone hover:underline">
                  {c.name}
                </a>
                <p className="text-sm text-muted">{c.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">Ordering questions</h2>
            <div className="mt-6">
              <BuyerFAQ items={FAQS} />
            </div>
          </div>
          <QuoteForm productCategory="All products" anchorId="quote" heading="Get a quote" />
        </div>
      </section>
    </BuyerLayout>
  )
}
