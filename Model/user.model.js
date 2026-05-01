import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from 'bcrypt'

dotenv.config();

const saltRound = Number(process.env.BCRYPT_SALTROUND);

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: [ 'doctor', 'patient'],
        required: true
    }
});

userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, saltRound);
    }
});




const userScemamodel = mongoose.model('User', userSchema);
export default userScemamodel;