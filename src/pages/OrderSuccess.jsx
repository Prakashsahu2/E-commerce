import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CheckCircle, Package, Truck, MapPin, CreditCard } from 'lucide-react'
import { formatPrice } from '../data/products'

const OrderSuccess = () => {
  const location = useLocation()
  const order = location.state?.order || null

  if (!order) {
    return (
      <div className="page container empty-state">
        <h2>No order found</h2>
        <p>You haven't placed an order yet.</p>
        <Link to="/products" className="btn btn-primary">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="page container order-success">
      <div className="success-banner">
        <CheckCircle size={64} color="#22c55e" />
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you for shopping with FashionHub</p>
      </div>

      <div className="order-detail-card">
        <div className="order-meta">
          <div>
            <span>Order ID</span>
            <strong className="order-id">{order.id}</strong>
          </div>
          <div>
            <span>Order Date</span>
            <strong>{new Date(order.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</strong>
          </div>
          <div>
            <span>Payment Method</span>
            <strong className="payment-label"><CreditCard size={16} /> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod === 'upi' ? 'UPI' : 'Card'}</strong>
          </div>
          <div>
            <span>Estimated Delivery</span>
            <strong><Truck size={16} /> {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</strong>
          </div>
        </div>

        <div className="order-detail-section">
          <h3>Delivering to</h3>
          <p className="address-line"><MapPin size={16} />
            {order.address.fullName}, {order.address.house}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pin}
          </p>
          <p>Mobile: {order.address.mobile}</p>
        </div>

        <div className="order-detail-section">
          <h3>Items Ordered</h3>
          {order.items.map((item, i) => (
            <div key={i} className="success-item">
              <img src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <p>Size: {item.size} • Color: {item.color} • Qty: {item.quantity}</p>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="order-total-box">
          <span>Total Paid</span>
          <strong className="grand-total">{formatPrice(order.total)}</strong>
        </div>
      </div>

      <div className="success-buttons">
        <Link to="/products" className="btn btn-primary btn-lg"><Package size={18} /> Continue Shopping</Link>
        <Link to="/orders" className="btn btn-outline btn-lg">View Orders</Link>
      </div>
    </div>
  )
}

export default OrderSuccess
