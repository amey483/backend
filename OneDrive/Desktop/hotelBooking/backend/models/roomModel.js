const mongoose=require('mongoose');

const roomSchema=mongoose.Schema({
    hotel:{
        type:mongoose.Schema.Types.ObjectId, 
        ref:'Hotel',
    },
    roomType:{
        type:String,
    },
    pricePerDay:{
        type:Number
    },
    totalRooms:{
        type:Number
    }
});

module.exports=mongoose.model('Room', roomSchema)