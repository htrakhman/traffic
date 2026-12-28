import BuyerLayout from '../components/buyer/BuyerLayout'
import QuoteForm from '../components/buyer/QuoteForm'
import BuyerFAQ from '../components/buyer/BuyerFAQ'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import ProductGrid from '../components/catalog/ProductGrid'
import HeroImage from '../components/catalog/HeroImage'
import { SizeComparison, WeightComparison } from '../components/catalog/Coverage'
import { CATEGORY_GUIDES, getCategory, productPath, productsIn, type CategoryId } from '../data/catalog'

export default function CategoryPage({ id }: { id: CategoryId }) {
  const category = getCategory(id)
  const products = productsIn(id)

  return (
    <BuyerLayout>
      <SEO title={category.title} description={category.description} canonicalPath={category.path} />
      <JsonLd data={schema.itemList(products.map((p) => ({ name: p.name, path: productPath(p) })))} />
      <JsonLd
        data={schema.breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'All products', path: '/products' },
          { name: category.shortName, path: category.path },
        ])}
      />
      {category.faqs.length > 0 && <JsonLd data={schema.faqPage(category.faqs)} />}

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <nav aria-label="Breadcrumb" className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">
              <a href="/" className="hover:text-ink">Home</a>
              <span aria-hidden="true"> / </span>
              <a href="/products" className="hover:text-ink">All products</a>
            </nav>
            <h1 className="mt-4 font-tcsDisplay text-4xl font-bold leading-tight text-ink sm:text-5xl">
              {category.name}
            </h1>
            <div className="mt-5 max-w-2xl space-y-4 text-lg text-muted">
              {category.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <HeroImage src={category.heroImage} alt={category.heroAlt} />
          </div>
          <QuoteForm productCategory={category.name} anchorId="quote" />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Shop {category.shortName.charAt(0).toLowerCase() + category.shortName.slice(1)}</h2>
          <p className="mt-3 max-w-2xl text-muted">
            <a href="/wholesale" className="underline hover:text-zone">Wholesale</a> or retail. Send the quantity and delivery ZIP for a quote.
          </p>
          <div className="mt-8">
            <ProductGrid products={products} />
          </div>
          <p className="mt-8 text-sm text-muted">
            Need a size or option that is not shown? Ask in the quote form.{' '}
            <a href="/products" className="font-semibold text-ink underline hover:text-zone">Browse all products</a>
          </p>
        </div>
      </section>

      <SizeComparison products={products} />
      <WeightComparison products={products} />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
          <div className="space-y-10">
            {(category.sections ?? []).map((s) => (
              <div key={s.heading}>
                <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">{s.heading}</h2>
                <div className="mt-3 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink/90">
                  {s.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
            <p className="max-w-2xl text-sm leading-relaxed text-muted">
              General information only. Sizes and features vary by manufacturer. The project plan, venue or local
              authority decides what a site requires.
            </p>
          </div>
          <div className="self-start lg:border-l lg:border-line lg:pl-10">
            <h2 className="font-tcsDisplay text-xl font-bold text-ink">Guides and tools</h2>
            <ul className="mt-4 space-y-3">
              {CATEGORY_GUIDES[id].map((g) => (
                <li key={g.href}>
                  <a href={g.href} className="text-ink underline hover:text-zone">{g.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {category.faqs.length > 0 && (
        <section className="bg-surface">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
            <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Buying questions</h2>
            <div className="mt-8">
              <BuyerFAQ items={category.faqs} />
            </div>
          </div>
        </section>
      )}
    </BuyerLayout>
  )
}
