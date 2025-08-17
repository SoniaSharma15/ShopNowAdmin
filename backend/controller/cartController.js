import { cartmodel } from "../models/cartModel.js";

export const addToCart=async(req,res)=>{
try {
    const {mobile,quantity}=req.body;
    const {productId}=req.params;
     if(!mobile || !quantity || !productId){
          return  res.status(400).json({
                message:"All fields are required.",
                success:false
            })
        }
        const cart=await cartmodel.findOne({productId}).populate("productId")
        if(cart){
            return res.status(400).json({
                message:"Already existing",
                success:false
            })
        }
        await cartmodel.create({
            mobile,
            quantity,
            productId
        })
    
        return res.status(201).json({
            message:"Cart Created Successfully"
        })

} catch (error) {
    console.log(error)
}
}