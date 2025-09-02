const userService=require('../services/userService');
const joi=require('joi');

const userSchemaValidation=joi.object({
    userName:joi.string().required(),
    email:joi.string().email().required(),
    phoneNo:joi.string().pattern(/^[0-9]{10}$/).required(),
    city:joi.string().required(),
    pinCode:joi.number().required(),
    role:joi.string().required()
})
 
const createUserController=async(req,res)=>{
    try{
        const {error}=userSchemaValidation.validate(req.body)
        if(error){
            return res.status(403).json({message:error.details[0].message})
        }
        const user=await userService.createUser(req.body)
        res.status(200).json({data: user})
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

const loginUser=async (req,res)=>{
    try{
        const user=await userService.loginService(req.body);
        res.status(201).json({data:user})
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

const getUserController=async (req,res)=>{
    try{
        const {userId} = req.params
        const user=userService.getUserById(userId)
        if(error){
            return res.status(404).json({message:"User Not Found"})
        }
         return res.status(200).json({ data: user });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

const updateUserController= async(req,res)=>{
    try{
        const {userId}=req.params;
        const {error}=userSchemaValidation.validate(req.body)
        if(error){
            return res.status(402).json({message:error.details[0].message})
        }
        const updatedUser=await userService.updateUser(userId, req.body);
        return res.status(200).json({data: updatedUser})
    }catch(error){
        res.status(500).json({message: error.message})
    }

}

const deleteUserController=async(req,res)=>{
    try{
        const {userId}=req.params;
         await userService.deleteUser(userId);
        return res.json({message:"User deleted successfully"})
    }catch(erroror){
        return res.status(404).json({message:erroror.details[0].message})
    }
}

const getAllUserController=async(re,res)=>{
    try{
        const users=await userService.getAllUser();
        return res.status(200).json({data: users});
    }catch(erroror){
        res.status(500).json({message:erroror.details[0].message})
    }
}
module.exports={createUserController, getUserController, updateUserController,deleteUserController,getAllUserController, loginUser}