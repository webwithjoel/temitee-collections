import { Check } from 'lucide-react'

export default function ThankYou({ url, onClose }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-soft">
        <Check className="h-8 w-8 text-gold-deep" />
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold">Thank you!</h2>
      <p className="mt-3 max-w-sm text-sm leading-6 text-umber">Your order is ready for WhatsApp. Opening WhatsApp now.</p>
      <a href={url} target="_blank" rel="noreferrer" className="mt-7 flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-6 text-sm font-semibold">Open WhatsApp now</a>
      <button type="button" onClick={onClose} className="mt-3 h-11 text-sm font-semibold text-umber">Keep shopping</button>
    </div>
  )
}
