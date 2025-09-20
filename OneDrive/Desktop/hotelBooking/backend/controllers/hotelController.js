const joi=require('joi');
const hotelService=require('../services/hotelService');


const hotelSchema=joi.object({
    name:joi.string().required(),
    description:joi.string().allow('', null),
    address:joi.string().allow('', null),
    city:joi.string().required(),
    pincode:joi.string().required(),
    manager:joi.string().required(),
    images: joi.array().items(joi.string().uri()).default([]),
    amenities: joi.array().items(joi.string()).default([]),
});


const updateHotelSchema=joi.object({
    name:joi.string().required(),
    description:joi.string().allow('', null),
    address:joi.string().allow('', null),
    city:joi.string().required(),
    pinCode:joi.string().required(),
    images:joi.array().items(joi.string().uri()).default([]),
    amenities:joi.array().items(joi.string()).default([]),
    manager:joi.string().optional()
})

const createHotel=async (req,res) =>{
    const {error}= hotelSchema.validate(req.body);
    if (error) return res.status(400).json({message: error.details[0].message});

    try{
        const hotel=await hotelService.createHotel(req.body);
        res.status(201).json(hotel);
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

const getAllHotels= async (req,res)=>{
    try{
        const hotels=await hotelService.getAllHotels();
        res.json(hotels)
    }catch(err){
        res.status(500).json({ message: err.message})
    }
};

const getAllUserHotelsController=async(req,res)=>{
    try{
        const hotels=await hotelService.getAllManagerHotels(req.body);
        res.json(hotels);
    }catch(err){
        console.log(err)
        res.status(500).json({message:err.message})
    }
}

const getHotelById=async(req,res)=>{
    try{
        const hotel = await hotelService.getAllHotelById(req.params.id);
        res.json(hotel);
    }catch(err){
        res.status(404).json({message: err.message})
    }
}

const updateHotel=async(req,res)=>{
    const {error}=updateHotelSchema.validate(req.body);
    if(error) return res.status(400).json({message: error.details[0].message})
        try{
            const hotel=await hotelService.updateHotel(req.params.id,req.body);
            res.json({
                data:hotel
            })
       }catch(err){
            res.status(404).json({message: err.message})
       }
}

const deleteHotel=async (req,res)=>{
    try{
        await hotelService.deleteHotel(req.params.id);
        res.json({message:"Hotel Deleted"})
    }catch(err){
        res.status(404).json({message: err.message})
    }
}

const searchHotels= async (req,res)=>{
    try{
        const hotels=await hotelService.searchHotels(req.query);
        res.json(hotels)
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports={
    createHotel,
    getAllHotels,
    getHotelById,
    updateHotel,
    deleteHotel,
    searchHotels,
    getAllUserHotelsController,
}