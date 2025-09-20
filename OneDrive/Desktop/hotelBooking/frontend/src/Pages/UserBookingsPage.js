import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchHotelById } from '../services/hotelService';
import { fetchRoomsByHotel } from '../services/roomService';

export default function RoomListPage() {
  const { hotelId } = useParams();
  const [rooms, setRooms] = useState([]);
  const [hotelName, setHotelName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRoomsAndHotel() {
      try {
        // Fetch hotel info to get hotel name
        const hotelRes = await fetchHotelById(hotelId)
        if (!hotelRes.ok) throw new Error('Hotel not found');
        const hotelData = await hotelRes.json();
        setHotelName(hotelData.name);

        // Fetch rooms for that hotel
        const roomRes = await fetchRoomsByHotel(hotelId)
        if (!roomRes.ok) throw new Error('Failed to fetch rooms');
        const roomData = await roomRes.json();
        setRooms(roomData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRoomsAndHotel();
  }, [hotelId]);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Rooms for Hotel: <strong>{hotelName || 'Loading...'}</strong></h2>

      {loading && <p>Loading rooms...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <>
          <div className="row">
            {rooms.length === 0 ? (
              <p>No rooms found for this hotel.</p>
            ) : (
              rooms.map((room) => (
                <div className="col-md-4 mb-4" key={room._id}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title">{room.roomType}</h5>
                      <p className="card-text">Price per Day: ₹{room.pricePerDay}</p>
                      <p className="card-text">Total Rooms: {room.totalRooms}</p>
                    </div>
                    <div className="card-footer d-flex justify-content-between">
                      <Link
                        to={`/manager/rooms/${hotelId}/edit/${room._id}`}
                        className="btn btn-primary btn-sm"
                      >
                        Edit
                      </Link>
                      <Link
                         to={`/manager/hotel/${hotelId}/bookings`}
                        className="btn btn-outline-secondary btn-sm"
                      >
                        View Bookings
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4">
            <Link
              to={`/manager/rooms/${hotelId}/create`}
              className="btn btn-success"
            >
              Add New Room
            </Link>
          </div>
        </>
      )}
    </div>
  );
}