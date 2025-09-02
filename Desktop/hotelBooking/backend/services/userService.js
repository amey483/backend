const userModel=require('../models/userModel');
const { user } = require('../routes/userRoute');

const createUser=async(data)=>{
    try{
        const {userName, email, phoneNo, city, pinCode, role}=data;
        const checkUserExist=await userModel.findOne({email, role})
        if(checkUserExist){
            return {
                statusCode:400,
                message:"User Already Exists",
                data:checkUserExist
            }
        }
        const createData={
            userName,
            email,
            phoneNo,
            city,
            pinCode,
            role
        }
        const createUser=await userModel.create(createData)
        return {
            statusCode:201,
            message:"User Creatted Successfully",
            data:createUser
        }
    }catch(err){
        console.log(err,"Error")
         return false;
    }
}

const getUserById= async(userId)=>{
    try{
        const user=await userModel.findById(userId)
        if(!user){
            throw new Error('User does not exist')
        }
        return user;
    }
    catch(err){
        console.log(err,"Error")
         return false;
    }
}

const loginService=async (data)=>{
    const{identifier, role}=data;
    const user=await userModel.findOne({
        $or:[
            {email:identifier,},
            {phoneNo:identifier}
        ],
        role
    });
    if(!user){
        throw new Error('User not found');
    }
    return user;
}

const updateUser=async(userId, data)=>{
    try{
        const {userName, email, phoneNo,city, pinCode, role}=data;
        const user=await userModel.findById(userId);
            if(!user){
                throw new Error('User does not exist')
             }

             user.userName=userName || user.userName ;
             user.email=email || user.email ;
             user.phoneNo=phoneNo || user.phoneNo;
             user.city = city || user.city;
             user.pinCode = pinCode || user.pinCode;

             await user.save()
             return user;
       }catch (err){
            console.log(err,"Error")
           return false;
       }
}

const deleteUser=async (userId)=>{
    try{
        const user=await userModel.findByIdAndDelete(userId);
         if (!user) {
         throw new Error('User not found');
         }
        return user;
    }catch(err){
        console.log(err,'Error')
    }
}
 
const getAllUser=async ()=>{
    try{
        const users=await userModel.find();
        return users;
    }catch(err){
        console.log(err,"Error")
    }
}
module.exports={
    createUser,
    getUserById,
    loginService,
    updateUser,
    deleteUser,
    getAllUser,
}