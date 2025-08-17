import mongoose from "mongoose";

const subcatSchema=new mongoose.Schema({
     subcatname:{type:String , required:true},
    status:{type:String ,required :true},
    pic:{type:String ,required:true},
    catId:{type:mongoose.Schema.Types.ObjectId,ref:'category'}
},{timestamps:true});

export const subcatmodel=mongoose.model("subcat",subcatSchema);