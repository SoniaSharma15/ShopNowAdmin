import mongoose from "mongoose";
const productSchema = new mongoose.Schema(
  {
    prodname: { type: String, required: true },

    status: { type: String, required: true },

    price: { type: String, required: true },

    offerprice: { type: String, required: true },

    stock: { type: String, required: true },

    pic: { type: String, required: true },
    
    subcatId: { type: mongoose.Schema.Types.ObjectId, ref: "subcat" },
  },
  { timestamps: true }
);
export const productmodel = mongoose.model("product", productSchema);
