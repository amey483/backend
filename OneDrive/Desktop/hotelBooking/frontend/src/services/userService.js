import axios from 'axios';

const API = 'https://hotel-mftb.onrender.com/api/users';

// const API = 'http://localhost:5000/api/users'

export const loginUser = async ({ identifier, role }) => {
  const res = await axios.post(`${API}/login`, { identifier, role });
  return res.data;
};

export async function registerUser(userData) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Registration failed");
  }

  const responseData = await response.json();
  return responseData;
}

// Login user
export async function loginUserBooking(payload) {
  const res = await fetch(`${API}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Login failed');
  }

  return res
}