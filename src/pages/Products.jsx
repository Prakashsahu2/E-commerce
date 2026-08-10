import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import FilterSidebar from '../components/FilterSidebar'
import ProductGrid from '../components/ProductGrid'
import SearchBar from '../components/SearchBar'
import { products, priceRanges } from '../data/products'

const defaultFilters = {
  category: 'All',
  subCategory: 'All',
  prices: [],
  rating4: false,
  rating3: false,
  sizes: [],
  colors: []
}

const Products = () => {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || null
  const initialSearch = searchParams.get('search') || ''
  const filterParam = searchParams.get('filter')

  const [filters, setFilters] = useState({
    ...defaultFilters,
    category: initialCategory || (filterParam === 'new' ? 'All' : 'All')
  })
  const [search, setSearch] = useState(initialSearch)
  const [sort, setSort] = useState('recommended')
  const [mobileFilters, setMobileFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    if (filters.category !== 'All') {
      result = result.filter((p) => p.category === filters.category)
    }
    if (filters.subCategory !== 'All') {
      result = result.filter((p) => p.subCategory === filters.subCategory)
    }
    if (filters.prices.length) {
      result = result.filter((p) =>
        filters.prices.some((label) => {
          const range = priceRanges.find((r) => r.label === label)
          return range && p.price >= range.min && p.price <= range.max
        })
      )
    }
    if (filters.rating4) result = result.filter((p) => p.rating >= 4)
    if (filters.rating3) result = result.filter((p) => p.rating >= 3)
    if (filters.sizes.length) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)))
    }
    if (filters.colors.length) {
      result = result.filter((p) => p.colors.some((c) => filters.colors.includes(c)))
    }

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      )
    }

    if (filterParam === 'new') result = result.filter((p) => p.isNew)

    // sort
    switch (sort) {
      case 'newest':
        result = result.filter((p) => p.isNew).concat(result.filter((p) => !p.isNew))
        break
      case 'low-high':
        result.sort((a, b) => a.price - b.price)
        break
      case 'high-low':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews)
        break
      default:
        break
    }
    return result
  }, [filters, search, sort, filterParam])

  return (
    <div className="page products-page">
      <div className="page-banner">
        <h1>
          {search ? `Search Results for "${search}"` : filterParam === 'new' ? 'New Arrivals' : initialCategory ? `${initialCategory} Fashion` : 'Explore Our Collection'}
        </h1>
        <p>{filtered.length} products available</p>
      </div>

      <div className="container products-layout">
        <button className="mobile-filter-btn" onClick={() => setMobileFilters(true)}>
          <SlidersHorizontal size={18} /> Filters
        </button>

        <div className={`filter-wrapper ${mobileFilters ? 'show' : ''}`}>
          {mobileFilters && (
            <div className="filter-overlay" onClick={() => setMobileFilters(false)} />
          )}
          <div className="filter-panel">
            <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileFilters(false)} />
          </div>
        </div>

        <div className="products-main">
          <div className="toolbar">
            <SearchBar />
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="newest">Newest</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
          {search && (
            <button className="clear-search-chip" onClick={() => setSearch('')}>
              <X size={14} /> Clear search
            </button>
          )}
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  )
}

export default Products
