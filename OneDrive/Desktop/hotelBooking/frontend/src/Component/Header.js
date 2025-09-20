// src/components/Header.js (with logout fix)
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    
    // Listen for login events
    const handleLogin = () => {
      const userData = localStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
    };
    
    // Listen for logout events
    const handleLogout = () => {
      setUser(null);
    };
    
    // Handle scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('userLoggedIn', handleLogin);
    window.addEventListener('userLoggedOut', handleLogout);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('userLoggedIn', handleLogin);
      window.removeEventListener('userLoggedOut', handleLogout);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('userLoggedOut'));
    navigate('/');
  };

  // Get user role or default to 'guest'
  const userRole = user?.data.role || 'guest';
  const username = user?.data?.username || 'User';

  // Avatar text logic
  let avatarText = 'U'; // default
  if (userRole === 'manager') {
    avatarText = 'M';
  } else if (userRole === 'user') {
    avatarText = 'U';
  } else {
    avatarText = username.charAt(0).toUpperCase();
  }

  return (
    <header 
      className={`header ${scrolled ? 'scrolled' : ''}`}
      style={{
        background: "linear-gradient(135deg, #2c3e50, #4a6491)",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)"
      }}
    >
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">🏨</div>
            <div className="logo-text">StayEase</div>
          </Link>
          
          <nav className="nav-links">
            <Link to="/hotels">Hotels</Link>
              {userRole === 'user' &&( <Link to="/userBookings">My Bookings</Link>)}
              
            {/* Admin-specific links */}
            {userRole === 'admin' && (
              <>
                <Link to="/admin/hotels">Manage Hotels</Link>
                <Link to="/admin/users">Manage Users</Link>
              </>
            )}
            
          </nav>
          
          <div className="user-section">
            {user ? (
              <div className="user-info">
                <div className="avatar-circle">
                  {avatarText}
                </div>
                <div className="user-details">
                  <span className="username">{user?.data.username || 'User'}</span>
                  <span className="role-badge">{userRole}</span>
                </div>
                <button 
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  <span className="logout-icon">🚪</span> Logout
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/register" className="register-btn">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}