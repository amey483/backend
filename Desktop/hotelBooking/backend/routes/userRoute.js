const express=require('express');
const router=express.Router();
const userController=require('../controllers/userController');

router.post("/",userController.createUserController);

router.post('/login', userController.loginUser);

router.get("/:userId",userController.getUserController);

router.put("/:userId", userController.updateUserController);

router.delete("/:userId",userController.deleteUserController);

router.get("/",userController.getAllUserController);

module.exports=router;