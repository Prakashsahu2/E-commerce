import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import SearchBar from './SearchBar'

const Navbar = () => {
  const { totalCount } = useCart()
  const { wishlist } = useWishlist()
  const { currentUser, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/men', label: 'Men' },
    { to: '/women', label: 'Women' },
    { to: '/kids', label: 'Kids' },
    { to: '/products?filter=new', label: 'New Arrivals' },
    { to: '/offers', label: 'Offers' }
  ]

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">F</span>
          Fashion<span className="logo-accent">Hub</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => (isActive && link.to === '/' ? 'active' : '')}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-icons">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <Search size={22} />
          </button>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <Heart size={22} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <ShoppingCart size={22} />
            {totalCount > 0 && <span className="badge">{totalCount}</span>}
          </Link>
          {currentUser ? (
            <div className="user-menu">
              <Link to="/profile" className="icon-btn user-btn" title={currentUser.name}>
                <User size={22} />
              </Link>
              <div className="user-dropdown">
                <span className="user-name">Welcome, {currentUser.name.split(' ')[0]}</span>
                <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)}>My Orders</Link>
                <button onClick={handleLogout}><LogOut size={15} /> Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn login-btn">Login</Link>
          )}
        </div>
      </div>

      {searchOpen && (
        <div className="search-dropdown">
          <SearchBar autoFocus onClose={() => setSearchOpen(false)} />
        </div>
      )}
    </header>
  )
}

export default Navbar
