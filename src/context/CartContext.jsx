import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { cartTotal, lineTotal } from '../utils/pricing'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => readStorage('temitee-cart', []))

  useEffect(() => writeStorage('temitee-cart', lines), [lines])

  const addLine = (line) => {
    setLines((current) => {
      const next = [...current]
      const index = next.findIndex((item) =>
        item.product.id === line.product.id &&
        JSON.stringify(item.selections) === JSON.stringify(line.selections) &&
        item.note === line.note,
      )
      if (index >= 0) {
        next[index] = { ...next[index], quantity: Math.min(99, next[index].quantity + line.quantity) }
      } else {
        next.push({ ...line, id: `${line.product.id}-${Date.now()}-${Math.random().toString(36).slice(2)}` })
      }
      return next
    })
  }

  const updateQuantity = (id, quantity) => {
    setLines((current) => current.map((line) =>
      line.id === id ? { ...line, quantity: Math.max(1, Math.min(99, quantity)) } : line,
    ))
  }

  const removeLine = (id) => setLines((current) => current.filter((line) => line.id !== id))
  const clearCart = () => setLines([])
  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const total = useMemo(() => cartTotal(lines), [lines])

  const value = { lines, addLine, updateQuantity, removeLine, clearCart, count, total, lineTotal }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
