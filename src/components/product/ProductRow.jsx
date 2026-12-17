import { useState } from 'react'
import { Gem } from 'lucide-react'
import { formatNaira } from '../../utils/format'
import { fromPrice } from '../../utils/pricing'
import QuantityCounter from './QuantityCounter'
import { useCart } from '../../context/CartContext'

export default function ProductRow({ product, onCustomize }) {
  const [quantity, setQuantity] = useState(1)
  const { addLine } = useCart()
  return (
    <article className="flex gap-3 rounded-2xl border border-gold-soft bg-ivory p-3">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream to-blush">
        <Gem className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-gold" />
        <img src={`/images/${product.image}`} alt={product.name} onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-sm font-bold leading-tight">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-umber">{product.description}</p>
        <p className="mt-1 text-sm font-semibold text-gold-deep">{formatNaira(fromPrice(product))}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <QuantityCounter quantity={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} />
          <button type="button" onClick={() => product.groups.length ? onCustomize(product) : addLine({ product, selections: {}, quantity, note: '' })} className="h-10 rounded-full border border-gold-deep px-3 text-xs font-semibold">Add to Cart</button>
          {product.groups.length > 0 && <button type="button" onClick={() => onCustomize(product)} className="h-10 rounded-full bg-gold px-3 text-xs font-semibold">Customize</button>}
        </div>
      </div>
    </article>
  )
}
