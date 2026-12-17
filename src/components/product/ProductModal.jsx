import { useEffect, useRef, useState } from 'react'
import { Gem, X } from 'lucide-react'
import { optionGroups } from '../../data/options'
import { formatNaira } from '../../utils/format'
import { lineTotal, missingRequired, unitPrice } from '../../utils/pricing'
import OptionGroup from './OptionGroup'
import QuantityCounter from './QuantityCounter'

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selections, setSelections] = useState({})
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')
  const modalRef = useRef(null)

  useEffect(() => {
    if (!product) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    const focusTimer = window.setTimeout(() => modalRef.current?.focus(), 0)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      window.clearTimeout(focusTimer)
    }
  }, [product, onClose])

  if (!product) return null

  const selectedChoice = (product.groups || [])
    .map((groupId) => optionGroups[groupId]?.choices.find((choice) => choice.id === selections[groupId]))
    .find((choice) => choice?.image)
  const image = selectedChoice?.image || product.image
  const missing = missingRequired(product, selections)
  const line = { product, selections, quantity, note }

  const trapFocus = (event) => {
    if (event.key !== 'Tab') return
    const focusable = modalRef.current?.querySelectorAll('button, input, textarea, [href]')
    if (!focusable?.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 md:items-center md:p-6" role="presentation">
      <button type="button" aria-label={`Close ${product.name} customization`} className="absolute inset-0" onClick={onClose} />
      <div
        ref={modalRef}
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-label={`Customize ${product.name}`}
        onKeyDown={trapFocus}
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-cream shadow-2xl md:max-w-3xl md:rounded-3xl"
      >
        <button type="button" aria-label={`Close ${product.name} customization`} onClick={onClose} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-gold-soft bg-ivory">
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-[240px_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl bg-gradient-to-br from-cream to-blush md:aspect-auto md:min-h-[520px] md:rounded-l-3xl md:rounded-tr-none">
            <Gem className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-gold" />
            <img src={`/images/${image}`} alt={product.name} onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
          </div>

          <div className="p-5 pb-28 md:p-7 md:pb-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-deep">{product.category}</p>
            <h2 className="mt-1 pr-10 font-display text-2xl font-bold">{product.name}</h2>
            <p className="mt-2 text-sm leading-6 text-umber">{product.description}</p>
            <p className="mt-3 font-semibold text-gold-deep">{formatNaira(unitPrice(product, selections))}</p>

            <div className="mt-5 space-y-5">
              {(product.groups || []).map((groupId) => {
                const group = optionGroups[groupId]
                if (!group) return null
                return (
                  <div key={groupId}>
                    <OptionGroup
                      group={group}
                      selectedId={selections[groupId]}
                      onSelect={(choiceId) => setSelections((current) => ({ ...current, [groupId]: choiceId }))}
                    />
                    {groupId === 'wcolor' && <p className="mt-2 text-xs text-umber">Available in silver and gold.</p>}
                    {groupId === 'wstyle' && <p className="mt-2 text-xs text-umber">Both styles include a box, wristwatch and bracelets.</p>}
                  </div>
                )
              })}

              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Note</span>
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Anything we should know? Preferred colour, size, gift message..."
                  className="h-24 w-full resize-none rounded-xl border border-gold-soft bg-ivory p-3 text-sm"
                />
              </label>

              <div>
                <p className="mb-2 text-sm font-semibold">Quantity</p>
                <QuantityCounter quantity={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-gold-soft bg-ivory/95 px-4 py-3 backdrop-blur">
          <div>
            <p className="text-xs text-umber">Total</p>
            <p className="font-display text-xl font-bold text-gold-deep">{formatNaira(lineTotal(line))}</p>
          </div>
          <button
            type="button"
            disabled={missing.length > 0}
            onClick={() => onAddToCart(line)}
            className="h-12 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-5 text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
