import React from 'react'
import ProductCard from './ProductCard'

const ProductGrid = ({ products }) => {
  if (!products.length) {
    return (
      <div className="empty-state">
        <img src="https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80" alt="No products" />
        <h3>No products found</h3>
        <p>Try adjusting your filters or search query.</p>
      </div>
    )
  }
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}

export default ProductGrid
