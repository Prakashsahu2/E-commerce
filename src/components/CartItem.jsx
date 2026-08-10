import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, Heart, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../data/products'

const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeFromCart } = useCart()
  const { toggleWishlist } = useWishlist()

  return (
    <div className="cart-item">
      <Link to={`/products/${item.id}`} className="cart-item-img">
        <img src={item.image} alt={item.name} />
      </Link>
      <div className="cart-item-info">
        <h4><Link to={`/products/${item.id}`}>{item.name}</Link></h4>
        <div className="cart-item-meta">
          <span>Size: <strong>{item.size}</strong></span>
          <span>Color: <strong>{item.color}</strong></span>
        </div>
        <div className="cart-item-price">
          <span className="sale-price">{formatPrice(item.price)}</span>
          <span className="original-price">{formatPrice(item.originalPrice)}</span>
        </div>
        <div className="cart-item-actions">
          <div className="qty-selector">
            <button onClick={() => decreaseQty(item.key)} disabled={item.quantity <= 1} aria-label="Decrease">
              <Minus size={16} />
            </button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.key)} aria-label="Increase">
              <Plus size={16} />
            </button>
          </div>
          <button className="cart-action-btn" onClick={() => toggleWishlist(item)}>
            <Heart size={16} /> Move to Wishlist
          </button>
          <button className="cart-action-btn danger" onClick={() => removeFromCart(item.key)}>
            <Trash2 size={16} /> Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">
        <strong>{formatPrice(item.price * item.quantity)}</strong>
        <button className="mobile-remove" onClick={() => removeFromCart(item.key)} aria-label="Remove">
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default CartItem
