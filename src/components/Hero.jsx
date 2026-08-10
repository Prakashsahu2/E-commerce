import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tagline">New Season • New Styles</span>
        <h1 className="hero-title">
          Style That <span className="gradient-text">Defines</span> You
        </h1>
        <p className="hero-subtitle">
          Discover the latest trends for Men, Women & Kids. Premium fashion, unbeatable prices.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-primary btn-lg">
            Shop Now <ArrowRight size={18} />
          </Link>
          <Link to="/products?filter=new" className="btn btn-outline btn-lg">
            Explore Collection
          </Link>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>30+</strong>
            <span>Products</span>
          </div>
          <div className="stat">
            <strong>3</strong>
            <span>Categories</span>
          </div>
          <div className="stat">
            <strong>50%</strong>
            <span>Off</span>
          </div>
        </div>
      </div>
      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
          alt="Fashion model"
        />
      </div>
    </section>
  )
}

export default Hero
