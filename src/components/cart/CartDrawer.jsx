import { useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/format'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import CartLine from './CartLine'
import CheckoutForm from './CheckoutForm'
import ThankYou from './ThankYou'

export default function CartDrawer({ open, onClose }) {
  const { lines, updateQuantity, removeLine, total } = useCart()
  const [checkout, setCheckout] = useState(false)
  const [thankYouUrl, setThankYouUrl] = useState('')
  const drawerRef = useRef(null)

  if (!open) return null

  const closeDrawer = () => {
    setCheckout(false)
    setThankYouUrl('')
    onClose()
  }

  const submitCheckout = (form) => {
    const url = buildWhatsAppUrl(lines, form)
    setThankYouUrl(url)
    window.setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer')
    }, 2500)
  }

  return (
    <div className="fixed inset-0 z-[65] flex justify-end bg-ink/45">
      <button type="button" aria-label="Close cart" onClick={closeDrawer} className="absolute inset-0" />
      <aside ref={drawerRef} role="dialog" aria-modal="true" aria-label="Shopping cart" className="relative h-full w-full max-w-md overflow-y-auto bg-ivory px-5 py-5 shadow-2xl">
        {thankYouUrl ? (
          <ThankYou url={thankYouUrl} onClose={closeDrawer} />
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-gold-soft pb-4">
              <h2 className="font-display text-2xl font-bold">{checkout ? 'Checkout' : 'Your Cart'}</h2>
              <button type="button" aria-label="Close cart" onClick={closeDrawer} className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/60"><X className="h-5 w-5" /></button>
            </div>
            {lines.length === 0 ? (
              <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
                <p className="font-display text-xl">Your cart is empty.</p>
                <p className="mt-2 text-sm text-umber">Browse the collection or chat with us on WhatsApp.</p>
                <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
              </div>
            ) : checkout ? (
              <div className="py-5"><CheckoutForm onSubmit={submitCheckout} onBack={() => setCheckout(false)} /></div>
            ) : (
              <>
                <div>{lines.map((line) => <CartLine key={line.id} line={line} onQuantity={updateQuantity} onRemove={removeLine} />)}</div>
                <div className="sticky bottom-0 mt-4 border-t border-gold-soft bg-ivory py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Subtotal</span>
                    <span className="font-semibold">{formatNaira(total)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between font-display text-xl">
                    <span>Total</span>
                    <span className="text-gold-deep">{formatNaira(total)}</span>
                  </div>
                  <p className="mt-2 text-center text-xs text-umber">Instant pick up in Ibadan. Nationwide delivery.</p>
                  <button type="button" onClick={() => setCheckout(true)} className="mt-4 h-12 w-full rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-sm font-semibold">Checkout</button>
                </div>
              </>
            )}
          </>
        )}
      </aside>
    </div>
  )
}
