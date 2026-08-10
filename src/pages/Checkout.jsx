import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CreditCard, Wallet, Banknote, MapPin, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'
import { COUPON_KEY, calculateCouponDiscount } from '../data/coupons'
import CouponBox from '../components/CouponBox'
import OrderSummary from '../components/OrderSummary'
import { useToast } from '../context/ToastContext'
import ProtectedRoute from '../components/ProtectedRoute'

const CheckoutContent = () => {
  const { cart, subtotal, productDiscount, clearCart } = useCart()
  const { currentUser } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(COUPON_KEY)) || null
    } catch {
      return null
    }
  })

  const [form, setForm] = useState({
    fullName: currentUser?.name || '',
    mobile: currentUser?.mobile || '',
    email: currentUser?.email || '',
    house: '',
    street: '',
    city: '',
    state: '',
    pin: ''
  })
  const [payment, setPayment] = useState('cod')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (appliedCoupon) localStorage.setItem(COUPON_KEY, JSON.stringify(appliedCoupon))
  }, [appliedCoupon])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  if (cart.length === 0) {
    return (
      <div className="page container empty-state">
        <ShoppingBag size={64} />
        <h2>Nothing to checkout</h2>
        <p>Your cart is empty. Add some products first.</p>
        <Link to="/products" className="btn btn-primary">Go Shopping</Link>
      </div>
    )
  }

  const delivery = subtotal > 999 ? 0 : 49
  const couponDiscount = appliedCoupon?.discount || 0
  const total = subtotal - couponDiscount + delivery

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Required'
    if (!form.mobile.trim()) e.mobile = 'Required'
    if (!/^[0-9]{10}$/.test(form.mobile)) e.mobile = 'Invalid mobile'
    if (!form.email.trim()) e.email = 'Required'
    if (!form.house.trim()) e.house = 'Required'
    if (!form.street.trim()) e.street = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!/^[0-9]{6}$/.test(form.pin)) e.pin = 'Enter valid 6-digit PIN'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const placeOrder = (e) => {
    e.preventDefault()
    if (!validate()) {
      showToast('Please fill all required fields', 'error')
      return
    }
    const order = {
      id: 'FH' + Math.floor(1000000000 + Math.random() * 9000000000),
      date: new Date().toISOString(),
      items: cart,
      subtotal,
      productDiscount,
      couponDiscount,
      couponCode: appliedCoupon?.coupon?.code || '',
      delivery,
      total,
      paymentMethod: payment,
      address: { ...form },
      status: 'Order Placed'
    }
    const orders = JSON.parse(localStorage.getItem('fashionhub_orders') || '[]')
    orders.unshift(order)
    localStorage.setItem('fashionhub_orders', JSON.stringify(orders))
    localStorage.removeItem(COUPON_KEY)
    clearCart()
    showToast('Order placed successfully!')
    navigate('/order-success', { state: { order } })
  }

  return (
    <div className="page container checkout-page">
      <div className="page-title">
        <h1>Checkout</h1>
      </div>

      <div className="checkout-layout">
        <div className="checkout-main">
          <form onSubmit={placeOrder}>
            <section className="checkout-section">
              <h2><MapPin size={20} /> Delivery Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="fullName" value={form.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input type="tel" name="mobile" value={form.mobile} onChange={handleChange} className={errors.mobile ? 'error' : ''} />
                  {errors.mobile && <span className="field-error">{errors.mobile}</span>}
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>House / Flat / Building *</label>
                <input type="text" name="house" value={form.house} onChange={handleChange} className={errors.house ? 'error' : ''} />
                {errors.house && <span className="field-error">{errors.house}</span>}
              </div>
              <div className="form-group">
                <label>Street / Area *</label>
                <input type="text" name="street" value={form.street} onChange={handleChange} className={errors.street ? 'error' : ''} />
                {errors.street && <span className="field-error">{errors.street}</span>}
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>City *</label>
                  <input type="text" name="city" value={form.city} onChange={handleChange} className={errors.city ? 'error' : ''} />
                  {errors.city && <span className="field-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input type="text" name="state" value={form.state} onChange={handleChange} className={errors.state ? 'error' : ''} />
                  {errors.state && <span className="field-error">{errors.state}</span>}
                </div>
                <div className="form-group">
                  <label>PIN Code *</label>
                  <input type="text" name="pin" value={form.pin} onChange={handleChange} className={errors.pin ? 'error' : ''} />
                  {errors.pin && <span className="field-error">{errors.pin}</span>}
                </div>
              </div>
            </section>

            <section className="checkout-section">
              <h2><CreditCard size={20} /> Payment Method</h2>
              <div className="payment-options">
                <label className={`payment-option ${payment === 'cod' ? 'active' : ''}`}>
                  <input type="radio" name="payment" value="cod" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                  <Banknote size={24} />
                  <div><strong>Cash on Delivery</strong><p>Pay when you receive</p></div>
                </label>
                <label className={`payment-option ${payment === 'upi' ? 'active' : ''}`}>
                  <input type="radio" name="payment" value="upi" checked={payment === 'upi'} onChange={() => setPayment('upi')} />
                  <Wallet size={24} />
                  <div><strong>UPI</strong><p>GPay, PhonePe, Paytm</p></div>
                </label>
                <label className={`payment-option ${payment === 'card' ? 'active' : ''}`}>
                  <input type="radio" name="payment" value="card" checked={payment === 'card'} onChange={() => setPayment('card')} />
                  <CreditCard size={24} />
                  <div><strong>Credit/Debit Card</strong><p>Visa, Mastercard, RuPay</p></div>
                </label>
              </div>
            </section>

            <button type="submit" className="btn btn-primary btn-lg btn-full mobile-place-order">
              Place Order <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <div className="checkout-sidebar">
          <CouponBox
            subtotal={subtotal}
            cart={cart}
            appliedCoupon={appliedCoupon?.coupon || null}
            onApply={setAppliedCoupon}
            onRemove={() => setAppliedCoupon(null)}
          />
          <OrderSummary
            subtotal={subtotal}
            productDiscount={productDiscount}
            couponDiscount={couponDiscount}
            couponCode={appliedCoupon?.coupon?.code}
            delivery={delivery}
            total={total}
            showNote={false}
          />
          <button onClick={placeOrder} className="btn btn-primary btn-lg btn-full desktop-place-order">
            Place Order <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

const Checkout = () => {
  return (
    <ProtectedRoute>
      <CheckoutContent />
    </ProtectedRoute>
  )
}

export default Checkout
