import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag, ShoppingBag, Recycle, Heart } from 'lucide-react'
import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'
import ProductGrid from '../components/ProductGrid'
import StarRating from '../components/StarRating'
import { products } from '../data/products'
import { useToast } from '../context/ToastContext'

const reviews = [
  { name: 'Priya Sharma', img: 'https://i.pravatar.cc/100?img=47', rating: 5, review: 'Amazing quality and fast delivery! The dress fit perfectly and looked even better in person.' },
  { name: 'Rahul Verma', img: 'https://i.pravatar.cc/100?img=12', rating: 4, review: 'Great collection for men. The jeans I ordered are super comfortable and stylish.' },
  { name: 'Ananya Gupta', img: 'https://i.pravatar.cc/100?img=32', rating: 5, review: 'The saree was gorgeous and exactly as shown. FashionHub is my go-to fashion store now!' },
  { name: 'Arjun Mehta', img: 'https://i.pravatar.cc/100?img=13', rating: 4, review: 'Excellent customer service and quick refund process. Highly recommend for online shopping.' },
  { name: 'Sneha Patel', img: 'https://i.pravatar.cc/100?img=45', rating: 5, review: 'Kids collection is adorable! My daughter loves her new dress. Will shop again.' }
]

const Home = () => {
  const { showToast } = useToast()
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const newArrivals = products.filter((p) => p.isNew).slice(0, 8)
  const trending = products.filter((p) => p.isTrending).slice(0, 8)
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8)

  const subscribe = (e) => {
    e.preventDefault()
    if (newsletterEmail.trim()) {
      showToast('Subscribed to newsletter!')
      setNewsletterEmail('')
    }
  }

  return (
    <div>
      <Hero />

      {/* Categories */}
      <section className="section container">
        <div className="section-header">
          <h2>Shop by <span className="gradient-text">Category</span></h2>
          <p>Explore our curated collections</p>
        </div>
        <div className="category-grid">
          <CategoryCard category="Men" emoji="👨" image="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80" desc="Shirts, Jeans, Jackets & more" />
          <CategoryCard category="Women" emoji="👩" image="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80" desc="Dresses, Sarees, Kurtis & more" />
          <CategoryCard category="Kids" emoji="👶" image="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80" desc="Fun & comfy styles for kids" />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section container">
        <div className="section-header">
          <h2>New <span className="gradient-text">Arrivals</span></h2>
          <Link to="/products?filter=new" className="view-all">View All <ArrowRight size={16} /></Link>
        </div>
        <ProductGrid products={newArrivals} />
      </section>

      {/* Promo banners */}
      <section className="section container">
        <div className="promo-banner promo-main">
          <div className="promo-content">
            <span className="promo-badge">Flat 50% OFF</span>
            <h3>Season End Clearance Sale</h3>
            <p>Limited time offer on selected fashion items.</p>
            <Link to="/offers" className="btn btn-light">Grab the Deal</Link>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="section container">
        <div className="section-header">
          <h2>Trending <span className="gradient-text">Products</span></h2>
          <Link to="/products" className="view-all">View All <ArrowRight size={16} /></Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      {/* Category promos */}
      <section className="section container">
        <div className="promo-grid">
          <div className="promo-mini promo-women">
            <div>
              <span className="promo-badge">Women's Sale</span>
              <h4>Up to 40% OFF</h4>
              <p>Dresses, Sarees & Kurtis</p>
              <Link to="/women" className="link-light">Shop Now <ArrowRight size={14} /></Link>
            </div>
          </div>
          <div className="promo-mini promo-men">
            <div>
              <span className="promo-badge">Men's Sale</span>
              <h4>Up to 35% OFF</h4>
              <p>Shirts, Jeans & Jackets</p>
              <Link to="/men" className="link-light">Shop Now <ArrowRight size={14} /></Link>
            </div>
          </div>
          <div className="promo-mini promo-kids">
            <div>
              <span className="promo-badge">Kids Sale</span>
              <h4>Up to 40% OFF</h4>
              <p>Fun styles for little ones</p>
              <Link to="/kids" className="link-light">Shop Now <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section container">
        <div className="section-header">
          <h2>Best <span className="gradient-text">Sellers</span></h2>
          <Link to="/products" className="view-all">View All <ArrowRight size={16} /></Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      {/* Features */}
      <section className="section container">
        <div className="feature-row">
          <div className="feature">
            <ShoppingBag size={28} />
            <h4>Free Delivery</h4>
            <p>On orders above ₹999</p>
          </div>
          <div className="feature">
            <Recycle size={28} />
            <h4>Easy Returns</h4>
            <p>7-day return policy</p>
          </div>
          <div className="feature">
            <Tag size={28} />
            <h4>Best Prices</h4>
            <p>Exclusive offers daily</p>
          </div>
          <div className="feature">
            <Heart size={28} />
            <h4>Trusted Brand</h4>
            <p>100k+ happy customers</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section reviews-section">
        <div className="container">
          <div className="section-header">
            <h2>Customer <span className="gradient-text">Reviews</span></h2>
            <p>What our customers say about us</p>
          </div>
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-header">
                  <img src={r.img} alt={r.name} />
                  <div>
                    <strong>{r.name}</strong>
                    <div className="review-rating"><StarRating rating={r.rating} size={14} /></div>
                  </div>
                </div>
                <p className="review-text">"{r.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section container">
        <div className="newsletter-banner">
          <h3>Get the latest fashion updates</h3>
          <p>Subscribe to our newsletter for exclusive offers and style tips.</p>
          <form className="newsletter-form newsletter-inline" onSubmit={subscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Home
