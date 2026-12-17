import { ArrowRight, Gem, Search } from 'lucide-react'
import { categories } from '../../data/categories'
import { copy } from '../../data/copy'
import { formatNaira } from '../../utils/format'

export default function CategoryCards({ onOpenCategory, onOpenSearch }) {
  return (
    <section id="categories" className="bg-cream px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <button type="button" onClick={onOpenSearch} className="mb-6 flex h-12 w-full items-center gap-3 rounded-full border border-gold-soft bg-ivory px-5 text-left text-sm text-umber">
          <Search className="h-5 w-5 text-gold-deep" /> Search the collection
        </button>
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">{copy.categories.title}</h2>
          <p className="mt-2 text-sm text-umber">{copy.categories.sub}</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {categories.map((category) => (
            <button key={category.id} type="button" onClick={() => onOpenCategory(category)} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold-soft text-left shadow-[0_10px_28px_rgba(74,59,48,0.08)] md:aspect-[4/5]" aria-label={`Open ${category.title}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-cream to-blush" />
              <Gem className="absolute left-1/2 top-1/3 h-10 w-10 -translate-x-1/2 text-gold" />
              <img src={`/images/${category.image}`} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} className="relative h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-cream md:p-5">
                <h3 className="font-display text-lg font-bold leading-tight md:text-2xl">{category.title}</h3>
                <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-cream/85 md:text-xs">{category.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gold-soft">From {formatNaira(category.fromPrice)}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-soft bg-cream/10"><ArrowRight className="h-4 w-4" /></span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
