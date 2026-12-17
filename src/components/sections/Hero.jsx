import { Gem } from 'lucide-react'
import { copy } from '../../data/copy'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream px-5 py-12 md:py-20">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blush/70 blur-3xl md:left-[70%]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <div className="text-center md:text-left">
          <p className="font-script text-2xl text-gold-deep">{copy.hero.script}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink md:text-6xl">{copy.hero.headline}</h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-umber md:mx-0 md:text-base">{copy.hero.sub}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a href="#categories" className="flex h-12 items-center justify-center rounded-full border border-gold-deep px-6 text-sm font-semibold">Shop the Collection</a>
            <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-6 text-sm font-semibold text-ink">Order on WhatsApp</a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md rounded-[2.5rem] border border-gold-soft bg-blush/40 p-3 shadow-[0_20px_50px_rgba(74,59,48,0.12)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-gold bg-gradient-to-br from-cream to-blush">
            <Gem className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-gold" />
            <img src="/images/knot-set.jpg" alt="Gold knot jewelry set" onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
