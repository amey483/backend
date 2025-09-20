const API=`https://hotel-mftb.onrender.com/api/rooms`

// const API='http://localhost:5000/api/rooms'
export async function createRoom(payload) {
  try {
    const response = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to add room');
    }

    return response
  } catch (error) {
    throw error;
  }
}


export async function fetchRoomsByHotel(hotelId) {
  try {
    const res = await fetch(`${API}/hotel/${hotelId}`);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Failed to load rooms');
    }
    return res
  } catch (error) {
    throw error;
  }
}

export async function fetchRoomById(roomId) {
  try {
    const res = await fetch(`${API}/${roomId}`);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Failed to load room details');
    }
    return res
  } catch (error) {
    throw error;
  }
}

// Update room by ID
export async function updateRoom(roomId, formData) {
  try {
    const res = await fetch(`${API}/${roomId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Failed to update room');
    }
    return res
  } catch (error) {
    throw error;
  }
}