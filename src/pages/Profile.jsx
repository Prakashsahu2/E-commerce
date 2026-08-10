import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Package, Heart, LogOut, ShoppingBag } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import ProtectedRoute from '../components/ProtectedRoute'

const ProfileContent = () => {
  const { currentUser, logout, updateProfile } = useAuth()
  const { wishlist } = useWishlist()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [userInfo, setUserInfo] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    mobile: currentUser?.mobile || ''
  })

  if (!currentUser) return null

  const orders = JSON.parse(localStorage.getItem('fashionhub_orders') || '[]')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    updateProfile(userInfo)
    setEditing(false)
  }

  return (
    <div className="page container profile-page">
      <div className="page-title"><h1>My Profile</h1></div>

      <div className="profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
          <h2>Welcome, {currentUser.name}</h2>
          <p className="profile-email">{currentUser.email}</p>
          <ul className="profile-menu">
            <li><Link to="/profile"><User size={18} /> My Profile</Link></li>
            <li><Link to="/orders"><Package size={18} /> My Orders ({orders.length})</Link></li>
            <li><Link to="/wishlist"><Heart size={18} /> Wishlist ({wishlist.length})</Link></li>
            <li><button onClick={handleLogout}><LogOut size={18} /> Logout</button></li>
          </ul>
        </aside>

        <div className="profile-main">
          <div className="profile-card">
            <div className="profile-card-header">
              <h3><User size={20} /> Personal Information</h3>
              <button className="btn btn-outline btn-sm" onClick={() => setEditing(!editing)}>
                {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            {editing ? (
              <form onSubmit={handleUpdate} className="profile-edit-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" value={userInfo.name} onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={userInfo.email} onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Mobile</label>
                  <input type="tel" value={userInfo.mobile} onChange={(e) => setUserInfo({ ...userInfo, mobile: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </form>
            ) : (
              <div className="profile-details">
                <div className="profile-detail"><Mail size={18} /><div><span>Email</span><strong>{currentUser.email}</strong></div></div>
                <div className="profile-detail"><Phone size={18} /><div><span>Mobile</span><strong>{currentUser.mobile || 'Not provided'}</strong></div></div>
                <div className="profile-detail"><ShoppingBag size={18} /><div><span>Total Orders</span><strong>{orders.length}</strong></div></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const Profile = () => {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}

export default Profile
