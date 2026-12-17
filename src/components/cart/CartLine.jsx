import { Trash2 } from 'lucide-react'
import { optionGroups } from '../../data/options'
import { formatNaira } from '../../utils/format'
import { lineTotal } from '../../utils/pricing'
import QuantityCounter from '../product/QuantityCounter'

export default function CartLine({ line, onQuantity, onRemove }) {
  const selectedChoice = (line.product.groups || [])
    .map((groupId) => optionGroups[groupId]?.choices.find((choice) => choice.id === line.selections?.[groupId]))
    .find((choice) => choice?.image)
  const image = selectedChoice?.image || line.product.image
  const options = (line.product.groups || []).map((groupId) => {
    const choice = optionGroups[groupId]?.choices.find((item) => item.id === line.selections?.[groupId])
    return choice ? `${optionGroups[groupId].label}: ${choice.label}` : null
  }).filter(Boolean).join(' · ')

  return (
    <article className="flex gap-3 border-b border-gold-soft/60 py-4">
      <img src={`/images/${image}`} alt={line.product.name} className="h-20 w-16 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold">{line.product.name}</h3>
        {options && <p className="mt-1 text-xs text-umber">{options}</p>}
        {line.note && <p className="mt-1 line-clamp-1 text-xs italic text-umber">Note: {line.note}</p>}
        <div className="mt-2 flex items-center justify-between gap-2">
          <QuantityCounter quantity={line.quantity} onChange={(value) => onQuantity(line.id, value)} label={`Quantity for ${line.product.name}`} />
          <p className="text-sm font-semibold text-gold-deep">{formatNaira(lineTotal(line))}</p>
        </div>
      </div>
      <button type="button" aria-label={`Remove ${line.product.name}`} onClick={() => onRemove(line.id)} className="h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-blush/60">
        <Trash2 className="mx-auto h-4 w-4" />
      </button>
    </article>
  )
}
