import { useEffect, useState } from 'react'
import type { Product } from '../../data/catalog'
import AddToQuote from './AddToQuote'

/**
 * Size, color and option pickers for a product. The choices are added to the item name
 * on the quote list, so the request says exactly which version the buyer wants.
 * Every value is also in the page text, so it is readable without JavaScript.
 */
export default function OptionPicker({ product, onItemChange }: { product: Product; onItemChange?: (item: string) => void }) {
  const options = product.options ?? []
  const [picked, setPicked] = useState<Record<string, string>>({})
  const chosen = options.map((o) => picked[o.label]).filter(Boolean)
  const item = chosen.length ? `${product.name} (${chosen.join(', ')})` : product.name
  useEffect(() => onItemChange?.(item), [item, onItemChange])

  return (
    <div>
      {options.length > 0 && (
        <div className="mt-6 space-y-4" data-options>
          {options.map((o) => (
            <fieldset key={o.label}>
              <legend className="tcs-mono text-xs uppercase tracking-[0.08em] text-muted">{o.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {o.values.map((v) => {
                  const on = picked[o.label] === v
                  return (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPicked((p) => ({ ...p, [o.label]: on ? '' : v }))}
                      className={`rounded-md border px-3 py-1.5 text-sm transition ${
                        on ? 'border-zone bg-zone-soft font-semibold text-ink' : 'border-line bg-surface text-ink hover:border-zone'
                      }`}
                    >
                      {v}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ))}
          <p className="text-sm text-muted">
            Pick what you need, or leave it open and tell us the job. Need a size or option that is not listed? Put it
            in the quote notes.
          </p>
        </div>
      )}
      <AddToQuote item={item} />
    </div>
  )
}
