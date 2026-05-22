import userModel from '../models/userModel.js';

export const getUserData=async(req,res)=>{
    
    try{
        const {userId}=req.body;
        const user=await userModel.findById(userId);
        if(!user){
            return res.status(400).json({message:'User not found'});
        }
        return res.status(200).json({userData:{
            name:user.name,
            email:user.email,
            role:user.role,
            isAccountVerified:user.isVerified,
        }});
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}