import { useEffect, useRef, useState } from 'react'
import { Gem, MessageCircle, Search, X } from 'lucide-react'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import { optionGroups } from '../../data/options'
import { formatNaira } from '../../utils/format'
import { fromPrice } from '../../utils/pricing'
import QuantityCounter from '../product/QuantityCounter'

export default function SearchOverlay({ open, onClose, onCustomize, onAdd }) {
  const [query, setQuery] = useState('')
  const [quantities, setQuantities] = useState({})
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 0)
  }, [open])
  if (!open) return null

  const normalized = query.trim().toLowerCase()
  const matches = normalized ? products.filter((product) => {
    const category = categories.find((item) => item.id === product.category)?.title || ''
    const options = (product.groups || []).flatMap((id) =>
      (optionGroups[id]?.choices || []).map((choice) => choice.label),
    ).join(' ')
    return `${product.name} ${category} ${options}`.toLowerCase().includes(normalized)
  }) : products

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-cream" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="sticky top-0 z-10 border-b border-gold-soft bg-cream/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-gold-deep" />
          <label className="sr-only" htmlFor="product-search">Search products</label>
          <input ref={inputRef} id="product-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, category or option" className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none" />
          <button type="button" aria-label="Close search" onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-soft"><X className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-5">
        {matches.length > 0 ? (
          <div className="space-y-3">
            {matches.map((product) => {
              const quantity = quantities[product.id] || 1
              return (
                <article key={product.id} className="flex gap-3 rounded-2xl border border-gold-soft bg-ivory p-3">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream to-blush">
                    <Gem className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-gold" />
                    <img src={`/images/${product.image}`} alt={product.name} onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-sm font-bold">{product.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-gold-deep">{formatNaira(fromPrice(product))}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <QuantityCounter quantity={quantity} onChange={(value) => setQuantities((current) => ({ ...current, [product.id]: value }))} label={`Quantity for ${product.name}`} />
                      {product.groups.length > 0 ? (
                        <button type="button" onClick={() => onCustomize(product)} className="h-10 rounded-full bg-gold px-3 text-xs font-semibold">Customize</button>
                      ) : (
                        <button type="button" onClick={() => onAdd({ product, selections: {}, quantity, note: '' })} className="h-10 rounded-full border border-gold-deep px-3 text-xs font-semibold">Add to Cart</button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="font-display text-xl">Can't find it?</p>
            <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-5 text-sm font-semibold">
              <MessageCircle className="h-5 w-5" /> Ask us on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
