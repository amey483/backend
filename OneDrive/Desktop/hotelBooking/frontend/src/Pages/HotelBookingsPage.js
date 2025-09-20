// src/pages/HotelBookingsPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaUser, FaCalendarCheck, FaCalendarTimes, FaMoneyBillWave, FaSearch } from 'react-icons/fa';
import { fetchHotelById } from '../services/hotelService';
import { fetchBookingsByHotelId } from '../services/bookingService';

export default function HotelBookingsPage() {
  const { hotelId } = useParams();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hotelDetails, setHotelDetails] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch hotel details
        const hotelRes = await fetchHotelById(hotelId)
        if (!hotelRes.ok) throw new Error('Failed to fetch hotel details');
        const hotelData = await hotelRes.json();
        setHotelDetails(hotelData);
        
        // Fetch bookings
        const bookingsRes = await fetchBookingsByHotelId(hotelId)
        if (!bookingsRes.ok) throw new Error('Failed to fetch bookings');
        const bookingsData = await bookingsRes.json();
        setBookings(bookingsData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [hotelId]);

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.user?.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.user?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.room?.roomType?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const statusClasses = {
      confirmed: 'bg-success',
      pending: 'bg-warning',
      cancelled: 'bg-danger',
      completed: 'bg-info'
    };
    
    return (
      <span className={`badge ${statusClasses[status] || 'bg-secondary'}`}>
        {"Active"}
      </span>
    );
  };

  const getDaysDifference = (checkIn, checkOut) => {
    const oneDay = 24 * 60 * 60 * 1000;
    const diffDays = Math.round(Math.abs((new Date(checkOut) - new Date(checkIn)) / oneDay));
    return `${diffDays} ${diffDays === 1 ? 'day' : 'days'}`;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          <h4>Error Loading Bookings</h4>
          <p>{error}</p>
          <Link to="/manager/dashboard" className="btn btn-primary">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-bookings-page">
      {/* Main container with top padding to avoid fixed header overlap */}
      <div className="container" style={{ paddingTop: '6rem', paddingBottom: '3rem' }}>
        
        {/* Revised Hotel Header - No fixed positioning */}
        <div className="hotel-header mb-5 text-center bg-light p-4 rounded shadow-sm position-relative">
          <div 
            className="hotel-avatar mx-auto mb-3 d-flex align-items-center justify-content-center"
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#4361ee',
              color: 'white',
              fontSize: '2rem',
              fontWeight: 'bold'
            }}
          >
            {hotelDetails?.name?.charAt(0) || 'H'}
          </div>
          
          <h1 className="mt-0 mb-2" style={{ fontSize: '2.5rem', fontWeight: '700' }}>
            {hotelDetails?.name || 'Hotel Bookings'}
          </h1>
          
          <p className="text-muted mb-3">
            {hotelDetails?.city}, {hotelDetails?.country}
          </p>
          
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <span className="badge bg-primary py-2">
              ★ {hotelDetails?.rating || 'N/A'} Rating
            </span>
            <span className="badge bg-info py-2">
              {hotelDetails?.type || 'Hotel'}
            </span>
            <span className="badge bg-success py-2">
              {bookings.length} Bookings
            </span>
          </div>
        </div>
        
        {/* Filters */}
        <div className="card mb-4 border-0 shadow-sm">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <FaSearch />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0"
                    placeholder="Search bookings..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <select 
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="col-md-3">
                <button 
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bookings Table */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-bottom-0 pt-4">
            <h2 className="mb-1">Hotel Bookings</h2>
            <p className="text-muted mb-0">All bookings for this property</p>
          </div>
          
          {filteredBookings.length === 0 ? (
            <div className="card-body text-center py-5">
              <div className="empty-state-icon mb-3" style={{ fontSize: '4rem' }}>📭</div>
              <h4>No Bookings Found</h4>
              <p className="text-muted">
                {searchQuery || statusFilter !== 'all' 
                  ? 'Try changing your search or filter criteria' 
                  : 'This hotel has no bookings yet'}
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Booking ID</th>
                    <th>Guest</th>
                    <th>Room</th>
                    <th>Dates</th>
                    <th>Duration</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(booking => (
                    <tr key={booking._id}>
                      <td>
                        <div className="fw-bold small">BK-{booking._id.slice(-6).toUpperCase()}</div>
                        <div className="text-muted small">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div 
                            className="avatar-circle me-2 d-flex align-items-center justify-content-center"
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              backgroundColor: '#e9ecef',
                              color: '#495057'
                            }}
                          >
                            <FaUser />
                          </div>
                          <div>
                            <div className="fw-bold">{booking.user?.username || 'Guest'}</div>
                            <div className="text-muted small">{booking.user?.email || 'No email'}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="fw-bold">{booking.room?.roomType || 'Room'}</div>
                        <div className="text-muted small">₹{booking.room?.pricePerDay || 0}/day</div>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <div>
                            <div className="d-flex align-items-center text-success">
                              <FaCalendarCheck className="me-1" />
                              <span>{new Date(booking.checkInDate).toLocaleDateString()}</span>
                            </div>
                            <div className="d-flex align-items-center text-danger">
                              <FaCalendarTimes className="me-1" />
                              <span>{new Date(booking.checkOutDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {getDaysDifference(booking.checkInDate, booking.checkOutDate)}
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <FaMoneyBillWave className="text-success me-1" />
                          <span className="fw-bold">₹{booking.totalPrice}</span>
                        </div>
                      </td>
                      <td>
                        {getStatusBadge(booking.status)}
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary">
                            View
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            Invoice
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        {/* Summary Cards */}
        <div className="row mt-4 g-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white border-0 shadow-sm">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title mb-1">Total Bookings</h5>
                    <h3 className="card-text mb-0">{bookings.length}</h3>
                  </div>
                  <div className="fs-1">📊</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card bg-success text-white border-0 shadow-sm">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title mb-1">Confirmed</h5>
                    <h3 className="card-text mb-0">
                      {bookings.filter(b => b.status === 'confirmed').length}
                    </h3>
                  </div>
                  <div className="fs-1">✅</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card bg-warning text-dark border-0 shadow-sm">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title mb-1">Pending</h5>
                    <h3 className="card-text mb-0">
                      {bookings.filter(b => b.status === 'pending').length}
                    </h3>
                  </div>
                  <div className="fs-1">⏱️</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="card bg-info text-white border-0 shadow-sm">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title mb-1">Revenue</h5>
                    <h3 className="card-text mb-0">
                      ₹{bookings.reduce((sum, booking) => sum + booking.totalPrice, 0)}
                    </h3>
                  </div>
                  <div className="fs-1">💰</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}