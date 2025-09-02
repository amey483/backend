import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddHotelPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    pincode: '',
    amenities: []
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState(null);

  const amenitiesOptions = [
    'WiFi', 'Swimming Pool', 'Spa', 'Restaurant',
    'Gym', 'Parking', 'Airport Shuttle', 'Pet Friendly',
    'Room Service', 'Bar', 'Conference Rooms', 'Family Rooms'
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => {
      if (prev.amenities.includes(amenity)) {
        return {
          ...prev,
          amenities: prev.amenities.filter(a => a !== amenity)
        };
      } else {
        return {
          ...prev,
          amenities: [...prev.amenities, amenity]
        };
      }
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Hotel name is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (!user || !user.data._id) {
      alert('User information missing. Please log in again.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        manager: user.data._id
      };

      const response = await fetch('http://localhost:5000/api/hotels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create hotel');
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/manager/dashboard');
      }, 2000);
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        submit: error.message || 'Failed to create hotel. Please try again.'
      }));
      console.error('Error creating hotel:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-hotel-page">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Add New Hotel</h2>
                <p>Create a listing for your property</p>
              </div>

              <div className="card-body">
                {success ? (
                  <div className="text-center py-5">
                    <div className="success-icon mb-3">🏨✅</div>
                    <h3 className="text-success">Hotel Created Successfully!</h3>
                    <p>Your hotel has been added to our platform.</p>
                    <p>Redirecting to dashboard...</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {errors.submit && (
                      <div className="alert alert-danger">
                        {errors.submit}
                      </div>
                    )}

                    <div className="mb-4">
                      <h4 className="border-bottom pb-2 mb-3">Basic Information</h4>

                      <div className="mb-3">
                        <label className="form-label">Hotel Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                          placeholder="Enter hotel name"
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          className="form-control"
                          rows="3"
                          placeholder="Describe your hotel, facilities, and unique features"
                        ></textarea>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="border-bottom pb-2 mb-3">Location Details</h4>

                      <div className="mb-3">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Street address"
                        />
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">City *</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                            placeholder="Enter city"
                          />
                          {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                        </div>

                        <div className="col-md-6 mb-3">
                          <label className="form-label">Pincode *</label>
                          <input
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            className={`form-control ${errors.pincode ? 'is-invalid' : ''}`}
                            placeholder="6-digit pincode"
                            maxLength="6"
                          />
                          {errors.pincode && <div className="invalid-feedback">{errors.pincode}</div>}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="border-bottom pb-2 mb-3">Amenities</h4>
                      <p className="text-muted mb-3">Select amenities available at your hotel</p>

                      <div className="row">
                        {amenitiesOptions.map((amenity, index) => (
                          <div className="col-md-4 mb-2" key={index}>
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={`amenity-${index}`}
                                checked={formData.amenities.includes(amenity)}
                                onChange={() => handleAmenityChange(amenity)}
                              />
                              <label className="form-check-label" htmlFor={`amenity-${index}`}>
                                {amenity}
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="d-flex justify-content-between mt-5">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => navigate(-1)}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary px-4"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Creating Hotel...
                          </>
                        ) : 'Add Hotel'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
