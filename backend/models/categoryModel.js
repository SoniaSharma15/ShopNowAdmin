import mongoose from "mongoose"
// const catmodel=mongoose.model("category",mongoose.Schema({
//   ca  catname:{type:String ,required:true},
//     catpic:{type:String ,required:true},
//     status:{type:String, required :true }
// }))
// module.export=catmodel;

const categorySchema=new mongoose.Schema({
    catname:{type:String ,required:true},
    catpic:{type:String ,required:true},
    status:{type:String, required :true }
},{timestamps:true})

export const catmodel=mongoose.model("category",categorySchema)
