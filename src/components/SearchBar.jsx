import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'

const SearchBar = ({ autoFocus = false, onClose }) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`)
      setQuery('')
      if (onClose) onClose()
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-bar">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search products, categories..."
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="clear-search" onClick={() => setQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>
    </form>
  )
}

export default SearchBar
