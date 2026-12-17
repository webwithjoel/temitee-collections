export default function QuantityCounter({ quantity, onChange, label = 'Quantity' }) {
  const update = (value) => onChange(Math.max(1, Math.min(99, Number(value) || 1)))
  return (
    <div className="inline-flex h-10 items-center rounded-full border border-gold-soft bg-ivory" aria-label={label}>
      <button type="button" aria-label={`Decrease ${label}`} onClick={() => update(quantity - 1)} className="h-full w-10 text-lg">−</button>
      <input aria-label={label} type="number" min="1" max="99" value={quantity} onChange={(event) => update(event.target.value)} className="h-full w-10 border-x border-gold-soft/60 text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
      <button type="button" aria-label={`Increase ${label}`} onClick={() => update(quantity + 1)} className="h-full w-10 text-lg">+</button>
    </div>
  )
}
