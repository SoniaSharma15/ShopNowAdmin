import mongoose from "mongoose";
const signupSchema=new mongoose.Schema({
    mobile:{type:String ,required:true},
    name:{type:String ,required:true},
    address:{type:String ,required:true},
    latitude:{type:String },
    longitude:{type:String },
    otp:{type:String ,required:true},
    status:{type:String ,required:true},
})

export const signupmodel=mongoose.model("signup",signupSchema)