import { useState } from 'react'
import { readStorage, writeStorage } from '../../utils/storage'

export default function CheckoutForm({ onSubmit, onBack }) {
  const [saved] = useState(() => readStorage('temitee-checkout', {}))
  const [form, setForm] = useState({
    name: saved.name || '',
    phone: saved.phone || '',
    fulfillment: saved.fulfillment || 'delivery',
    city: saved.city || '',
    address: saved.address || '',
    orderNote: saved.orderNote || '',
  })
  const [errors, setErrors] = useState({})

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Enter your name.'
    if (!form.phone.trim()) nextErrors.phone = 'Enter your phone number.'
    if (form.fulfillment === 'delivery') {
      if (!form.city.trim()) nextErrors.city = 'Enter your city.'
      if (!form.address.trim()) nextErrors.address = 'Enter your full delivery address.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      writeStorage('temitee-checkout', form)
      onSubmit(form)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <button type="button" onClick={onBack} className="text-xs font-semibold text-gold-deep">← Back to cart</button>
      <div>
        <label htmlFor="checkout-name" className="mb-1.5 block text-xs font-semibold">Name</label>
        <input id="checkout-name" value={form.name} onChange={(event) => setField('name', event.target.value)} className="h-12 w-full rounded-xl border border-gold-soft bg-ivory px-3 text-sm" />
        {errors.name && <p className="mt-1 text-xs text-rose">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-semibold">Phone</label>
        <input id="checkout-phone" value={form.phone} onChange={(event) => setField('phone', event.target.value)} className="h-12 w-full rounded-xl border border-gold-soft bg-ivory px-3 text-sm" />
        {errors.phone && <p className="mt-1 text-xs text-rose">{errors.phone}</p>}
      </div>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold">Pickup or delivery</legend>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['delivery', 'Delivery'],
            ['pickup', 'Pickup in Ibadan'],
          ].map(([value, label]) => (
            <label key={value} className={`flex min-h-16 cursor-pointer items-center rounded-xl border px-3 text-xs ${form.fulfillment === value ? 'border-gold-deep bg-gold-soft/30' : 'border-gold-soft'}`}>
              <input type="radio" name="fulfillment" value={value} checked={form.fulfillment === value} onChange={() => setField('fulfillment', value)} className="mr-2 accent-gold-deep" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {form.fulfillment === 'pickup' ? (
        <p className="rounded-xl bg-blush/50 p-3 text-xs leading-5 text-umber">Items are available for instant pick up. We'll confirm the pickup details on WhatsApp.</p>
      ) : (
        <>
          <div>
            <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-semibold">City</label>
            <input id="checkout-city" value={form.city} onChange={(event) => setField('city', event.target.value)} className="h-12 w-full rounded-xl border border-gold-soft bg-ivory px-3 text-sm" />
            {errors.city && <p className="mt-1 text-xs text-rose">{errors.city}</p>}
          </div>
          <div>
            <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-semibold">Full delivery address</label>
            <textarea id="checkout-address" value={form.address} onChange={(event) => setField('address', event.target.value)} className="h-20 w-full resize-none rounded-xl border border-gold-soft bg-ivory p-3 text-sm" />
            {errors.address && <p className="mt-1 text-xs text-rose">{errors.address}</p>}
          </div>
        </>
      )}
      <div>
        <label htmlFor="checkout-note" className="mb-1.5 block text-xs font-semibold">Order note <span className="font-normal text-umber">(optional)</span></label>
        <textarea id="checkout-note" value={form.orderNote} onChange={(event) => setField('orderNote', event.target.value)} className="h-20 w-full resize-none rounded-xl border border-gold-soft bg-ivory p-3 text-sm" />
      </div>
      <button type="submit" className="h-12 w-full rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-sm font-semibold">Send Order on WhatsApp</button>
    </form>
  )
}
