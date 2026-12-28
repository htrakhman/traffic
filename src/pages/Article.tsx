import { Children, isValidElement, type ReactNode } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Clock, ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react'
import { getArticleBySlug, getRelatedArticles } from '../data/articles'
import ArticleCta from '../components/buyer/ArticleCta'
import QuoteBand from '../components/buyer/QuoteBand'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import { SITE_AUTHOR, SITE_NAME } from '../config/site'
import { productPath, productsForTopic } from '../data/catalog'

/**
 * /blog/:slug — individual article. SEO-owned by seo-specialist subagent.
 * Ships Article, BreadcrumbList, and FAQPage JSON-LD when applicable.
 */
export default function Article() {
  const { slug = '' } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) return <Navigate to="/blog" replace />

  const related = getRelatedArticles(article.slug, 4)
  const shop = productsForTopic(`${article.slug} ${article.title}`, 4)
  const canonical = `/blog/${article.slug}`
  const [firstHalf, secondHalf] = splitBody(article.body)

  return (
    <div className="pt-10 sm:pt-14">
      <SEO
        title={`${article.title} | ${SITE_NAME}`}
        description={article.metaDescription || article.excerpt}
        canonicalPath={canonical}
        ogType="article"
        ogImage={article.heroImage}
        publishedTime={article.datePublished}
        modifiedTime={article.dateModified}
        keywords={[article.primaryKeyword, ...(article.secondaryKeywords || [])]}
      />
      <JsonLd
        data={schema.article({
          headline: article.title,
          description: article.metaDescription || article.excerpt,
          slug: article.slug,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          author: article.author,
          image: article.heroImage,
          keywords: [article.primaryKeyword, ...(article.secondaryKeywords || [])],
        })}
      />
      <JsonLd
        data={schema.breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path: canonical },
        ])}
      />
      {article.faqs && article.faqs.length > 0 && (
        <JsonLd data={schema.faqPage(article.faqs)} />
      )}

      <article className="max-w-3xl mx-auto px-4 pb-16 sm:px-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-zone mb-6 transition-colors"
        >
          <ArrowLeft size={14} /> All guides
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-4">
            <a href={SITE_AUTHOR.path} className="text-ink hover:text-zone">
              By {SITE_AUTHOR.name}
            </a>
            <span className="w-1 h-1 rounded-full bg-line" />
            <time dateTime={article.datePublished}>
              {new Date(article.datePublished).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            <span className="w-1 h-1 rounded-full bg-line" />
            <span className="inline-flex items-center gap-1">
              <Clock size={12} /> {article.readMinutes} min read
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-muted leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="mb-10 rounded-xl overflow-hidden border border-line aspect-[16/9] bg-surface">
          <img
            src={article.heroImage}
            srcSet={`${article.heroImage.replace('.webp', '-640.webp')} 640w, ${article.heroImage} 1200w`}
            sizes="(min-width: 768px) 720px, 100vw"
            alt={article.heroAlt}
            width={1200}
            height={675}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="article-body">{firstHalf}</div>
        <ArticleCta slug={article.slug} position="middle" />
        <div className="article-body">{secondHalf}</div>
        <ArticleCta slug={article.slug} position="end" />

        {article.faqs && article.faqs.length > 0 && <FAQBlock faqs={article.faqs} />}

        {article.relatedProducts && article.relatedProducts.length > 0 && (
          <section className="mt-14 p-6 rounded-xl border border-line bg-surface">
            <h2 className="text-lg font-bold text-ink mb-4">Related equipment</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {article.relatedProducts.map((r) => (
                <Link
                  key={r.path}
                  to={r.path}
                  className="group flex items-center justify-between px-4 py-3 rounded-lg bg-surface hover:bg-paper border border-line hover:border-zone transition-colors"
                >
                  <span className="text-sm text-ink group-hover:text-zone">{r.label}</span>
                  <ArrowRight
                    size={14}
                    className="text-muted group-hover:text-zone group-hover:translate-x-0.5 transition-all"
                  />
                </Link>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-line flex flex-wrap gap-3">
              <a href="#quote" className="btn-primary text-sm py-2 px-4">
                Request a quote
              </a>
              <Link
                to="/tools/cone-taper-calculator"
                className="text-sm px-4 py-2 rounded-lg border border-line text-ink hover:text-zone hover:border-line transition-colors"
              >
                Plan your work zone
              </Link>
            </div>
          </section>
        )}

        <aside className="mt-12 rounded-xl border border-line bg-surface p-6">
          <p className="text-xs uppercase tracking-wider text-muted">About the author</p>
          <p className="mt-2 font-bold text-ink">
            {SITE_AUTHOR.name}, <span className="font-normal text-muted">{SITE_AUTHOR.jobTitle}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{SITE_AUTHOR.bio}</p>
        </aside>

        {shop.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-ink mb-4">Products for this job</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {shop.map((p) => (
                <Link
                  key={p.slug}
                  to={productPath(p)}
                  className="group block px-4 py-3 rounded-lg bg-surface hover:bg-paper border border-line hover:border-zone transition-colors"
                >
                  <span className="block text-sm font-semibold text-ink group-hover:text-zone">{p.name}</span>
                  <span className="mt-1 block text-xs text-muted">{p.summary}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-ink mb-4">Keep reading</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group p-5 rounded-xl border border-line bg-surface hover:border-zone transition-colors"
                >
                  <div className="text-xs text-muted mb-1">
                    {new Date(p.datePublished).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div className="font-semibold text-ink group-hover:text-zone transition-colors">
                    {p.title}
                  </div>
                  <div className="mt-1 text-xs text-muted line-clamp-2">{p.excerpt}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <QuoteBand productCategory={`Article: ${article.title}`} />
    </div>
  )
}

/** Splits an article at the h2 nearest its middle, so the call to action sits between two sections. */
function splitBody(body: ReactNode): [ReactNode[], ReactNode[]] {
  const blocks = Children.toArray(isValidElement<{ children?: ReactNode }>(body) ? body.props.children : body)
  const headings = blocks.flatMap((b, i) => (i > 0 && isValidElement(b) && b.type === 'h2' ? [i] : []))
  const middle = blocks.length / 2
  const at = headings.reduce((best, i) => (Math.abs(i - middle) < Math.abs(best - middle) ? i : best), headings[0] ?? blocks.length)
  return [blocks.slice(0, at), blocks.slice(at)]
}

function FAQBlock({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mt-12 pt-10 border-t border-line">
      <h2 className="text-2xl font-bold text-ink mb-6">Frequently asked questions</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <FAQItem key={i} q={f.q} a={f.a} />
        ))}
      </div>
    </section>
  )
}

/** <details>, so the answer is in the prerendered HTML even while collapsed. */
function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-xl border border-line bg-surface overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 hover:bg-paper transition-colors [&::-webkit-details-marker]:hidden">
        <span className="font-semibold text-ink pr-4">{q}</span>
        <ChevronDown size={18} className="flex-shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5 text-ink leading-relaxed">{a}</div>
    </details>
  )
}
