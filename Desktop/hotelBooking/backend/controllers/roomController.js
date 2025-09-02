const joi = require('joi');
const roomService=require('../services/roomService');

const roomSchema=joi.object({
    hotelId:joi.string().required(),
    roomType:joi.string().required(),
    pricePerDay:joi.number().required(),
    totalRooms:joi.number().required(),
})


const createRoom=async(req,res)=>{
    const{error}=roomSchema.validate(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message})
    }

    try{
        const room=await roomService.createRoom(req.body);
        res.status(201).json(room)
    }catch(err){
        res.status(400).json({message: err.message})
    }
}

const getAllRooms=async(req,res)=>{
    try{
        const rooms= await roomService.getAllRooms();
        res.json(rooms);
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

const getRoomById=async(req,res)=>{
    try{
        const room =await roomService.getRoomById(req.params.id);
        res.json(room);
    }catch(err){
       res.status(404).json({message:err.message}) 
    }
}

const updateRoom=async(req,res)=>{
    // const {error}=roomSchema.validate(req.body);
    // if(error) return res.status(400).json({message:error.details[0].message})
        
    try{
        const room=await roomService.updateRoom(req.params.id,req.body);
        res.json(room);
    }catch(err){
        res.status(404).json({message:err.message});
    }
}


const deleteRoom=async (req,res)=>{
    try{
        const rooms=await roomService.deleteRoom(req.params.hotelId)
    }catch(err){
        res.status(500).json({message:err.message})
    }
};


const getRoomByHotel=async (req,res)=>{
    try{
        const rooms=await roomService.getRoomByHotel(req.params.hotelId);
        res.json(rooms);
    }catch(err){
        res.status(500).json({message:err.message})
    }
};

module.exports={
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
    getRoomByHotel,
}