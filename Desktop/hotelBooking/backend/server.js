const express=require('express');
const dotenv = require('dotenv');
const cors=require('cors')
const DB=require('./db/db');
 
dotenv.config();

DB();

const app=express();
app.use(express.json());
app.use(cors());

app.use("/api/users",require ("./routes/userRoute") )

app.use('/api/hotels', require('./routes/hotelRoute'))

app.use('/api/rooms', require('./routes/roomRoute'))

app.use('/api/bookings', require('./routes/bookingRoutes'))

const port=process.env.PORT || 5000;
app.listen(port,()=>{
    console.log("Servere is running", port);
})
