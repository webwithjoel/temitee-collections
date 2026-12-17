import { Gem } from 'lucide-react'
import { copy } from '../../data/copy'
import { site } from '../../data/site'

export default function About() {
  return (
    <section id="about" className="bg-cream px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
        <div className="mx-auto w-full max-w-sm rounded-[2rem] border-2 border-gold-soft bg-blush p-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-cream to-blush">
            <Gem className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-gold" />
            <img src="/images/owner.jpg" alt="Tosin, founder of Temitee Collections" onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
          </div>
        </div>
        <div className="text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">{copy.about.title}</p>
          <h2 className="mt-2 font-display text-4xl font-bold">{site.owner}</h2>
          <p className="mt-5 text-sm leading-7 text-umber">Hello, I'm {site.owner} of Temitee Collections. In June 2026 we celebrated one year of style, trust and love, and it all started as a dream. I'm grateful to every customer who stood by me.</p>
          <blockquote className="mt-5 border-l-2 border-gold-soft pl-4 font-script text-2xl text-gold-deep md:text-3xl">"You didn't just buy jewelry from me, you believed in my small business and helped me grow."</blockquote>
          <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-6 text-sm font-semibold text-ink">Chat with {site.owner}</a>
        </div>
      </div>
    </section>
  )
}
