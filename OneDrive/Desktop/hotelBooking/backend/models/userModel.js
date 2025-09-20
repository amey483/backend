const mongoose=require('mongoose');
// const bcrypt=require('bycrptjs');
const { required } = require('joi');

const userSchema=new mongoose.Schema({
    userName:{
        type:String,
    },
    email:{
        type:String,
    },
    phoneNo:{
        type:String
    },
    city:{
        type:String,
    },
    pinCode:{
        type:Number,
    },
    role:{
        type:String, 
        enum:["user", "manager"],
        default:'user'
    },
    bookings:[{ type:mongoose.Schema.Types.ObjectId, ref:'Booking'}]
});

module.exports=mongoose.model("users",userSchema);