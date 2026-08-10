import React from 'react'
import { subCategories, priceRanges, sizes, allColors } from '../data/products'

const FilterSidebar = ({ filters, setFilters, onClose }) => {
  const handleCategory = (cat) => {
    setFilters((f) => ({ ...f, category: cat, subCategory: 'All' }))
  }

  const toggleArray = (field, value) => {
    setFilters((f) => {
      const current = f[field] || []
      const exists = current.includes(value)
      return {
        ...f,
        [field]: exists ? current.filter((v) => v !== value) : [...current, value]
      }
    })
  }

  const togglePrice = (label) => {
    setFilters((f) => {
      const exists = f.prices.includes(label)
      return {
        ...f,
        prices: exists ? f.prices.filter((l) => l !== label) : [...f.prices, label]
      }
    })
  }

  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3>Filters</h3>
        {onClose && <button className="filter-close" onClick={onClose}>✕</button>}
      </div>

      <div className="filter-group">
        <h4>Category</h4>
        {['All', 'Men', 'Women', 'Kids'].map((cat) => (
          <label key={cat} className="filter-radio">
            <input
              type="radio"
              name="category"
              checked={filters.category === cat}
              onChange={() => handleCategory(cat)}
            />
            <span>{cat}</span>
          </label>
        ))}
      </div>

      {filters.category !== 'All' && (
        <div className="filter-group">
          <h4>Subcategory</h4>
          {['All', ...(subCategories[filters.category] || [])].map((sub) => (
            <label key={sub} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.subCategory === sub}
                onChange={() => setFilters((f) => ({ ...f, subCategory: sub }))}
              />
              <span>{sub}</span>
            </label>
          ))}
        </div>
      )}

      <div className="filter-group">
        <h4>Price</h4>
        {priceRanges.map((r) => (
          <label key={r.label} className="filter-checkbox">
            <input
              type="checkbox"
              checked={filters.prices.includes(r.label)}
              onChange={() => togglePrice(r.label)}
            />
            <span>{r.label}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Rating</h4>
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={filters.rating4}
            onChange={() => setFilters((f) => ({ ...f, rating4: !f.rating4 }))}
          />
          <span>4+ stars</span>
        </label>
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={filters.rating3}
            onChange={() => setFilters((f) => ({ ...f, rating3: !f.rating3 }))}
          />
          <span>3+ stars</span>
        </label>
      </div>

      <div className="filter-group">
        <h4>Size</h4>
        <div className="size-tags">
          {sizes.map((s) => (
            <button
              key={s}
              className={`size-tag ${(filters.sizes || []).includes(s) ? 'active' : ''}`}
              onClick={() => toggleArray('sizes', s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Color</h4>
        <div className="color-swatches">
          {allColors.map((c) => (
            <button
              key={c}
              className={`color-swatch ${(filters.colors || []).includes(c) ? 'active' : ''}`}
              style={{ backgroundColor: c.toLowerCase() }}
              title={c}
              onClick={() => toggleArray('colors', c)}
            />
          ))}
        </div>
      </div>

      <button className="btn btn-outline btn-full" onClick={() => setFilters({
        category: 'All', subCategory: 'All', prices: [], rating4: false, rating3: false, sizes: [], colors: []
      })}>
        Clear All Filters
      </button>
    </div>
  )
}

export default FilterSidebar
