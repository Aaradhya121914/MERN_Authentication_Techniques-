import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import router from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';


const app=express();    
const port=process.env.PORT || 4000;
connectDB();

app.use(express.json());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));//we can send cookies and credentials to the client
app.use(cookieParser());



app.get('/',(req,res)=>{
    res.send('Hello World!');
});

//auth routes
app.use('/api/auth',router);
//user routes
app.use('/api/user',userRouter);



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
