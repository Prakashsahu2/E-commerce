import React, { useState } from 'react'
import { Ticket, X, Check } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import { coupons, validateCoupon, calculateCouponDiscount } from '../data/coupons'

const CouponBox = ({ subtotal, cart, appliedCoupon, onApply, onRemove }) => {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const { showToast } = useToast()

  const handleApply = (e) => {
    e.preventDefault()
    if (appliedCoupon) return
    const result = validateCoupon(code, subtotal, cart)
    if (result.valid) {
      const discount = calculateCouponDiscount(result.coupon, subtotal, cart)
      onApply({ coupon: result.coupon, discount })
      setCode('')
      setError('')
      showToast(`Coupon ${result.coupon.code} applied!`)
    } else {
      setError(result.message)
      showToast(result.message, 'error')
    }
  }

  return (
    <div className="coupon-box">
      <h4><Ticket size={18} /> Have a Coupon?</h4>
      {appliedCoupon ? (
        <div className="applied-coupon">
          <span><Check size={16} /> {appliedCoupon.code} applied</span>
          <button onClick={onRemove} aria-label="Remove coupon"><X size={16} /></button>
        </div>
      ) : (
        <>
          {error && <div className="coupon-error">{error}</div>}
          <form className="coupon-form" onSubmit={handleApply}>
            <input
              type="text"
              placeholder="Enter coupon code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Apply</button>
          </form>
          <div className="coupon-list">
            {coupons.map((c) => (
              <div key={c.code} className="coupon-hint">
                <strong>{c.code}</strong> — {c.description}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default CouponBox
