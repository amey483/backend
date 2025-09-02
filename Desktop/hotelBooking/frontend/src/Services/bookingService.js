
import axios from 'axios';

const API = 'http://localhost:5000/api/bookings';

export const createBooking = async (bookingData) => {
  const res = await axios.post(API, bookingData);
  return res.data;
};