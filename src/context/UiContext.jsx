import { createContext, useContext, useEffect, useState } from 'react'

const UiContext = createContext(null)

export function UiProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(null)
  const [modalProduct, setModalProduct] = useState(null)

  const anyOverlayOpen = menuOpen || searchOpen || cartOpen || Boolean(categoryOpen) || Boolean(modalProduct)

  useEffect(() => {
    if (!anyOverlayOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      setSearchOpen(false)
      setCartOpen(false)
      setCategoryOpen(null)
      setModalProduct(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [anyOverlayOpen])

  return (
    <UiContext.Provider value={{
      menuOpen, setMenuOpen,
      searchOpen, setSearchOpen,
      cartOpen, setCartOpen,
      categoryOpen, setCategoryOpen,
      modalProduct, setModalProduct,
      anyOverlayOpen,
    }}>
      {children}
    </UiContext.Provider>
  )
}

export function useUi() {
  const context = useContext(UiContext)
  if (!context) throw new Error('useUi must be used inside UiProvider')
  return context
}
