import { Routes, Route } from 'react-router-dom';
import HomePage from './Pages/HomePage.js';
import HotelsPage from './Pages/HotelsPage.js';
import BookingPage from './Pages/BookingPage.js';
import LoginPage from './Pages/LoginPage.js';
import RegisterPage from './Pages/RegisterPage.js';
import HotelBookingsPage from './Pages/HotelBookingsPage.js';
import HotelManagementPage from './Pages/HotelManagmentPage.js'
import AddHotelPage from './Pages/AddHotelPage.js';
import RoomListPage from './Pages/RoomListPage.js';
import AddRoomPage from './Pages/AddRoomPage.js';
import EditRoomPage from './Pages/EditRoomPage.js';
import UserBookingsPage from './Pages/UserBookingsPage.js'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/hotels" element={<HotelsPage />} />
      <Route path="/userBookings" element={<UserBookingsPage />} />
      <Route path="/booking/:id" element={<BookingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/manager/hotel/:hotelId/bookings" element={<HotelBookingsPage />} />
      <Route path="/manager/hotel/:hotelId" element={<HotelManagementPage />} />
      <Route path='/manager/add-hotel' element={<AddHotelPage />} />
      <Route path='/manager/rooms/:hotelId' element={<RoomListPage />} />
      <Route path="/manager/rooms/:hotelId/create" element={<AddRoomPage />} />
      <Route path="/manager/rooms/:hotelId/edit/:roomId" element={<EditRoomPage />} />
    </Routes>
  );
}