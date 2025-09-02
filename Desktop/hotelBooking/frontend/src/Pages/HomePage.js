import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../Component/Footer.js';

export default function HomePage() {
  const [userRole, setUserRole] = useState('guest');
  const [loading, setLoading] = useState(true);
  const [managerHotels, setManagerHotels] = useState([]);
  const [hotelLoading, setHotelLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkUserRole = () => {
      const userData = localStorage.getItem('user');

      if (userData && JSON.parse(userData)?.data.role) {
        setUserRole(JSON.parse(userData)?.data.role);
      } else {
        setUserRole('guest');
      }

      setLoading(false);
    };

    checkUserRole();

    // Add event listener for login/logout events
    window.addEventListener('userLoggedIn', checkUserRole);
    window.addEventListener('userLoggedOut', checkUserRole);

    return () => {
      window.removeEventListener('userLoggedIn', checkUserRole);
      window.removeEventListener('userLoggedOut', checkUserRole);
    };
  }, []);

  useEffect(() => {
    if (userRole === 'manager') {
      fetchManagerHotels();
    }
  }, [userRole]);

  const fetchManagerHotels = async () => {
    setHotelLoading(true);
    setError(null);
    try {
      const userData = JSON.parse(localStorage.getItem('user'));
      if (!userData || !userData?.data._id) {
        throw new Error('Manager ID not found');
      }

      const response = await fetch('http://localhost:5000/api/hotels/getAllManagerHotel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          manager: userData?.data._id
        })
      });
      console.log({response})
      if (!response.ok) {
        throw new Error('Failed to fetch hotels');
      }

      const data = await response.json();
      setManagerHotels(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching hotels:', err);
    } finally {
      setHotelLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Admin Dashboard - Shows hotels and users
  if (userRole === 'admin') {
    return (
      <div className="admin-dashboard">
        <div className="container py-5">
          <h1 className="text-center mb-4">Admin Dashboard</h1>

          <div className="row">
            <div className="col-md-6">
              <div className="card mb-4">
                <div className="card-header bg-primary text-white">
                  <h2>Manage Hotels</h2>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>Hotels Overview</h3>
                    <span className="badge bg-primary">5 Properties</span>
                  </div>

                  <ul className="list-group">
                    {['Grand Plaza Hotel', 'Seaside Resort', 'Mountain Lodge', 'Urban Suites', 'Heritage Inn'].map((hotel, index) => (
                      <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                        {hotel}
                        <div>
                          <span className="badge bg-info me-2">24 Rooms</span>
                          <span className="badge bg-success">Active</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="d-grid mt-3">
                    <Link to="/admin/hotels" className="btn btn-outline-primary">
                      Manage All Hotels
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card">
                <div className="card-header bg-info text-white">
                  <h2>Manage Users</h2>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>Users Overview</h3>
                    <span className="badge bg-info">32 Users</span>
                  </div>

                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'John Doe', email: 'john@example.com', role: 'user' },
                        { name: 'Jane Smith', email: 'jane@example.com', role: 'manager' },
                        { name: 'Admin User', email: 'admin@example.com', role: 'admin' }
                      ].map((user, index) => (
                        <tr key={index}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td><span className="badge bg-secondary">{user.role}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="d-grid mt-3">
                    <Link to="/admin/users" className="btn btn-outline-info">
                      Manage All Users
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Manager Dashboard - Shows booking details
  if (userRole === 'manager') {
    return (
      <div className="manager-dashboard">
        <div className="container py-5">
          <h1 className="text-center mb-4">Manager Dashboard</h1>

          <div className="card mb-4">
            <div className="card-header bg-primary text-white">
              <div className="d-flex justify-content-between align-items-center">
                <h2>My Hotels</h2>
                <button
                  className="btn btn-light btn-sm"
                  onClick={fetchManagerHotels}
                  disabled={hotelLoading}
                >
                  {hotelLoading ? (
                    <span className="spinner-border spinner-border-sm me-1"></span>
                  ) : (
                    <span>🔄</span>
                  )}
                  Refresh
                </button>
              </div>
            </div>
            <div className="card-body">
              {error ? (
                <div className="alert alert-danger">
                  Error: {error}
                </div>
              ) : hotelLoading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading hotels...</span>
                  </div>
                  <p className="mt-2">Loading your hotels...</p>
                </div>
              ) : managerHotels.length === 0 ? (
                <div className="text-center py-4">
                  <h4>No Hotels Found</h4>
                  <p>You haven't added any hotels yet.</p>
                  <Link to="/manager/add-hotel" className="btn btn-primary">
                    Add Your First Hotel
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead className="table-light">
                      <tr>
                        <th>Hotel</th>
                        <th>Location</th>
                        <th>Rooms</th>
                         <th>Description</th>
                          <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {managerHotels.map(hotel => (
                        <tr key={hotel._id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="hotel-avatar me-3">
                                {hotel.name.charAt(0)}
                              </div>
                              <div>
                                <strong>{hotel.name}</strong>
                                <div className="text-muted small">{hotel.type}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div>
                              {hotel.city}
                              <div className="text-muted small">{hotel.address}</div>
                            </div>
                          </td>
                          <td>{hotel.totalRoomsCount || 0}</td>
                           <td>
                            <div>
                              <div className="text-muted small">{hotel.description}</div>
                            </div>
                          </td>
                           <td>
                            <div className="d-flex gap-2">
                              <Link 
                                to={`/manager/hotel/${hotel._id}`}
                                className="btn btn-sm btn-outline-primary"
                              >
                                Manage
                              </Link>
                              <Link 
                                to={`/manager/hotel/${hotel._id}/bookings`}
                                className="btn btn-sm btn-outline-success"
                              >
                                Bookings
                              </Link>
                                <Link 
                                to={`/manager/rooms/${hotel._id}`}
                                className="btn btn-sm btn-outline-success"
                              >
                                Manage Rooms
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-header bg-warning">
                  <h3>Room Availability</h3>
                </div>
                <div className="card-body">
                  <p>Check and update room availability across properties</p>
                  <Link to="/manager/availability" className="btn btn-warning">
                    Manage Availability
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-header bg-secondary text-white">
                  <h3>Revenue Reports</h3>
                </div>
                <div className="card-body">
                  <p>View financial reports and revenue analytics</p>
                  <Link to="/manager/reports" className="btn btn-secondary">
                    View Reports
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-header bg-danger text-white">
                  <h3>Add New Hotel</h3>
                </div>
                <div className="card-body">
                  <p>Create a new hotel listing for your property</p>
                  <Link to="/manager/add-hotel" className="btn btn-danger">
                    Add Hotel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }


  // Regular User/Guest Homepage
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1 className="hero-title">Discover Your Perfect Stay</h1>
            <p className="hero-subtitle">Find and book exceptional accommodations worldwide. Your comfort is our priority.</p>

            {/* Search Form */}
            <div className="search-container">
              <div className="search-card">
                <div className="search-input-group">
                  <span className="search-icon">📍</span>
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className="search-input"
                  />
                </div>

                <div className="search-input-group">
                  <span className="search-icon">📅</span>
                  <input
                    type="date"
                    className="search-input"
                  />
                </div>

                <div className="search-input-group">
                  <span className="search-icon">📅</span>
                  <input
                    type="date"
                    className="search-input"
                  />
                </div>

                <div className="search-input-group">
                  <span className="search-icon">👥</span>
                  <select className="search-input">
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <Link to="/hotels" className="btn btn-primary search-btn">
                  Search Hotels
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      <section className="popular-destinations">
        <div className="container">
          <h2 className="section-title">Popular Destinations</h2>
          <p className="section-subtitle">Explore our most sought-after locations</p>

          <div className="destinations-grid">
            {[
              { name: "Bali", properties: 1245 },
              { name: "Paris", properties: 986 },
              { name: "Tokyo", properties: 876 },
              { name: "New York", properties: 1120 }
            ].map((dest, index) => (
              <div key={index} className="destination-card">
                <div className={`destination-image destination-${dest.name.toLowerCase().replace(' ', '')}`}></div>
                <div className="destination-info">
                  <h3>{dest.name}</h3>
                  <p>{dest.properties} properties</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose StayEase</h2>
          <p className="section-subtitle">Experience the difference with our premium services</p>

          <div className="features-grid">
            {[
              { icon: "★", title: "Verified Reviews", description: "Real guest reviews to help you choose" },
              { icon: "🍴", title: "Dining Options", description: "Discover hotels with great restaurants" },
              { icon: "📶", title: "Free WiFi", description: "Stay connected wherever you go" },
              { icon: "🏊", title: "Swimming Pools", description: "Find properties with pools" },
              { icon: "💆", title: "Spa Services", description: "Relax and rejuvenate during your stay" },
              { icon: "🅿️", title: "Free Parking", description: "Convenient for road trippers" }
            ].map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Guests Say</h2>
          <p className="section-subtitle">Real experiences from travelers like you</p>

          <div className="testimonials-grid">
            {[
              {
                id: 1,
                text: "Found the perfect beachfront villa through StayEase. The booking process was seamless and the property exceeded our expectations!",
                author: "Sarah Johnson",
                rating: 5
              },
              {
                id: 2,
                text: "The hotel recommendations were spot on. We had an amazing family vacation thanks to StayEase's personalized suggestions.",
                author: "Michael Chen",
                rating: 4
              },
              {
                id: 3,
                text: "As a frequent traveler, I appreciate how easy it is to find and book quality accommodations. The loyalty rewards are a nice bonus!",
                author: "David Rodriguez",
                rating: 5
              }
            ].map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star-icon">★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-author">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container cta-content">
          <h2>Ready for Your Next Adventure?</h2>
          <p>Join millions of travelers who trust StayEase for their accommodation needs</p>
          <Link to="/hotels" className="btn btn-light btn-lg">Find Your Perfect Stay Now</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}