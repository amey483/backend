import axios from 'axios';

const API = 'https://hotel-mftb.onrender.com/api/bookings';
// const API= 'http://localhost:5000/api/bookings'

export const createBooking = async (bookingData) => {
  const res = await axios.post(API, bookingData);
  return res.data
};

export const fetchUserBookings = async (userId) => {
  const res = await axios.get(`${API}/user/${userId}`);
  return res.data;
};

export const fetchBookingsByHotelId = async (hotelId) => {
  try {
    const res = await fetch(`${API}/getHotelBooking/${hotelId}`);
    if (!res.ok) throw new Error('Failed to fetch bookings');
    return res
  } catch (err) {
    console.error("Error fetching bookings:", err);
    throw err;
  }
};