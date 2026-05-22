import jwt from 'jsonwebtoken';

export const userAuth=async(req,res,next)=>{
    const {token}=req.cookies;
    if(!token){
        return res.status(404).json({message:'Not Authorized,Please login first'});
    }
    try{
        //verify jwt token
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(!decoded){
            return res.status(400).json({message:'Invalid token'});
        }
        // //initialize req.body if it doesn't exist
        // if(!req.body) {
        //     req.body = {};
        // }
        if(decoded.id) {
            req.body.userId=decoded.id;
        }
        else{
            return res.status(400).json({message:'Not Authorized,Login Again'});
        }
        //set userId in req object
        // req.body.userId=decoded.id;
        next();
    }catch(error){
        return res.status(400).json({message:error.message});
    }
}