import axios from 'axios';

const API = 'http://localhost:5000/api/users';

export const loginUser = async ({ identifier, role }) => {
  const res = await axios.post(`${API}/login`, { identifier, role });
  return res.data;
};