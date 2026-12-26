import { productPath, type Product } from '../../data/catalog'
import { optionSummary } from './ProductCard'

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.slug}>
          <a
            href={productPath(p)}
            className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition hover:border-zone"
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.imageAlt ?? p.name}
                loading="lazy"
                className={`mb-4 aspect-[4/3] w-full rounded-md bg-paper ${p.image?.startsWith('/photos/') ? 'object-cover' : 'object-contain'}`}
              />
            )}
            <h3 className="font-tcsDisplay text-lg font-bold leading-snug text-ink group-hover:text-zone">
              {p.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
            {optionSummary(p) && <p className="mt-3 text-xs text-ink/80">{optionSummary(p)}</p>}
            <p className="tcs-mono mt-4 text-xs uppercase tracking-[0.08em] text-zone">Sizes, specs and quote →</p>
          </a>
        </li>
      ))}
    </ul>
  )
}
