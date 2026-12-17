import { Gem, Palette, Wallet, MessageCircle, HeartHandshake } from 'lucide-react'
import { copy } from '../../data/copy'

const icons = [Gem, Palette, Wallet, MessageCircle, HeartHandshake]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="bg-ink px-5 py-16 text-cream md:py-20">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="font-display text-3xl font-bold text-gold-soft md:text-4xl">{copy.whyChoose.title}</h2>
        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {copy.whyChoose.points.map((point, index) => {
            const Icon = icons[index]
            return (
              <div key={point} className="rounded-2xl border border-gold-deep/60 px-4 py-6">
                <Icon className="mx-auto h-7 w-7 text-gold" />
                <p className="mt-3 text-sm font-medium">{point}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
