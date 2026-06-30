import { createContext, useContext, useState, useCallback } from 'react'
import { MENU_ITEMS } from '../data/menu'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = useCallback((menuId, qty = 1) => {
    const dish = MENU_ITEMS.find((m) => m.id === menuId)
    if (!dish) return

    setItems((prev) => {
      const existing = prev.find((i) => i.id === menuId)
      if (existing) {
        return prev.map((i) =>
          i.id === menuId ? { ...i, qty: i.qty + qty } : i
        )
      }
      return [...prev, { ...dish, qty }]
    })
  }, [])

  const updateQty = useCallback((menuId, qty) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.id !== menuId))
      return
    }
    setItems((prev) =>
      prev.map((i) => (i.id === menuId ? { ...i, qty } : i))
    )
  }, [])

  const removeItem = useCallback((menuId) => {
    setItems((prev) => prev.filter((i) => i.id !== menuId))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQty, removeItem, clearCart, subtotal, itemCount }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
