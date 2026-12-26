import { getCategory, productPath, type Product } from '../../data/catalog'
import { addToQuoteList, useQuoteList } from '../../lib/quoteList'

/** One-line summary of what can be chosen, e.g. "5 sizes · 3 sheeting". */
export function optionSummary(p: Product): string {
  return (p.options ?? [])
    .slice(0, 3)
    .map((o) => `${o.values.length} ${o.label.toLowerCase()}${o.label.toLowerCase().endsWith('s') ? '' : ' options'}`)
    .join(' · ')
}

/** Marketplace card: photo, category, name, options, and add to quote without leaving the grid. */
export default function ProductCard({ product }: { product: Product }) {
  const list = useQuoteList()
  const added = list.some((x) => x.item === product.name)
  const category = getCategory(product.category)
  const summary = optionSummary(product)
  const href = productPath(product)

  return (
    <li className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition hover:border-zone">
      <a href={href} className="group block">
        {product.image && (
          <img
            src={product.image}
            alt={product.imageAlt ?? product.name}
            loading="lazy"
            width={600}
            height={450}
            className={`aspect-[4/3] w-full bg-paper ${product.image.startsWith('/photos/') ? 'object-cover' : 'object-contain p-4'}`}
          />
        )}
        <div className="px-4 pt-4">
          <p className="tcs-mono text-[11px] uppercase tracking-[0.08em] text-muted">{category.shortName}</p>
          <h3 className="mt-1 font-tcsDisplay text-base font-bold leading-snug text-ink group-hover:text-zone">
            {product.name}
          </h3>
        </div>
      </a>
      <div className="flex flex-1 flex-col px-4 pb-4">
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.summary}</p>
        {summary && <p className="mt-3 text-xs text-ink/80">{summary}</p>}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => addToQuoteList(product.name)}
            disabled={added}
            className="whitespace-nowrap rounded-md bg-zone px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#c85009] disabled:cursor-default disabled:bg-paper disabled:text-muted"
          >
            {added ? 'Added ✓' : 'Add to quote'}
          </button>
          <a href={href} className="whitespace-nowrap text-sm font-semibold text-ink underline-offset-2 hover:text-zone hover:underline">
            Sizes &amp; specs
          </a>
        </div>
      </div>
    </li>
  )
}
