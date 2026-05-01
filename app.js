import express from 'express';
import userRouter from './router/user.router.js';
import appointmentRouter from "./router/appointment.router.js"
import connectDB from './config/db.js';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();

const Port = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use('/user', userRouter);
app.use('/appointment', appointmentRouter);

connectDB().then(() => {
    console.log("Database connected successfully");
    app.listen(Port, () => {
        console.log(`Server is running on port ${Port}`);
    }); 
}).catch((err) => {
    console.log("Database connection failed", err);
});
