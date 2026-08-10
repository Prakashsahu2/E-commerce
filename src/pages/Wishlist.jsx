import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, ArrowRight, X } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import StarRating from '../components/StarRating'

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [sizes, setSizes] = useState({})

  const moveToCart = (product) => {
    addToCart(product, sizes[product.id] || product.sizes[0], product.colors[0], 1)
    removeFromWishlist(product.id)
  }

  if (wishlist.length === 0) {
    return (
      <div className="page container empty-state">
        <Heart size={64} />
        <h2>Your wishlist is empty</h2>
        <p>Save your favorite items and find them here.</p>
        <Link to="/products" className="btn btn-primary">Explore Products <ArrowRight size={16} /></Link>
      </div>
    )
  }

  return (
    <div className="page container wishlist-page">
      <div className="page-title">
        <h1>My Wishlist <Heart size={24} fill="currentColor" /></h1>
        <span>{wishlist.length} items</span>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((product) => (
          <div key={product.id} className="wishlist-card">
            <button className="wishlist-remove" onClick={() => removeFromWishlist(product.id)} aria-label="Remove">
              <X size={18} />
            </button>
            <Link to={`/products/${product.id}`} className="wishlist-img">
              <img src={product.image} alt={product.name} />
            </Link>
            <div className="wishlist-info">
              <span className="product-cat">{product.subCategory}</span>
              <h3>{product.name}</h3>
              <div className="product-rating">
                <StarRating rating={product.rating} size={14} />
                <span className="rating-num">({product.reviews})</span>
              </div>
              <div className="product-price">
                <span className="sale-price">{formatPrice(product.price)}</span>
                <span className="original-price">{formatPrice(product.originalPrice)}</span>
              </div>
              <select
                className="size-select"
                value={sizes[product.id] || product.sizes[0]}
                onChange={(e) => setSizes((s) => ({ ...s, [product.id]: e.target.value }))}
              >
                {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn btn-primary btn-full" onClick={() => moveToCart(product)}>
                <ShoppingCart size={16} /> Move to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
