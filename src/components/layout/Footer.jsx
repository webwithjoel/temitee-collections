import { Camera, MapPin, MessageCircle, Music2, Users } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink px-5 py-12 text-cream">
      <div className="mx-auto max-w-7xl text-center">
        <div className="flex items-center justify-center gap-3">
          <img src="/images/logo-mark.png" alt="" className="h-9 w-9" />
          <div>
            <span className="block font-display text-xl font-bold tracking-[0.18em]">TEMITEE</span>
            <span className="-mt-1 block font-script text-2xl text-gold-soft">Collections</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-gold-soft">Accessories that make you shine.</p>
        <div className="mt-6 flex justify-center gap-3">
          <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-gold-deep"><MessageCircle className="h-5 w-5" /></a>
          <a href="https://instagram.com/temiteecollections" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-gold-deep"><Camera className="h-5 w-5" /></a>
          <a href="https://www.tiktok.com/@temiteecollections" target="_blank" rel="noreferrer" aria-label="TikTok" className="grid h-10 w-10 place-items-center rounded-full border border-gold-deep"><Music2 className="h-5 w-5" /></a>
          <a href="https://facebook.com/OlosundeTosinRhoda" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-gold-deep"><Users className="h-5 w-5" /></a>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-gold-soft"><MapPin className="h-4 w-4" /> Olodo, Ibadan, Oyo State, Nigeria</p>
        <p className="mt-2 text-xs text-gold-soft">Nationwide delivery</p>
        <p className="mt-6 text-xs text-cream/70">© 2026 Temitee Collections</p>
      </div>
    </footer>
  )
}
