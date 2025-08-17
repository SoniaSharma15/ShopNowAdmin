import mongoose from "mongoose";
const cartSchema=new mongoose.Schema({
    mobile:{type:String ,required:true},
   
    productId:{type:mongoose.Schema.Types.ObjectId,ref:'product'},
   
    quantity:{type:String ,required:true},
      
})

export const cartmodel=mongoose.model("cart",cartSchema)