import { useState } from 'react'
import { Gem } from 'lucide-react'
import { optionGroups } from '../../data/options'
import { formatNaira } from '../../utils/format'
import { fromPrice } from '../../utils/pricing'
import QuantityCounter from './QuantityCounter'
import { useCart } from '../../context/CartContext'

export default function ProductCard({ product, onCustomize }) {
  const [quantity, setQuantity] = useState(1)
  const { addLine } = useCart()
  const groupChoices = product.groups.flatMap((groupId) => optionGroups[groupId]?.choices || [])
  const swatches = [...new Set(groupChoices.map((choice) => choice.swatch).filter(Boolean))]
  const differs = groupChoices.length > 0 && new Set(groupChoices.map((choice) => choice.price)).size > 1

  return (
    <article className="overflow-hidden rounded-2xl border border-gold-soft bg-ivory shadow-[0_10px_28px_rgba(74,59,48,0.08)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-cream to-blush">
        <Gem className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-gold" />
        <img src={`/images/${product.image}`} alt={product.name} onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
      </div>
      <div className="p-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-deep">{product.category}</p>
        <h3 className="mt-1 min-h-11 font-display text-base font-bold leading-tight text-ink">{product.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-umber">{product.description}</p>
        <p className="mt-3 font-sans text-sm font-semibold text-gold-deep">
          {differs ? 'From ' : ''}{formatNaira(differs ? fromPrice(product) : product.price)}
        </p>
        {swatches.length > 0 && (
          <div className="mt-2 flex gap-1.5" aria-label="Available colours">
            {swatches.map((swatch) => <span key={swatch} className="h-4 w-4 rounded-full border border-ink/20" style={{ backgroundColor: swatch }} />)}
          </div>
        )}
        <div className="mt-3 flex flex-col gap-2">
          <QuantityCounter quantity={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} />
          <button type="button" onClick={() => product.groups.length ? onCustomize(product) : addLine({ product, selections: {}, quantity, note: '' })} className="h-10 rounded-full border border-gold-deep text-xs font-semibold">Add to Cart</button>
          {product.groups.length > 0 && (
            <button type="button" onClick={() => onCustomize(product)} className="h-10 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-xs font-semibold text-ink">Customize</button>
          )}
        </div>
      </div>
    </article>
  )
}
