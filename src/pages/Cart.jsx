import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import { getCouponByCode, COUPON_KEY, calculateCouponDiscount } from '../data/coupons'
import CartItem from '../components/CartItem'
import CouponBox from '../components/CouponBox'
import OrderSummary from '../components/OrderSummary'
import { useToast } from '../context/ToastContext'

const Cart = () => {
  const { cart, subtotal, productDiscount, clearCart } = useCart()
  const { showToast } = useToast()
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const c = JSON.parse(localStorage.getItem(COUPON_KEY))
      if (c && c.coupon) return c
      return null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem(COUPON_KEY, JSON.stringify(appliedCoupon))
    } else {
      localStorage.removeItem(COUPON_KEY)
    }
  }, [appliedCoupon])

  const delivery = subtotal > 0 ? (subtotal > 999 ? 0 : 49) : 0
  const total = subtotal - (appliedCoupon?.discount || 0) + delivery

  const handleApply = (data) => {
    setAppliedCoupon(data)
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    showToast('Coupon removed', 'info')
  }

  if (cart.length === 0) {
    return (
      <div className="page container empty-state">
        <ShoppingBag size={64} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="btn btn-primary">Start Shopping <ArrowRight size={16} /></Link>
      </div>
    )
  }

  return (
    <div className="page container cart-page">
      <div className="page-title">
        <h1>Your Shopping Cart</h1>
        <span>{cart.length} items</span>
      </div>

      <div className="cart-layout">
        <div className="cart-main">
          {cart.map((item) => (
            <CartItem key={item.key} item={item} />
          ))}
          <div className="cart-options-row">
            <Link to="/products" className="link-arrow">← Continue Shopping</Link>
            <button className="cart-action-btn danger" onClick={clearCart}>
              <Trash2 size={16} /> Clear Cart
            </button>
          </div>
        </div>

        <div className="cart-sidebar">
          <CouponBox
            subtotal={subtotal}
            cart={cart}
            appliedCoupon={appliedCoupon ? appliedCoupon.coupon : null}
            onApply={handleApply}
            onRemove={handleRemoveCoupon}
          />
          <OrderSummary
            subtotal={subtotal}
            productDiscount={productDiscount}
            couponDiscount={appliedCoupon?.discount || 0}
            couponCode={appliedCoupon?.coupon?.code}
            delivery={delivery}
            total={total}
          />
          <Link to="/checkout" className="btn btn-primary btn-lg btn-full">
            Proceed to Checkout <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
