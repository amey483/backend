import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditRoomPage() {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roomType: '',
    pricePerDay: '',
    totalRooms: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchRoomDetails() {
      try {
        const response = await fetch(`http://localhost:5000/api/rooms/${roomId}`);
        if (!response.ok) throw new Error('Failed to fetch room details');
        const roomData = await response.json();
        setFormData({
          roomType: roomData.roomType,
          pricePerDay: roomData.pricePerDay,
          totalRooms: roomData.totalRooms
        });
      } catch (error) {
        setErrors({ submit: error.message });
      }
    }

    fetchRoomDetails();
  }, [roomId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.roomType.trim()) newErrors.roomType = 'Room type is required';
    if (!formData.pricePerDay || formData.pricePerDay <= 0) newErrors.pricePerDay = 'Valid price is required';
    if (!formData.totalRooms || formData.totalRooms <= 0) newErrors.totalRooms = 'Total rooms is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch(`http://localhost:5000/api/rooms/${roomId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to update room');
      
      setLoading(false);
      navigate(`/manager/hotel/${hotelId}/bookings`);
    } catch (error) {
      setErrors({ submit: error.message });
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <h2>Edit Room</h2>

      <form onSubmit={handleSubmit}>
        {errors.submit && <div className="alert alert-danger">{errors.submit}</div>}

        <div className="mb-3">
          <label className="form-label">Room Type *</label>
          <input
            type="text"
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
            className={`form-control ${errors.roomType ? 'is-invalid' : ''}`}
            placeholder="Enter room type"
          />
          {errors.roomType && <div className="invalid-feedback">{errors.roomType}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Price per Day *</label>
          <input
            type="number"
            name="pricePerDay"
            value={formData.pricePerDay}
            onChange={handleChange}
            className={`form-control ${errors.pricePerDay ? 'is-invalid' : ''}`}
            placeholder="Enter price per day"
          />
          {errors.pricePerDay && <div className="invalid-feedback">{errors.pricePerDay}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Total Rooms *</label>
          <input
            type="number"
            name="totalRooms"
            value={formData.totalRooms}
            onChange={handleChange}
            className={`form-control ${errors.totalRooms ? 'is-invalid' : ''}`}
            placeholder="Enter total rooms"
          />
          {errors.totalRooms && <div className="invalid-feedback">{errors.totalRooms}</div>}
        </div>

        <div className="d-flex justify-content-between">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate(`/manager/rooms/${hotelId}/bookings`)}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Updating Room...
              </>
            ) : (
              'Update Room'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
