import axios from 'axios';

const API = 'https://hotel-mftb.onrender.com/api/hotels';

// const API='http://localhost:5000/api/hotels'

export const fetchHotels = async () => {
  const res = await axios.get(API);
  return res.data;
};


// Create a new hotel
export async function createHotel(payload) {
  try {
    const response = await fetch(API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create hotel');
    }

    return response
  } catch (error) {
    throw error;
  }
}

export async function fetchManagerHotels(managerId) {
  try {
    const res = await fetch(`${API}/getAllManagerHotel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ manager: managerId }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Failed to fetch manager hotels');
    }

    return res
  } catch (error) {
    throw error;
  }
}

export const fetchHotelById = async (hotelId) => {
  try {
    const res = await fetch(`${API}/${hotelId}`);
    if (!res.ok) throw new Error('Failed to fetch hotel details');
    return res
  } catch (err) {
    console.error("Error fetching hotel:", err);
    throw err;
  }
};

// Update hotel details
export const updateHotel = async (hotelId, formData) => {
  try {
    const res = await fetch(`${API}/${hotelId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      throw new Error('Failed to update hotel');
    }

    return res
  } catch (err) {
    console.error("Error updating hotel:", err);
    throw err;
  }
};