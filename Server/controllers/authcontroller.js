import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import transporter from '../config/nodemailer.js';




export const register=async(req,res)=>{
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:'Please fill all fields'});
        }

        try{
            //check if user already exists
            const userExists=await userModel.findOne({email});
            if(userExists){
                return res.status(400).json({message:'User already exists'});
            }
            //when we don't have existing user we create a new user & store its password in hashed format
            const hashedPassword=await bcrypt.hash(password,10);
            const user=new userModel({
                name,
                email,
                password:hashedPassword
            });
            await user.save(); //This will save the user in the database

            //generate jwt token
            const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{
                expiresIn:'7d'
            });
            //set jwt token in cookie
            res.cookie('token',token,{
                httpOnly:true,//only http requests can access this cookie
                secure:process.env.NODE_ENV==='production'?true:false,
                sameSite:process.env.NODE_ENV==='production'?'none':'strict', //so whenever we are working on local envirment then we can write a strict because in the local development our back end will also run on Local Host and front end will also run on Local Host so it is the same envirment so we can write a strict but whenever we are deploying this app on live server then we can run the backend on another domain name and if our front end is running on another domain name and we have added a strict then it will not work so there we have to add same site none
                maxAge:7*24*60*60*1000 //7 days in ms 
            });

            //script to send email

            //send email
            const mailOptions={
                from:process.env.SENDER_EMAIL,
                to:email,
                subject:'Email Verification',
                html:`<p>Hello ${name},</p>
                <p>Please verify your email by clicking the link below:</p>
                <a href="http://localhost:4000/verify-email?token=${token}">Verify Email</a>`
            };
        
            await transporter.sendMail(mailOptions,(error,info)=>{
                if(error){
                    return res.status(400).json({message:error.message});
                }
                return res.status(200).json({message:'Email sent successfully'});
            });

            return res.status(200).json({message:'User registered successfully'});
        }catch(error){
            return res.status(400).json({message:error.message});
        }
    
}


export const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:'Please fill all fields'});
    }

    try{
        //check if user exists
        const user=await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:'Invalid email'});
        }
        //check if password is correct
        const isPasswordCorrect=await bcrypt.compare(password,user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({message:'Invalid password'});
        }
        //generate jwt token as user is already exists in database & password is correct
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{
            expiresIn:'7d'
        });
        //set jwt token in cookie
        res.cookie('token',token,{
            httpOnly:true,//only http requests can access this cookie
            secure:process.env.NODE_ENV==='production'?true:false,
            sameSite:process.env.NODE_ENV==='production'?'none':'strict',  
            maxAge:7*24*60*60*1000 //7 days in ms 
        });
        return res.status(200).json({message:'Login successful', token: token});
    }catch(error){
       return res.status(400).json({message:error.message});
    }
}

export const logout=async(req,res)=>{
    try{
        //clear jwt token cookie
        res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production'?true:false,
            sameSite:process.env.NODE_ENV==='production'?'none':'strict',
        });
        return res.status(200).json({message:'Logout successful'});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}

//Send verify otp to user email
export const sendVerifyOtp=async(req,res)=>{
   
   
    try{
         const {userId}=req.body;
    //check if userId is present in req.body
   const user=await userModel.findById(userId);
   if(user.isVerified){
        return res.status(400).json({message:'User already verified'});
   }
       
        //generate otp
        const otp=String(Math.floor(100000+Math.random()*900000));
        //set otp and expire time
        user.verifyOtp=otp;
        user.verifyOtpExpireAt=Date.now()+900000; //15 minutes in ms
        await user.save();
        //send otp email to user
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:user.email,   
            subject:'Account Verification OTP',
            html:`<p>Hello ${user.name},Welcome to GreatStack !!!</p>
            <p>Your verification OTP is: ${otp}.Verify your account using this OTP</p>
            <p>OTP is valid for 15 minutes only</p>`
        };
        await transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                return res.status(400).json({message:error.message});
            }
            return res.status(200).json({message:'Email sent successfully'});
        });
        return res.status(200).json({message:'Verification OTP sent on your Email successfully'});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}

//we will get userId from token & token is stored in cookies
//So we req middleware to get userId from token
export const verifyEmail=async(req,res)=>{
    const {userId,otp}=req.body;
    if(!userId || !otp)
    {
        return res.status(400).json({message:'Missing details...'});
    }
   
    try{
        //check if user exists
        const user=await userModel.findById(userId);
        if(!user){
            return res.status(400).json({message:'User not found'});
        }
        //check if otp is correct
        if(user.verifyOtp!==otp || user.verifyOtp===''){
            return res.status(400).json({message:'Invalid OTP'});
        }
        //check if otp is expired
        if(user.verifyOtpExpireAt<Date.now()){
            return res.status(400).json({message:'OTP expired'});
        }
        //If otp is not expired then verify user
        user.isVerified=true;
        user.verifyOtp='';
        user.verifyOtpExpireAt=0;
        await user.save();
        return res.status(200).json({message:'Email verified successfully...'});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}

//before this controller function we will execute the middleware and if the middleware will be executed after that this is authentication controller function will be executed and it will return this response success true whenever the user is already authenticated right
export const isAuthenticated=async(req,res)=>{
  try{
    res.status(200);
  }catch(error)
  {
    res.status(400).json({message:error.message});
  }
}

//Send password reset otp
export const sendResetOtp=async(req,res)=>{
  const {email}=req.body;
  if(!email){
    res.status(400).json({message:"Email is required"});
  } 
  try{
    //check if user exists
    const user=await userModel.findOne({email});
    if(!user){
      return res.status(400).json({message:'User not found'});
    }
    //generate otp
    const otp=String(Math.floor(100000+Math.random()*900000));
    //set otp and expire time
    user.resetOtp=otp;
    user.resetOtpExpireAt=Date.now()+900000; //15 minutes in ms
    await user.save();
    //send otp email to user
    const mailOptions={
      from:process.env.SENDER_EMAIL,
      to:user.email,   
      subject:'Password Reset OTP',
      html:`<p>Hello ${user.name},Welcome to GreatStack !!!</p>
      <p>Your password reset OTP is: ${otp}.Reset your password using this OTP</p>
      <p>OTP is valid for 15 minutes only</p>`
    };
        await transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                return res.status(400).json({message:error.message});
            }
            return res.status(200).json({message:'Email sent successfully'});
        });
        return res.status(200).json({message:'Password reset OTP sent on your Email successfully'});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}

//Reset User Password
export const resetPassword=async(req,res)=>{
    const {email,otp,newPassword}=req.body;
    if(!email || !otp || !newPassword){
        return res.status(400).json({message:'Missing details...'});
    }
    try{
        //check if user exists
        const user=await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:'User not found'});
        }
        //check if otp is correct
        if(user.resetOtp!==otp || user.resetOtp===''){
            return res.status(400).json({message:'Invalid OTP'});
        }
        //check if otp is expired
        if(user.resetOtpExpireAt<Date.now()){
            return res.status(400).json({message:'OTP expired'});
        }
        //If otp is not expired then reset password
        const hashPassword=await bcrypt.hash(newPassword,10);
        user.password=hashPassword;
        user.resetOtp='';
        user.resetOtpExpireAt=0;
        await user.save();
        return res.status(200).json({message:'Password reset successfully...'});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}