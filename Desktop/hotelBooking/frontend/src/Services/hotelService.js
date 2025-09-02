import axios from 'axios';

const API = 'http://localhost:5000/api/hotels';

export const fetchHotels = async () => {
  const res = await axios.get(API);
  console.log(res,"res")
  return res.data;
};