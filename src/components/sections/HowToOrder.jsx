import { copy } from '../../data/copy'

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="bg-ivory px-5 py-16 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{copy.howToOrder.title}</h2>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {copy.howToOrder.steps.map((step, index) => (
            <article key={step} className="rounded-2xl border border-gold-soft bg-cream p-6">
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-gold font-display font-bold text-ink">{index + 1}</span>
              <p className="mt-4 text-sm leading-6 text-umber">{step}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
