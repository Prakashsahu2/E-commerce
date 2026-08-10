import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, Headset } from 'lucide-react'
import { useToast } from '../context/ToastContext'

const Contact = () => {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Message sent! We will get back to you soon.')
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="page container contact-page">
      <div className="page-banner">
        <h1>Contact <span className="gradient-text">Us</span></h1>
        <p>We're here to help</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="contact-card-item">
            <div className="contact-icon"><Headset size={22} /></div>
            <div><strong>Customer Support</strong><p>Available for all your queries</p></div>
          </div>
          <div className="contact-card-item">
            <div className="contact-icon"><Phone size={22} /></div>
            <div><strong>Phone</strong><p>+91 98765 43210</p></div>
          </div>
          <div className="contact-card-item">
            <div className="contact-icon"><Mail size={22} /></div>
            <div><strong>Email</strong><p>support@fashionhub.com</p></div>
          </div>
          <div className="contact-card-item">
            <div className="contact-icon"><MapPin size={22} /></div>
            <div><strong>Address</strong><p>123 Fashion Street, Mumbai, India</p></div>
          </div>
          <div className="contact-card-item">
            <div className="contact-icon"><Clock size={22} /></div>
            <div><strong>Working Hours</strong><p>Mon - Sun: 9 AM - 9 PM</p></div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Phone (optional)</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary btn-lg"><Send size={18} /> Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
