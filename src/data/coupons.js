export const coupons = [
  {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minOrder: 0,
    category: null,
    description: '10% OFF on your first order. No minimum order.'
  },
  {
    code: 'FASHION20',
    type: 'percent',
    value: 20,
    minOrder: 1000,
    category: null,
    description: '20% OFF on minimum order of ₹1,000.'
  },
  {
    code: 'KIDS15',
    type: 'percent',
    value: 15,
    minOrder: 0,
    category: 'Kids',
    description: '15% OFF on Kids products.'
  },
  {
    code: 'SAVE500',
    type: 'flat',
    value: 500,
    minOrder: 3000,
    category: null,
    description: '₹500 OFF on minimum order of ₹3,000.'
  }
]

export const COUPON_KEY = 'fashionhub_coupon'

export const getCouponByCode = (code) =>
  coupons.find((c) => c.code === code.trim().toUpperCase())

// returns { valid, message, category }
export const validateCoupon = (code, subtotal, cart) => {
  const coupon = getCouponByCode(code)
  if (!coupon) return { valid: false, message: 'Invalid coupon code' }

  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      message: `Minimum order ₹${coupon.minOrder.toLocaleString('en-IN')} required for this coupon`
    }
  }

  if (coupon.category) {
    const hasCategory = cart.some((item) => item.category === coupon.category)
    if (!hasCategory) {
      return {
        valid: false,
        message: `This coupon applies only to ${coupon.category} products`
      }
    }
  }

  return { valid: true, message: 'Coupon applied successfully', coupon }
}

export const calculateCouponDiscount = (coupon, subtotal, cart) => {
  if (!coupon) return 0
  if (coupon.category) {
    const categorySubtotal = cart
      .filter((item) => item.category === coupon.category)
      .reduce((s, i) => s + i.price * i.quantity, 0)
    if (coupon.type === 'percent') {
      return Math.round((categorySubtotal * coupon.value) / 100)
    }
    return Math.min(coupon.value, categorySubtotal)
  }
  if (coupon.type === 'percent') {
    return Math.round((subtotal * coupon.value) / 100)
  }
  return Math.min(coupon.value, subtotal)
}
