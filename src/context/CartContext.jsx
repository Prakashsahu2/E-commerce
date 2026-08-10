import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { useToast } from './ToastContext'

const CartContext = createContext()
export const useCart = () => useContext(CartContext)

const STORAGE_KEY = 'fashionhub_cart'

const loadCart = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(
        (i) => i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
      )
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        )
      }
      return [...state, { ...action.payload, quantity: action.payload.quantity }]
    }
    case 'INCREASE':
      return state.map((i) =>
        i.key === action.payload ? { ...i, quantity: i.quantity + 1 } : i
      )
    case 'DECREASE':
      return state.map((i) =>
        i.key === action.payload && i.quantity > 1
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
    case 'REMOVE':
      return state.filter((i) => i.key !== action.payload)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(reducer, undefined, loadCart)
  const { showToast } = useToast()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (product, size, color, quantity = 1) => {
    const key = `${product.id}-${size}-${color}`
    dispatch({ type: 'ADD', payload: { ...product, size, color, quantity, key, price: Number(product.price) } })
    showToast('Added to cart')
  }

  const increaseQty = (key) => dispatch({ type: 'INCREASE', payload: key })
  const decreaseQty = (key) => dispatch({ type: 'DECREASE', payload: key })
  const removeFromCart = (key) => {
    dispatch({ type: 'REMOVE', payload: key })
    showToast('Removed from cart', 'info')
  }
  const clearCart = () => dispatch({ type: 'CLEAR' })

  const totalCount = cart.reduce((s, i) => s + i.quantity, 0)
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)
  const productDiscount = cart.reduce(
    (s, i) => s + (i.originalPrice - i.price) * i.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart, totalCount, subtotal, productDiscount }}
    >
      {children}
    </CartContext.Provider>
  )
}

