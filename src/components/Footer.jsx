import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react'
import { useToast } from '../context/ToastContext'

const Footer = () => {
  const { showToast } = useToast()
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      showToast('Subscribed to newsletter!')
      setEmail('')
    }
  }

  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <div className="container footer-newsletter-inner">
          <div>
            <h3>Get the latest fashion updates</h3>
            <p>Subscribe to get exclusive offers and new arrivals.</p>
          </div>
          <form className="newsletter-form" onSubmit={subscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary"><Send size={16} /> Subscribe</button>
          </form>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-col footer-about">
          <Link to="/" className="logo footer-logo">
            <span className="logo-mark">F</span>
            Fashion<span className="logo-accent">Hub</span>
          </Link>
          <p>
            FashionHub brings you the latest trends for Men, Women & Kids.
            Style That Defines You — premium fashion at affordable prices.
          </p>
          <div className="social-icons">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
            <a href="#" aria-label="X"><Twitter size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/men">Men</Link>
          <Link to="/women">Women</Link>
          <Link to="/kids">Kids</Link>
          <Link to="/products?filter=new">New Arrivals</Link>
          <Link to="/offers">Offers</Link>
        </div>

        <div className="footer-col">
          <h4>Customer Service</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/contact">Shipping</Link>
          <Link to="/contact">Returns</Link>
          <Link to="/contact">FAQ</Link>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p><MapPin size={15} /> 123 Fashion Street, Mumbai, India</p>
          <p><Mail size={15} /> support@fashionhub.com</p>
          <p><Phone size={15} /> +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} FashionHub. All rights reserved. Made with ❤️ for fashion.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
