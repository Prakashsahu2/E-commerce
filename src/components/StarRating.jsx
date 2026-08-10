import React from 'react'
import { Star, StarHalf } from 'lucide-react'

const StarRating = ({ rating, size = 16 }) => {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const stars = []
  for (let i = 0; i < full; i++) {
    stars.push(<Star key={i} size={size} fill="currentColor" color="#f5a623" />)
  }
  if (half) {
    stars.push(<span key="half" className="star-half-wrap"><Star size={size} color="#f5a623" /><StarHalf size={size} fill="currentColor" color="#f5a623" /></span>)
  }
  while (stars.length < 5) {
    stars.push(<Star key={stars.length} size={size} color="#ddd" />)
  }
  return <span className="star-rating">{stars}</span>
}

export default StarRating
