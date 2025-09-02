import React, { useEffect, useState } from 'react';
import { fetchHotels } from '../Services/hotelService.js';
import { Link } from 'react-router-dom';

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchHotels().then(setHotels).catch(console.error);
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">🏨 Available Hotels</h2>
      <div className="row">
        {hotels.length === 0 ? (
          <p className="text-center text-muted">No hotels found.</p>
        ) : (
          hotels.map(hotel => (
            <div key={hotel._id} className="col-md-4 mb-4">
              <div className="card shadow h-100">
                <img
                  src="https://source.unsplash.com/400x200/?hotel"
                  className="card-img-top"
                  alt="Hotel"
                />
                <div className="card-body">
                  <h5 className="card-title">{hotel.name}</h5>
                  <p className="card-text">
                    <strong>City:</strong> {hotel.city}<br />
                    <strong>Pincode:</strong> {hotel.pincode}
                  </p>
                  <Link to={`/booking/${hotel._id}`} className="btn btn-outline-primary w-100">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}