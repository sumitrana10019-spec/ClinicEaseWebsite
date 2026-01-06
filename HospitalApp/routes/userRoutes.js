import express from 'express';
import { getAllUsers, getLoginUser, getStats, getUserDetails, updatePassword, updateUser, userLogin, userRegister } from '../controllers/userController.js';
import { isAdmin, userAuth } from '../middlewares/authMiddlewares.js';
import upload from '../middlewares/multer.js';

const router = express();

//REGISTER || POST
router.post("/register",userRegister);

//LOGIN || POST
router.post("/login",userLogin);

//update profile || PATCH
router.patch("/update/:id", userAuth, upload.single("image"), updateUser);

//update password || PATCH
router.patch("/update-password/:id",userAuth, updatePassword);

//get all users || GET
router.get("/get-all", userAuth, isAdmin, getAllUsers);

//get all stats || GET
router.get("/get-stats", userAuth, isAdmin, getStats);

//get user details || GET
router.get("/get-user/:id", userAuth, isAdmin, getUserDetails);

//get login user details || GET
router.get("/get-login-user/:id", userAuth, getLoginUser);

export default router;