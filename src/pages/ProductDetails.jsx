import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Heart, ShoppingCart, Minus, Plus, Truck, RefreshCcw, Zap, Info, Ruler } from 'lucide-react'
import { products, getProductById, formatPrice, subCategories } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import ProductGrid from '../components/ProductGrid'
import StarRating from '../components/StarRating'

const sizeGuide = ['Size', 'Chest', 'Length', 'Shoulder']
const sizeRows = [
  { size: 'XS', chest: '34"', length: '26"', shoulder: '15"' },
  { size: 'S', chest: '36"', length: '27"', shoulder: '16"' },
  { size: 'M', chest: '38"', length: '28"', shoulder: '17"' },
  { size: 'L', chest: '40"', length: '29"', shoulder: '18"' },
  { size: 'XL', chest: '42"', length: '30"', shoulder: '19"' },
  { size: 'XXL', chest: '44"', length: '31"', shoulder: '20"' }
]

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { showToast } = useToast()

  const [size, setSize] = useState(product?.sizes[0] || '')
  const [color, setColor] = useState(product?.colors[0] || '')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0])
      setColor(product.colors[0])
      setQty(1)
    }
  }, [id])

  if (!product) {
    return (
      <div className="empty-state page">
        <h2>Product not found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products" className="btn btn-primary">Back to Shop</Link>
      </div>
    )
  }

  const wished = isInWishlist(product.id)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, size, color, qty)
  }

  const handleBuyNow = () => {
    addToCart(product, size, color, qty)
    showToast('Proceeding to checkout')
    navigate('/checkout')
  }

  return (
    <div className="page container product-details-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to={`/${product.category.toLowerCase()}`}>{product.category}</Link> / <span>{product.name}</span>
      </div>

      <div className="product-detail-layout">
        <div className="product-gallery">
          <div className="main-image">
            <img src={product.image} alt={product.name} />
            <button className={`wishlist-btn big ${wished ? 'active' : ''}`} onClick={() => toggleWishlist(product)}>
              <Heart size={24} fill={wished ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="thumbnails">
            {[...new Set([product.image, product.image])].map((img, i) => (
              <div key={i} className={`thumb ${i === 0 ? 'active' : ''}`}>
                <img src={img} alt={`${product.name} ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="product-detail-info">
          <span className="product-cat">{product.category} • {product.subCategory}</span>
          {product.isNew && <span className="new-badge">NEW</span>}
          <h1>{product.name}</h1>
          <div className="product-rating-large">
            <StarRating rating={product.rating} size={18} />
            <span className="rating-num">{product.rating} | {product.reviews} reviews</span>
          </div>

          <div className="price-block">
            <span className="big-sale">{formatPrice(product.price)}</span>
            <span className="big-original">{formatPrice(product.originalPrice)}</span>
            <span className="big-discount">({product.discount}% OFF)</span>
          </div>
          <p className="tax-note">Inclusive of all taxes</p>

          <p className="product-description">{product.description}</p>

          <div className="option-group">
            <h4>Select Size</h4>
            <div className="size-options">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-option ${size === s ? 'active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <h4>Select Color</h4>
            <div className="color-options">
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={`color-option ${color === c ? 'active' : ''}`}
                  style={{ backgroundColor: c.toLowerCase() }}
                  title={c}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>

          <div className="option-group">
            <h4>Quantity</h4>
            <div className="qty-selector">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease"><Minus size={18} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase"><Plus size={18} /></button>
            </div>
          </div>

          <div className="detail-buttons">
            <button className="btn btn-primary btn-lg add-to-cart-btn" onClick={handleAddToCart}>
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="btn btn-dark btn-lg" onClick={handleBuyNow}>
              <Zap size={20} /> Buy Now
            </button>
          </div>
          <button className="wishlist-text-btn" onClick={() => toggleWishlist(product)}>
            <Heart size={18} fill={wished ? 'currentColor' : 'none'} /> {wished ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </button>

          <div className="service-info">
            <div className="service-item"><Truck size={18} /> <div><strong>Free Delivery</strong><p>Free delivery on orders above ₹999</p></div></div>
            <div className="service-item"><RefreshCcw size={18} /> <div><strong>Easy 7-day returns</strong><p>Return in original condition</p></div></div>
            <div className="service-item"><Info size={18} /> <div><strong>Size Guide</strong><p>Check table below for fit</p></div></div>
          </div>
        </div>
      </div>

      <div className="size-guide">
        <h3><Ruler size={20} /> Size Guide</h3>
        <table className="size-table">
          <thead>
            <tr>
              {sizeGuide.map((h) => <th key={h}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {sizeRows.map((row, i) => (
              <tr key={i}>
                <td>{row.size}</td>
                <td>{row.chest}</td>
                <td>{row.length}</td>
                <td>{row.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="related-products">
        <div className="section-header">
          <h2>You May Also <span className="gradient-text">Like</span></h2>
        </div>
        <ProductGrid products={related} />
      </div>
    </div>
  )
}

export default ProductDetails
