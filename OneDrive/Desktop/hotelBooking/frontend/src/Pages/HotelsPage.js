import React, { useEffect, useState } from "react";
import { fetchHotels } from "../services/hotelService";
import { Link, useLocation } from "react-router-dom";

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const cityFilter = queryParams.get("city");

  useEffect(() => {
    async function loadHotels() {
      try {
        setLoading(true);
        const allHotels = await fetchHotels();

        const filteredHotels = cityFilter
          ? allHotels.filter(
              (hotel) =>
                hotel.city.toLowerCase() === cityFilter.toLowerCase()
            )
          : allHotels;

        setHotels(filteredHotels);
      } catch (err) {
        console.error("Error fetching hotels:", err);
      } finally {
        setLoading(false);
      }
    }
    loadHotels();
  }, [cityFilter]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading hotels...</span>
        </div>
      </div>
    );
  }


  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">
        🏨 {cityFilter ? `Hotels in ${cityFilter}` : "Available Hotels"}
      </h2>
      <div className="row">
        {hotels.length === 0 ? (
          <p className="text-center text-muted">No hotels found.</p>
        ) : (
          hotels.map((hotel) => (
            <div key={hotel._id} className="col-md-4 mb-4">
              <div className="card shadow h-100">
                <img
                  src={hotel.imageUrl || "/images/hotels/hotel1.jpg"} // 🔹 fallback to dummy
                  className="card-img-top"
                  alt={hotel.name}
                  style={{ objectFit: "cover", height: "200px" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{hotel.name}</h5>
                  <p className="card-text">
                    <strong>City:</strong> {hotel.city}
                    <br />
                    <strong>Pincode:</strong> {hotel.pincode}
                  </p>
                  <Link
                    to={`/booking/${hotel._id}`}
                    className="btn btn-outline-primary w-100"
                  >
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