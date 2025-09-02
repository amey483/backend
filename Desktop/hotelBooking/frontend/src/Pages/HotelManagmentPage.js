// src/Pages/HotelManagementPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    FaUser, FaHotel, FaCalendarCheck, FaCalendarTimes, FaMoneyBillWave,
    FaSearch, FaEdit, FaCog, FaBed, FaSave
} from 'react-icons/fa';

export default function HotelManagementPage() {
    const { hotelId } = useParams();
    const navigate = useNavigate();
    const [hotel, setHotel] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('bookings');
    const [formData, setFormData] = useState({
        name: '',
        city: '',
        country: '',
        description: '',
        pincode: '',
        address: ''
    });

    useEffect(() => {
        const fetchHotelData = async () => {
            try {
                setLoading(true);

                // Fetch hotel details
                const hotelRes = await fetch(`http://localhost:5000/api/hotels/${hotelId}`);
                if (!hotelRes.ok) throw new Error('Failed to fetch hotel details');
                const hotelData = await hotelRes.json();
                setHotel(hotelData);
                setFormData({
                    name: hotelData.name,
                    city: hotelData.city,
                    country: hotelData.country,
                    description: hotelData.description || '',
                    pincode: hotelData.pincode || '',
                    address: hotelData.address || ''
                });

                // Fetch bookings
                const bookingsRes = await fetch(`http://localhost:5000/api/bookings/getHotelBooking/${hotelId}`);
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

        fetchHotelData();
    }, [hotelId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveChanges = async () => {
        try {
            console.log({ hotelId })
            console.log(JSON.stringify(formData), "lllll")
            const res = await fetch(`http://localhost:5000/api/hotels/${hotelId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json' // Add this header
                },
                body: JSON.stringify(formData)
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to update hotel');
            }

            const updatedHotel = await res.json();
            setHotel(updatedHotel);

            // Show success message
            alert('Hotel updated successfully!');

        } catch (err) {
            setError(err.message);
            console.error('Update error:', err);
            alert(`Error: ${err.message}`);
        }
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
                    <h4>Error Loading Hotel</h4>
                    <p>{error}</p>
                    <Link to="/manager/dashboard" className="btn btn-primary">
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="hotel-management-page">
            <div className="container" style={{ paddingTop: '6rem', paddingBottom: '3rem' }}>

                {/* Hotel Header */}
                <div className="hotel-header mb-5 text-center bg-light p-4 rounded shadow-sm">
                    <div className="hotel-avatar mx-auto mb-3 d-flex align-items-center justify-content-center"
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
                        {hotel?.name?.charAt(0) || 'H'}
                    </div>

                    <h1 className="mt-0 mb-2" style={{ fontSize: '2.5rem', fontWeight: '700' }}>
                        {hotel?.name || 'Hotel Management'}
                    </h1>
                    <p className="text-muted mb-3">
                        {hotel?.city}, {hotel?.country}
                    </p>

                    <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <span className="badge bg-primary py-2">
                            ★ {hotel?.rating || 'N/A'} Rating
                        </span>
                        <span className="badge bg-info py-2">
                            {hotel?.type || 'Hotel'}
                        </span>
                        <span className="badge bg-success py-2">
                            {bookings.length} Bookings
                        </span>
                    </div>
                </div>

                {/* Management Tabs */}
                <ul className="nav nav-tabs mb-4">
                    <li className="nav-item">
                        <button
                            className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('bookings')}
                        >
                            <FaBed className="me-1" /> Bookings
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            <FaCog className="me-1" /> Settings
                        </button>
                    </li>
                </ul>

                {/* Tab Content */}
                {activeTab === 'bookings' && (
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-bottom-0 d-flex justify-content-between align-items-center">
                            <div>
                                <h3 className="mb-1">Current Bookings</h3>
                                <p className="text-muted mb-0">Manage guest reservations</p>
                            </div>
                            <button
                                className="btn btn-primary"
                                onClick={() => navigate(`/manager/booking/create/${hotelId}`)}
                            >
                                <FaUser className="me-1" /> New Booking
                            </button>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Guest</th>
                                        <th>Room</th>
                                        <th>Check-In</th>
                                        <th>Check-Out</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.slice(0, 5).map(booking => (
                                        <tr key={booking._id}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar-circle me-2">
                                                        <FaUser />
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold">{booking.user?.username || 'Guest'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="fw-bold">{booking.room?.roomType || 'Room'}</div>
                                            </td>
                                            <td>
                                                {new Date(booking.checkInDate).toLocaleDateString()}
                                            </td>
                                            <td>
                                                {new Date(booking.checkOutDate).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' :
                                                    booking.status === 'pending' ? 'bg-warning' :
                                                        booking.status === 'cancelled' ? 'bg-danger' : 'bg-secondary'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() => navigate(`/manager/booking/${booking._id}`)}
                                                    >
                                                        View
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="card-footer bg-white border-top-0 d-flex justify-content-between">
                            <div>
                                Showing {Math.min(5, bookings.length)} of {bookings.length} bookings
                            </div>
                            <Link
                                to={`/manager/hotel/${hotelId}/bookings`}
                                className="btn btn-sm btn-outline-secondary"
                            >
                                View All Bookings
                            </Link>
                        </div>
                    </div>
                )}


                {activeTab === 'settings' && (
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-bottom-0">
                            <h3 className="mb-1">Hotel Settings</h3>
                            <p className="text-muted mb-0">Update your hotel information</p>
                        </div>

                        <div className="card-body">
                            {/* Simple Edit Form */}
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Hotel Name *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>


                                <div className="col-md-6 mb-3">
                                    <label className="form-label">City *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>


                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Pincode *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>


                                <div className="col-12 mb-4">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        className="form-control"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows="3"
                                    />
                                </div>
                            </div>

                            <div className="d-flex justify-content-end">
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSaveChanges}
                                >
                                    <FaSave className="me-2" />
                                    Save Changes
                                </button>
                            </div>

                            <div className="mt-5">
                                <h5 className="mb-3">Room Management</h5>
                                <div className="d-flex flex-wrap gap-2">
                                    <button className="btn btn-outline-primary">
                                        <FaBed className="me-1" /> Add Room Type
                                    </button>
                                    <button className="btn btn-outline-secondary">
                                        <FaEdit className="me-1" /> Edit Room Prices
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Stats */}
                <div className="row mt-4 g-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h5 className="card-title">Today's Check-ins</h5>
                                        <h3 className="text-primary">8</h3>
                                    </div>
                                    <div className="fs-1 text-primary">🔑</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h5 className="card-title">Today's Check-outs</h5>
                                        <h3 className="text-info">5</h3>
                                    </div>
                                    <div className="fs-1 text-info">🚪</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h5 className="card-title">Available Rooms</h5>
                                        <h3 className="text-success">12/30</h3>
                                    </div>
                                    <div className="fs-1 text-success">🛏️</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}