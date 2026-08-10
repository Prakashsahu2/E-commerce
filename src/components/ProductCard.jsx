import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../data/products'
import StarRating from './StarRating'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const navigate = useNavigate()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const wished = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, selectedSize, product.colors[0], 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-link">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.name} loading="lazy" />
          {product.discount > 0 && (
            <span className="discount-badge">-{product.discount}%</span>
          )}
          {product.isNew && <span className="new-badge">New</span>}
          <button
            className={`wishlist-btn ${wished ? 'active' : ''}`}
            onClick={handleWishlist}
            aria-label="Add to wishlist"
          >
            <Heart size={20} fill={wished ? 'currentColor' : 'none'} />
          </button>
          <div className="product-actions">
            <button
              className="action-btn"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(`/products/${product.id}`)}}
              title="View"
            >
              <Eye size={18} />
            </button>
            <button className="action-btn add-btn" onClick={handleAddToCart} title="Add to cart">
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
        <div className="product-info">
          <span className="product-cat">{product.category} • {product.subCategory}</span>
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            <StarRating rating={product.rating} size={14} />
            <span className="rating-num">({product.reviews})</span>
          </div>
          <div className="product-price">
            <span className="sale-price">{formatPrice(product.price)}</span>
            <span className="original-price">{formatPrice(product.originalPrice)}</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
