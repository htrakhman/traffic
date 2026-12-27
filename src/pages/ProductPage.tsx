import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import BuyerLayout from '../components/buyer/BuyerLayout'
import QuoteForm from '../components/buyer/QuoteForm'
import BuyerFAQ from '../components/buyer/BuyerFAQ'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import ProductGrid from '../components/catalog/ProductGrid'
import OptionPicker from '../components/catalog/OptionPicker'
import { CoverageTable } from '../components/catalog/Coverage'
import { CATEGORY_GUIDES, getCategory, getProduct, productPath, relatedProducts, variantsOf } from '../data/catalog'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const [item, setItem] = useState(product?.name ?? '')
  if (!product) return <Navigate to="/products" replace />

  const category = getCategory(product.category)
  const related = relatedProducts(product)
  const path = productPath(product)
  const variants = variantsOf(product)
  const options = product.options ?? []
  // Options are part of the spec list for search and answer engines ("what sizes does X come in").
  const schemaSpecs: [string, string][] = [
    ...product.specs,
    ...options.map((o): [string, string] => [`Available: ${o.label.toLowerCase()}`, o.values.join(', ')]),
  ]

  return (
    <BuyerLayout>
      <SEO
        title={`${product.name} | ${category.shortName}`}
        description={product.summary}
        canonicalPath={path}
        ogType="product"
        ogImage={product.image}
      />
      <JsonLd
        data={schema.product({
          name: product.name,
          description: product.summary,
          slug: path.slice(1),
          image: product.image,
          category: category.name,
          specs: schemaSpecs,
        })}
      />
      <JsonLd
        data={schema.breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'All products', path: '/products' },
          { name: category.shortName, path: category.path },
          { name: product.name, path },
        ])}
      />
      {product.faqs.length > 0 && <JsonLd data={schema.faqPage(product.faqs)} />}

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <nav aria-label="Breadcrumb" className="tcs-mono text-xs uppercase tracking-[0.1em] text-muted">
              <a href="/" className="hover:text-ink">Home</a>
              <span aria-hidden="true"> / </span>
              <a href="/products" className="hover:text-ink">All products</a>
              <span aria-hidden="true"> / </span>
              <a href={category.path} className="hover:text-ink">{category.shortName}</a>
            </nav>
            <h1 className="mt-4 font-tcsDisplay text-3xl font-bold leading-tight text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{product.summary}</p>
            <p className="mt-4 max-w-xl text-sm text-muted">
              Wholesale or retail. Send the quantity and delivery ZIP for a quote.
            </p>
            {variants.length > 0 && (
              <div className="mt-6">
                <p className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">Sizes and types</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {variants.map((v) => (
                    <li key={v.slug}>
                      {v.slug === product.slug ? (
                        <span aria-current="page" className="block rounded-md border border-zone bg-zone-soft px-3 py-1.5 text-sm font-semibold text-ink">
                          {v.variant}
                        </span>
                      ) : (
                        <a href={productPath(v)} className="block rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink transition hover:border-zone">
                          {v.variant}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <OptionPicker key={product.slug} product={product} onItemChange={setItem} />
            {product.image && (
              <figure>
                <img
                  src={product.image}
                  alt={product.imageAlt ?? product.name}
                  className={`mt-8 aspect-[4/3] w-full max-w-lg rounded-lg bg-paper ${product.image?.startsWith('/photos/') ? 'object-cover' : 'object-contain'}`}
                />
                <figcaption className="mt-2 text-xs text-muted">
                  Shown for reference. The item on your quote may look different.
                  {product.imageCredit && (
                    <>
                      {' '}
                      <a href={product.imageCredit.source} rel="nofollow noopener" className="underline">
                        Photo
                      </a>
                      : {product.imageCredit.by}, cropped and resized,{' '}
                      <a href={product.imageCredit.licenseUrl} rel="nofollow noopener license" className="underline">
                        {product.imageCredit.license}
                      </a>
                      .
                    </>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
          <QuoteForm productCategory={product.name} anchorId="quote" heading={`Quote: ${product.name}`} defaultItem={item} />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 text-[17px] leading-relaxed text-ink/90">
            {product.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <h2 className="pt-4 font-tcsDisplay text-2xl font-bold text-ink">Best for</h2>
            <ul className="list-disc space-y-1 pl-5">
              {product.bestFor.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <h2 className="pt-4 font-tcsDisplay text-2xl font-bold text-ink">Guides and tools</h2>
            <ul className="list-disc space-y-1 pl-5">
              {CATEGORY_GUIDES[product.category].map((g) => (
                <li key={g.href}>
                  <a href={g.href} className="underline hover:text-zone">{g.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-tcsDisplay text-2xl font-bold text-ink">Specs</h2>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {product.specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                  <dt className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">{label}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            {options.length > 0 && (
              <>
                <h2 className="mt-10 font-tcsDisplay text-2xl font-bold text-ink">Sizes and options</h2>
                <dl className="mt-5 divide-y divide-line border-y border-line">
                  {options.map((o) => (
                    <div key={o.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                      <dt className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">{o.label}</dt>
                      <dd className="text-ink">{o.values.join(', ')}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Specs are typical for this type of product and vary by manufacturer and model. Your quote lists the
              exact item. If the job has a required standard, approval or test report, tell us and confirm it on the
              quote before you order.
            </p>
            <div className="mt-10">
              <CoverageTable product={product} />
            </div>
          </div>
        </div>
      </section>

      {product.faqs.length > 0 && (
        <section className="bg-surface">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
            <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">Questions</h2>
            <div className="mt-6">
              <BuyerFAQ items={product.faqs} />
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <h2 className="font-tcsDisplay text-2xl font-bold text-ink sm:text-3xl">
              More {category.shortName.toLowerCase()}
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </BuyerLayout>
  )
}
