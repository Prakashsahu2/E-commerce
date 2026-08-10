import React from 'react'
import { Link } from 'react-router-dom'
import { Package, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'
import ProtectedRoute from '../components/ProtectedRoute'

const statusMap = {
  'Order Placed': { emoji: '🟡', color: '#f59e0b' },
  'Processing': { emoji: '🟠', color: '#f97316' },
  'Shipped': { emoji: '🔵', color: '#3b82f6' },
  'Out for Delivery': { emoji: '🟣', color: '#8b5cf6' },
  'Delivered': { emoji: '🟢', color: '#22c55e' }
}

const OrdersContent = () => {
  const { currentUser } = useAuth()
  const orders = JSON.parse(localStorage.getItem('fashionhub_orders') || '[]')
    .filter((o) => o.address.email === currentUser?.email)

  if (orders.length === 0) {
    return (
      <div className="page container empty-state">
        <Package size={64} />
        <h2>No orders yet</h2>
        <p>When you place orders, they will appear here.</p>
        <Link to="/products" className="btn btn-primary">Start Shopping <ArrowRight size={16} /></Link>
      </div>
    )
  }

  return (
    <div className="page container orders-page">
      <div className="page-title"><h1>My Orders</h1><span>{orders.length} orders</span></div>

      <div className="orders-list">
        {orders.map((order) => {
          const statusInfo = statusMap[order.status] || statusMap['Order Placed']
          return (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <div>
                  <span className="order-label">Order ID</span>
                  <strong className="order-id">{order.id}</strong>
                </div>
                <div>
                  <span className="order-label">Date</span>
                  <strong>{new Date(order.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</strong>
                </div>
                <div>
                  <span className="order-label">Amount</span>
                  <strong>{formatPrice(order.total)}</strong>
                </div>
                <div>
                  <span className="order-label">Payment</span>
                  <strong>{order.paymentMethod === 'cod' ? 'COD' : order.paymentMethod === 'upi' ? 'UPI' : 'Card'}</strong>
                </div>
                <div className="order-status" style={{ color: statusInfo.color }}>
                  <span>{statusInfo.emoji} {order.status}</span>
                </div>
              </div>
              <div className="order-items">
                {order.items.map((item, i) => (
                  <div className="order-item" key={i}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <p>Size: {item.size} • Color: {item.color} • Qty: {item.quantity}</p>
                    </div>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="order-address">
                <strong>Deliver to:</strong> {order.address.fullName}, {order.address.house}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pin}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const Orders = () => {
  return (
    <ProtectedRoute>
      <OrdersContent />
    </ProtectedRoute>
  )
}

export default Orders
