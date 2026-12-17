import { copy } from '../../data/copy'

export default function FinalCta() {
  return (
    <section className="bg-blush px-5 py-14 text-center">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{copy.finalCta.title}</h2>
        <p className="mt-3 text-sm leading-6 text-umber">{copy.finalCta.sub}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="https://wa.me/2348168592107" target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-6 text-sm font-semibold text-ink">Chat on WhatsApp</a>
          <a href="#categories" className="flex h-12 items-center justify-center rounded-full border border-gold-deep px-6 text-sm font-semibold">Shop the Collection</a>
        </div>
      </div>
    </section>
  )
}
