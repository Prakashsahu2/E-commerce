import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag, Percent, Gift, Star, Users, Ticket } from 'lucide-react'

const offers = [
  { title: 'Flat 50% OFF', desc: 'On selected fashion items across all categories.', badge: '50% OFF', icon: <Percent size={28} />, link: '/products', color: '#e11d48' },
  { title: 'Buy 2 Get 1 Free', desc: 'Buy 2 items and get the 3rd absolutely free.', badge: 'B2G1', icon: <Gift size={28} />, link: '/products', color: '#7c3aed' },
  { title: "Women's Fashion Sale", desc: 'Up to 40% OFF on dresses, sarees & kurtis.', badge: '40% OFF', icon: <Tag size={28} />, link: '/women', color: '#db2777' },
  { title: "Men's Fashion Sale", desc: 'Up to 35% OFF on shirts, jeans & jackets.', badge: '35% OFF', icon: <Tag size={28} />, link: '/men', color: '#2563eb' },
  { title: 'Kids Fashion Sale', desc: 'Up to 40% OFF on fun kids collection.', badge: '40% OFF', icon: <Star size={28} />, link: '/kids', color: '#059669' },
  { title: 'New User Offer', desc: 'Get 10% OFF on your very first order.', badge: '10% OFF', icon: <Users size={28} />, link: '/register', color: '#ea580c' },
  { title: 'Coupon Offers', desc: 'Apply codes like WELCOME10, FASHION20, KIDS15, SAVE500.', badge: 'COUPONS', icon: <Ticket size={28} />, link: '/products', color: '#dc2626' },
  { title: 'Free Delivery', desc: 'Free delivery on all orders above ₹999.', badge: 'FREE', icon: <Tag size={28} />, link: '/products', color: '#0891b2' }
]

const Offers = () => {
  return (
    <div className="page offers-page">
      <div className="page-banner">
        <h1>Exclusive <span className="gradient-text">Offers</span></h1>
        <p>Amazing deals & coupons to save more</p>
      </div>

      <div className="container">
        <div className="offer-grid">
          {offers.map((offer, i) => (
            <div key={i} className="offer-card" style={{ '--offer-color': offer.color }}>
              <span className="offer-icon">{offer.icon}</span>
              <span className="offer-badge" style={{ background: offer.color }}>{offer.badge}</span>
              <h3>{offer.title}</h3>
              <p>{offer.desc}</p>
              <Link to={offer.link} className="offer-shop">Shop Now <ArrowRight size={16} /></Link>
            </div>
          ))}
        </div>

        <div className="coupon-section">
          <h2>Use These Coupon <span className="gradient-text">Codes</span></h2>
          <div className="coupon-cards">
            <div className="coupon-card"><strong>WELCOME10</strong><span>10% OFF (No minimum)</span></div>
            <div className="coupon-card"><strong>FASHION20</strong><span>20% OFF (₹1,000+)</span></div>
            <div className="coupon-card"><strong>KIDS15</strong><span>15% OFF Kids</span></div>
            <div className="coupon-card"><strong>SAVE500</strong><span>₹500 OFF (₹3,000+)</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Offers
