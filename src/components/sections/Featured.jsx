import { copy } from '../../data/copy'
import { featuredIds, products } from '../../data/products'
import ProductCard from '../product/ProductCard'

export default function Featured({ onCustomize }) {
  const featured = featuredIds.map((id) => products.find((product) => product.id === id)).filter(Boolean)
  return (
    <section id="featured" className="bg-ivory px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{copy.featured.title}</h2>
          <p className="mt-2 text-sm text-umber">{copy.featured.sub}</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
          {featured.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </div>
    </section>
  )
}
