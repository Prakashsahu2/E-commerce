import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { useToast } from './ToastContext'

const WishlistContext = createContext()
export const useWishlist = () => useContext(WishlistContext)

const STORAGE_KEY = 'fashionhub_wishlist'

const loadWishlist = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE': {
      const exists = state.some((i) => i.id === action.payload.id)
      if (exists) return state.filter((i) => i.id !== action.payload.id)
      return [...state, action.payload]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload)
    default:
      return state
  }
}

export const WishlistProvider = ({ children }) => {
  const [wishlist, dispatch] = useReducer(reducer, undefined, loadWishlist)
  const { showToast } = useToast()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = (product) => {
    const exists = wishlist.some((i) => i.id === product.id)
    dispatch({ type: 'TOGGLE', payload: product })
    showToast(exists ? 'Removed from wishlist' : 'Added to wishlist', exists ? 'info' : 'success')
  }

  const isInWishlist = (id) => wishlist.some((i) => i.id === id)
  const removeFromWishlist = (id) => {
    dispatch({ type: 'REMOVE', payload: id })
    showToast('Removed from wishlist', 'info')
  }

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isInWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

