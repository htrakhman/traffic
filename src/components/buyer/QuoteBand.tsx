import QuoteForm from './QuoteForm'

/**
 * Quote form section for pages without their own form (blog, articles, 404).
 * Its "quote" anchor is where the header's "Get a quote" button jumps.
 */
export default function QuoteBand({ productCategory }: { productCategory: string }) {
  return (
    <section aria-labelledby="quote-band-heading" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 id="quote-band-heading" className="font-tcsDisplay text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Need equipment for your job?
        </h2>
        <p className="mb-8 mt-3 text-muted">
          Send us the items and quantities, or just describe the job, and we'll quote it delivered to your site.
        </p>
        <QuoteForm productCategory={productCategory} anchorId="quote" heading="Request a quote" />
      </div>
    </section>
  )
}
