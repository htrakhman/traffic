import { productPath, type Product } from '../../data/catalog'

const RUNS_FT = [50, 100, 300, 500, 1000]

/** Units needed for one straight run, no spares. */
const units = (runFt: number, lengthFt: number) => Math.ceil(runFt / lengthFt)

const unitName = (p: Product, count = 2) => {
  const name = p.category === 'crowd-control-barricades' ? 'panel' : 'barrier'
  return count === 1 ? name : `${name}s`
}

/** "How many do I need" table for one product. Renders nothing when the product has no run length. */
export function CoverageTable({ product }: { product: Product }) {
  const { lengthFt } = product
  if (!lengthFt) return null
  return (
    <div>
      <h2 className="font-tcsDisplay text-2xl font-bold text-ink">How many do I need?</h2>
      <p className="mt-3 text-sm text-muted">
        One {unitName(product, 1)} covers about {lengthFt} ft, so a 100 ft line takes {units(100, lengthFt)}{' '}
        {unitName(product)}. Counts are for one straight run; add a couple of spares for gates and corners.
      </p>
      <table className="mt-4 w-full border-y border-line text-left text-sm">
        <thead>
          <tr className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">
            <th scope="col" className="py-2 font-medium">Line length</th>
            <th scope="col" className="py-2 font-medium">{unitName(product)} needed</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {RUNS_FT.map((ft) => (
            <tr key={ft}>
              <td className="py-2 text-ink">{ft.toLocaleString('en-US')} ft</td>
              <td className="py-2 text-ink">{units(ft, lengthFt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Side-by-side sizes for a category page. Renders nothing when fewer than two products have a run length. */
export function SizeComparison({ products }: { products: Product[] }) {
  const sized = products.filter((p) => p.lengthFt)
  if (sized.length < 2) return null
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="font-tcsDisplay text-3xl font-bold text-ink sm:text-4xl">Compare sizes</h2>
        <p className="mt-3 max-w-2xl text-muted">
          How many {unitName(sized[0])} each size takes to cover a straight line, before spares: line length divided by {unitName(sized[0], 1)} length, rounded up.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-y border-line text-left text-sm">
            <thead>
              <tr className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">Product</th>
                <th scope="col" className="py-3 pr-4 font-medium">For 100 ft</th>
                <th scope="col" className="py-3 pr-4 font-medium">For 300 ft</th>
                <th scope="col" className="py-3 pr-4 font-medium">For 500 ft</th>
                <th scope="col" className="py-3 pr-4 font-medium">For 1,000 ft</th>
                <th scope="col" className="py-3 font-medium">Best for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sized.map((p) => (
                <tr key={p.slug}>
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    <a href={productPath(p)} className="text-ink underline hover:text-zone">{p.name}</a>
                  </th>
                  <td className="py-3 pr-4 text-ink">{units(100, p.lengthFt!)}</td>
                  <td className="py-3 pr-4 text-ink">{units(300, p.lengthFt!)}</td>
                  <td className="py-3 pr-4 text-ink">{units(500, p.lengthFt!)}</td>
                  <td className="py-3 pr-4 text-ink">{units(1000, p.lengthFt!)}</td>
                  <td className="py-3 text-muted">{p.bestFor[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
