
const express=require('express');
const router=express.Router();
const bookingController=require('../controllers/bookingController');


router.post('/',bookingController.createBooking);

router.get('/getHotelBooking/:hotelId', bookingController.getAllHotelBookings);

router.get('/',bookingController.getAllBookings);

router.get('/user/:userId', bookingController.getBookingsByUser);

router.delete('/:id',bookingController.cancelBooking);

module.exports=router;
