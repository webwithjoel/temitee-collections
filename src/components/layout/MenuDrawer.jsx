import { Camera, Music2, MessageCircle, Users, X } from 'lucide-react'

const links = [
  ['Shop by Category', '#categories'],
  ['Featured', '#featured'],
  ['Why Choose Us', '#why-choose'],
  ['About', '#about'],
  ['How to Order', '#how-to-order'],
]

export default function MenuDrawer({ open, onClose }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/45" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label="Navigation menu" className="absolute left-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-ivory px-5 py-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gold-soft pb-4">
          <a href="/" className="flex items-center gap-2" onClick={onClose}>
            <img src="/images/logo-mark.png" alt="" className="h-8 w-8" />
            <span>
              <span className="block font-display text-lg font-bold tracking-[0.18em]">TEMITEE</span>
              <span className="-mt-1 block text-right font-script text-xl text-gold-deep">Collections</span>
            </span>
          </a>
          <button type="button" aria-label="Close menu" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/60"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex flex-col py-5">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={onClose} className="border-b border-gold-soft/50 py-4 font-display text-xl text-ink">{label}</a>
          ))}
        </nav>
        <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep font-semibold text-ink"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
        <div className="mt-5 flex justify-center gap-3">
          <a href="https://instagram.com/temiteecollections" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft"><Camera className="h-5 w-5" /></a>
          <a href="https://www.tiktok.com/@temiteecollections" target="_blank" rel="noreferrer" aria-label="TikTok" className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft"><Music2 className="h-5 w-5" /></a>
          <a href="https://facebook.com/OlosundeTosinRhoda" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft"><Users className="h-5 w-5" /></a>
        </div>
        <p className="mt-6 text-center text-xs text-umber">Instant pick up in Ibadan · Nationwide delivery</p>
      </aside>
    </div>
  )
}
