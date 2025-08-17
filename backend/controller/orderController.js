import {productordermodel} from "../models/productorderModel.js"

//POST controller to book any order
export const postOrder=async(req,res)=>{
  try {
    const{orderno,orderdate,address,status,mobileno}=req.body;
    const{productId}=req.params;
    if(!orderno,!orderdate,!address,!status,!mobileno) res.status(404).json({message:"All fields are required",success:false}
    )
    await productordermodel.create({
      orderno,orderdate,address,status,mobileno,productId
    })
    res.status(201).json({message:"Order Booked Successfully",success:true})
  } catch (error) {
    res.status(500).json({message:"Internal Server Error",success:false})
  }
}



// GET controller to retrieve all order details 
export const getAllOrderDetails=async(req,res)=>{
          try {
            const orderDetails=await productordermodel.find().populate("productId","product")
            if(orderDetails.length==0) return res.status(404).json({message:"No order Available",success:false})
            res.status(200).json({message:"Order retrieved successfully",success:true,orderDetails})
            
          } catch (error) {
          res.status(500).json({ message: "Failed to fetch order details", error ,success:false});
          }
}


// GET controller to retrieve order details by orderno
export const getOrderdetailsByOrderNo = async (req, res) => {
  try {
    const {orderno} = req.params;

    const orderDetails = await productordermodel
      .find({orderno:orderno})
      .populate("productId");
    //- When you use .populate("productId") in your getOrderdetails controller, Mongoose will automatically replace productId with the full product document, including product, status, price, and the other fields you defined.
    //💡 Quick tip:
    //If your product data is large or you want to limit what gets populated (say, exclude pic or timestamps), you can pass a second argument to populate() like:
    //.populate("productId", "product price offerprice")
    if (orderDetails.length === 0) {
      return res
        .status(404)
        .json({ message: "No order found for this order number." ,success:false});
    }

    res.status(200).json({message:"Order Details retrieved Successfully",success:true,orderDetails});
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch order details", error ,success:false});
  }
};
