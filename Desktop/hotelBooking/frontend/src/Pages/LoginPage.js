// src/Pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../Services/userService.js';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    console.log(e)
    e.preventDefault();
    if (!identifier) {
      setError('Please enter your email or phone number');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Call the API service
      const userData = await loginUser({ identifier, role });
      console.log({userData})
      // Save user data to localStorage
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update global state using localStorage change event
      window.dispatchEvent(new Event('userLoggedIn'));
      
      // Navigate to home page
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials and role.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="logo">
            <span className="logo-icon">🏨</span>
            <h1>StayEase</h1>
          </div>
          
          <h2>Welcome Back</h2>
          <p>Sign in to access your account</p>
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email or Phone Number</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="text"
                  placeholder="Enter your email or phone"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            
            <div className="input-group">
              <label>Login as</label>
              <div className="role-buttons">
                {['user', 'manager', 'admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`role-button ${role === r ? 'active' : ''}`}
                    onClick={() => setRole(r)}
                    disabled={loading}
                  >
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            <button 
              type="submit" 
              className={loading ? "login-button loading" : "login-button"}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
            
            <div className="links">
              <p>Don't have an account? <a href="#">Sign up</a></p>
            </div>
          </form>
        </div>
        
        <div className="login-right">
          <div className="overlay"></div>
          <div className="right-content">
            <h2>Discover Your Perfect Stay</h2>
            <p>Experience luxury accommodations with StayEase</p>
            <div className="features">
              <div className="feature">
                <span>⭐</span>
                <p>Verified properties</p>
              </div>
              <div className="feature">
                <span>🔒</span>
                <p>Secure login</p>
              </div>
              <div className="feature">
                <span>❤️</span>
                <p>24/7 customer support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}