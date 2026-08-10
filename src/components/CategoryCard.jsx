import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category, emoji, image, desc }) => {
  return (
    <div className="category-card">
      <div className="category-image-wrap">
        <img src={image} alt={category} loading="lazy" />
        <div className="category-overlay">
          <span className="category-emoji">{emoji}</span>
          <h3>{category}</h3>
          <p>{desc}</p>
          <Link to={`/${category.toLowerCase()}`} className="btn category-explore-btn">
            Explore <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CategoryCard
