import mongoose from "mongoose";
const orderdetailsSchema=new mongoose.Schema({
    orderno:{type:String ,required:true},

    productId:{type:mongoose.Schema.Types.ObjectId,
        ref:'product'},
        
    price:{type:String ,required:true},
})

export const orderdetailsmodel=mongoose.model("orderdetails",orderdetailsSchema)