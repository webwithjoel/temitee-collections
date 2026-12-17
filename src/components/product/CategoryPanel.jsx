import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { products } from '../../data/products'
import ProductRow from './ProductRow'

export default function CategoryPanel({ category, onClose, onCustomize }) {
  const [query, setQuery] = useState('')
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const categoryProducts = products.filter((product) => (
    product.category === category.id &&
    `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase())
  ))
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 md:items-center md:p-6" role="dialog" aria-modal="true" aria-label={`${category.title} products`}>
      <button type="button" aria-label={`Close ${category.title}`} className="absolute inset-0" onClick={onClose} />
      <div className="relative max-h-[86vh] w-full overflow-y-auto rounded-t-3xl bg-cream p-4 shadow-2xl md:max-w-2xl md:rounded-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between bg-cream pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold">{category.title}</h2>
            <p className="text-xs text-umber">{category.description}</p>
          </div>
          <button type="button" aria-label={`Close ${category.title}`} onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-gold-soft"><X className="h-5 w-5" /></button>
        </div>
        <label className="mb-3 flex h-11 items-center gap-2 rounded-full border border-gold-soft bg-ivory px-4">
          <Search className="h-4 w-4 text-gold-deep" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this category" className="w-full bg-transparent text-sm outline-none" />
        </label>
        <div className="space-y-3">
          {categoryProducts.map((product) => <ProductRow key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </div>
    </div>
  )
}
