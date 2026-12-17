import { Menu, Search, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useUi } from '../../context/UiContext'

export default function Header({ onMenuOpen, onSearchOpen }) {
  const { count } = useCart()
  const { setCartOpen } = useUi()
  return (
    <header className="sticky top-0 z-40 border-b border-gold-soft/70 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <button type="button" aria-label="Open menu" onClick={onMenuOpen} className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/60">
          <Menu className="h-5 w-5" />
        </button>
        <a href="/" aria-label="Temitee Collections home" className="flex items-center gap-2">
          <img src="/images/logo-mark.png" alt="" className="h-8 w-8 object-contain" />
          <span>
            <span className="block font-display text-lg font-bold tracking-[0.18em]">TEMITEE</span>
            <span className="-mt-1 block text-right font-script text-xl text-gold-deep">Collections</span>
          </span>
        </a>
        <div className="flex items-center gap-1">
          <button type="button" onClick={onSearchOpen} aria-label="Search products" className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush/60"><Search className="h-5 w-5" /></button>
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Shopping cart, ${count} items`} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-blush/60">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[10px] font-semibold text-white">{count}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
