import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function BookingPage() {
  const { id: hotelId } = useParams();
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomCount, setRoomCount] = useState(1);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [loginData, setLoginData] = useState({ identifier: '', role: 'user' });
  const [showDialog, setShowDialog] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setShowLogin(true);
    }

    fetch(`http://localhost:5000/api/rooms/hotel/${hotelId}`)
      .then(res => res.json())
      .then(data => setRooms(data))
      .catch(err => console.error('Failed to load rooms:', err));
  }, [hotelId]);

  const getDayDiff = () => {
    const inDate = new Date(checkInDate);
    const outDate = new Date(checkOutDate);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const totalPrice = selectedRoom ? selectedRoom.pricePerDay * getDayDiff() * roomCount : 0;

  const handleBooking = async () => {
    setErrorMsg('');
    if (!checkInDate || !checkOutDate || !selectedRoom) {
      setErrorMsg('Please fill all fields and select a room.');
      return;
    }

    if (roomCount < 1 || roomCount > selectedRoom.totalRooms) {
      setErrorMsg(`Select between 1 and ${selectedRoom.totalRooms} room(s).`);
      return;
    }

    try {
      setLoading(true);
      const bookingData = {
        hotel: hotelId,
        user: user._id,
        room: selectedRoom._id,
        checkInDate,
        checkOutDate,
        roomsBooked: roomCount,
        totalPrice,
      };
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      if (!res.ok) throw new Error('Booking failed');
      setShowDialog(true);
    } catch (err) {
      setErrorMsg('Booking failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      localStorage.setItem('user', JSON.stringify(data));
      window.location.reload();
    } catch (err) {
      alert('Login failed: ' + err.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Book Your Room</h2>
        <p className="text-muted">Choose your dates and room type to proceed</p>
      </div>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <label className="form-label">Check-in Date</label>
          <input type="date" className="form-control" value={checkInDate} onChange={e => setCheckInDate(e.target.value)} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Check-out Date</label>
          <input type="date" className="form-control" value={checkOutDate} onChange={e => setCheckOutDate(e.target.value)} />
        </div>
      </div>

      <h4 className="mb-3">Available Rooms</h4>
      {rooms.map(room => (
        <div
          key={room._id}
          className={`card shadow-sm mb-3 p-3 ${selectedRoom?._id === room._id ? 'border-success' : ''}`}
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedRoom(room);
            setRoomCount(1);
          }}
        >
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="mb-1">{room.roomType}</h5>
              <p className="mb-1">₹{room.pricePerDay} / night</p>
              <small className="text-muted">Available Rooms: {room.totalRooms}</small>
            </div>
            {selectedRoom?._id === room._id && <span className="badge bg-success">Selected</span>}
          </div>
        </div>
      ))}

      {selectedRoom && (
        <div className="mb-3">
          <label className="form-label">How many rooms?</label>
          <input
            type="number"
            className="form-control"
            value={roomCount}
            min="1"
            max={selectedRoom.totalRooms}
            onChange={e => setRoomCount(Number(e.target.value))}
          />
        </div>
      )}

      {selectedRoom && getDayDiff() > 0 && (
        <div className="mb-4">
          <h5>Total Price: ₹{totalPrice}</h5>
        </div>
      )}

      <button
        className="btn btn-primary w-100 py-2"
        onClick={handleBooking}
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Pay & Confirm'}
      </button>

      {/* Payment Dialog */}
      {showDialog && (
        <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">Payment Successful ✅</h5>
                <button className="btn-close" onClick={() => setShowDialog(false)}></button>
              </div>
              <div className="modal-body text-center">
                <p>Your booking has been confirmed!</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-success" onClick={() => setShowDialog(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <form className="modal-content" onSubmit={handleLoginSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">Login Required</h5>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={loginData.identifier}
                    onChange={e => setLoginData({ ...loginData, identifier: e.target.value })}
                  />
                </div>
                <input type="hidden" value="user" readOnly />
              </div>
              <div className="modal-footer">
                <button className="btn btn-primary w-100" type="submit">Login</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
