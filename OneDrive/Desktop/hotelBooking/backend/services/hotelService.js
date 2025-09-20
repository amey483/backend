const Hotel=require('../models/hotelModel');
const roomModel=require('../models/roomModel');

const createHotel=async(data)=>{
  try{
    const {name,city, pinCode}=data;

    const existingHotel=await Hotel.findOne({name,city,pinCode});
    if(existingHotel){
        throw new Error('Hotel is already exixts in this city with the same pincode')
    }
    const hotel =new Hotel(data);
    return await hotel.save();

    }catch(err){
        console.log(err,"Error")
}
};

const getAllHotels=async()=>{
    return await Hotel.find();
}

const getAllManagerHotels=async(data)=>{
    const {manager}=data;

    const hotels=await Hotel.find({manager}).lean();
   
    const hotelIds=hotels.map(h=>h._id);
     console.log({hotelIds})
    const rooms=await roomModel.find({hotel: {$in: hotelIds } }).lean();
    console.log(rooms)
    const roomsByHotel={};
    const roomTotal={};

    rooms.forEach(room=>{
        const hotelId=room.hotel.toString();

        if(!roomsByHotel[hotelId]){
            roomsByHotel[hotelId]=[];
            roomTotal[hotelId]=[];
        }

        roomsByHotel[hotelId].push(room);
        roomTotal[hotelId] +=room.totalRooms;

    });

    const hotelsWithRoomDetails=hotels.map(hotel=>{
        const hotelId=hotel._id.toString();

        return{
            ...hotel,
            availableRooms: roomsByHotel[hotelId] || [],
            totalRoomsCount: roomTotal[hotelId] || 0
        };
    });

    return hotelsWithRoomDetails;
};


const getAllHotelById = async(id)=>{
    console.log(id)
    const hotel=await Hotel.findById(id);

    if(!hotel){
        throw new Error("Hotel not Found");
    }
    return hotel;
}

const updateHotel=async(id,data)=>{
    const hotel=await Hotel.findByIdAndUpdate(id, data, {new:true});
    if(!hotel){
         throw new Error("Hotel not Found");
    }
    return Hotel;
}

const deleteHotel=async(id)=>{
    const hotel=await Hotel.findByIdAndDelete(id)
       if(!hotel){
         throw new Error("Hotel not Found");
    }
    return Hotel;
}

const searchHotels=async(query)=>{
const{city, pinCode}=query;
const filter={};
if(city){
    filter.city=city;
}
if(pinCode){
    filter.pinCode=pinCode;
}
return await Hotel.find(filter);
}

module.exports={
    createHotel,
    getAllHotels,
    getAllHotelById,
    updateHotel,
    deleteHotel,
    searchHotels,
    getAllManagerHotels
};