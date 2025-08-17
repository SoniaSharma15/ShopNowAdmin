import mongoose from "mongoose";
const productorderSchema = new mongoose.Schema({
  orderno: { type: String, required: true },

  productId: { type: mongoose.Schema.Types.ObjectId, ref: "product" },

  orderdate: { type: String, required: true },

  address: { type: String, required: true },

  status: { type: String, required: true },
  
  mobileno: { type: String, required: true },
});

export const productordermodel = mongoose.model(
  "productorder",
  productorderSchema
);
