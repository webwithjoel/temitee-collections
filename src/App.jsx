import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import MenuDrawer from './components/layout/MenuDrawer'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import StatStrip from './components/sections/StatStrip'
import CategoryCards from './components/sections/CategoryCards'
import Featured from './components/sections/Featured'
import WhyChoose from './components/sections/WhyChoose'
import About from './components/sections/About'
import HowToOrder from './components/sections/HowToOrder'
import FinalCta from './components/sections/FinalCta'
import CategoryPanel from './components/product/CategoryPanel'
import ProductModal from './components/product/ProductModal'
import SearchOverlay from './components/layout/SearchOverlay'
import CartDrawer from './components/cart/CartDrawer'
import { useCart } from './context/CartContext'
import { useUi } from './context/UiContext'

function App() {
  const { addLine } = useCart()
  const ui = useUi()
  const {
    menuOpen, setMenuOpen, searchOpen, setSearchOpen,
    cartOpen, setCartOpen, categoryOpen, setCategoryOpen,
    modalProduct, setModalProduct, anyOverlayOpen,
  } = ui

  const addAndCloseModal = (line) => {
    addLine(line)
    setModalProduct(null)
  }

  const addDirect = (line) => addLine(line)

  return (
    <div className="min-h-screen bg-cream">
      <AnnouncementBar />
      <Header onMenuOpen={() => setMenuOpen(true)} onSearchOpen={() => setSearchOpen(true)} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <StatStrip />
        <CategoryCards onOpenCategory={setCategoryOpen} onOpenSearch={() => setSearchOpen(true)} />
        <Featured onCustomize={(product) => {
          setCategoryOpen(null)
          setModalProduct(product)
        }} />
        <WhyChoose />
        <About />
        <HowToOrder />
        <FinalCta />
      </main>
      {categoryOpen && (
        <CategoryPanel
          category={categoryOpen}
          onClose={() => setCategoryOpen(null)}
          onCustomize={(product) => {
            setCategoryOpen(null)
            setModalProduct(product)
          }}
        />
      )}
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={addAndCloseModal}
      />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onCustomize={setModalProduct}
        onAdd={addDirect}
      />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Footer />
      <FloatingWhatsApp hidden={anyOverlayOpen} />
    </div>
  )
}

export default App
