import express from 'express';
import {register,login,logout,sendVerifyOtp,verifyEmail, isAuthenticated,sendResetOtp,resetPassword} from '../controllers/authcontroller.js';
import {userAuth} from '../middleware/userAuth.js';

const router=express.Router();

//register route
router.post('/register',register);

//login route
router.post('/login',login);

//logout route
router.post('/logout',logout);

//send verify otp route
router.post('/send-verify-email',userAuth,sendVerifyOtp);

//verify account using otp route
router.post('/verify-account',userAuth,verifyEmail);

router.post("/is-auth",userAuth,isAuthenticated);

router.post('/send-reset-otp',sendResetOtp);

//reset user password route
router.post('/reset-password',resetPassword);



export default router;
