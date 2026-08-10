import React from 'react'
import { formatPrice } from '../data/products'

const OrderSummary = ({
  subtotal,
  productDiscount,
  couponDiscount = 0,
  couponCode = '',
  delivery,
  total,
  showNote = true
}) => {
  return (
    <div className="order-summary">
      <h3>Order Summary</h3>
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Product Discount</span>
        <span className="discount-amount">-{formatPrice(productDiscount)}</span>
      </div>
      {couponDiscount > 0 && (
        <div className="summary-row">
          <span className="coupon-label">Coupon {couponCode || ''}</span>
          <span className="discount-amount">-{formatPrice(couponDiscount)}</span>
        </div>
      )}
      <div className="summary-row">
        <span>Delivery Charge</span>
        <span className={delivery === 0 ? 'free-delivery' : ''}>
          {delivery === 0 ? 'FREE' : formatPrice(delivery)}
        </span>
      </div>
      <div className="summary-row total-row">
        <span>Total</span>
        <span className="grand-total">{formatPrice(total)}</span>
      </div>
      {showNote && <p className="delivery-note">Free delivery on orders above ₹999</p>}
    </div>
  )
}

export default OrderSummary
