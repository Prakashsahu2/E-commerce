import React, { useMemo, useState } from 'react'
import { subCategories } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import SearchBar from '../components/SearchBar'
import { products } from '../data/products'

const categoryData = {
  men: { title: "Men's Fashion", emoji: '👨', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900&q=80' },
  women: { title: "Women's Fashion", emoji: '👩', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=80' },
  kids: { title: "Kids' Fashion", emoji: '👶', image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=900&q=80' }
}

const CategoryShop = ({ categoryKey }) => {
  const data = categoryData[categoryKey]
  const categoryLabel = categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1)
  const [sub, setSub] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let result = products.filter((p) => p.category.toLowerCase() === categoryKey)
    if (sub !== 'All') result = result.filter((p) => p.subCategory === sub)
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      )
    }
    return result
  }, [sub, search, categoryKey])

  return (
    <div className="category-page">
      <div className="category-banner" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${data.image})` }}>
        <span className="category-banner-emoji">{data.emoji}</span>
        <h1>{data.title}</h1>
        <p>Discover the latest styles for {categoryLabel.toLowerCase()}</p>
      </div>

      <div className="container category-body">
        <div className="subcategory-tabs">
          <button className={`sub-tab ${sub === 'All' ? 'active' : ''}`} onClick={() => setSub('All')}>All</button>
          {(subCategories[categoryLabel] || []).map((s) => (
            <button key={s} className={`sub-tab ${sub === s ? 'active' : ''}`} onClick={() => setSub(s)}>
              {s}
            </button>
          ))}
        </div>

        <div className="toolbar category-toolbar">
          <SearchBar />
          <span className="product-count">{filtered.length} products</span>
        </div>

        <ProductGrid products={filtered} />
      </div>
    </div>
  )
}

export default CategoryShop
