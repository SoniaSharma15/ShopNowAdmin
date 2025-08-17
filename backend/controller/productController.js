import mongoose from "mongoose";
import { productmodel } from "../models/productModel.js";
import { subcatmodel } from "../models/subcategoryModel.js";
import path from "path";
import fs from "fs"
import { fileURLToPath } from "url";

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)


export const createProduct = async (req, res) => {
  try {
    const { prodname, status, price, offerprice, stock, subcatname } = req.body;
    if ((!prodname, !status, !price, !offerprice, !stock, !subcatname))
      res
        .status(400)
        .json({ message: "All fields are required.", success: false });

    // multer adds the file info to req.file
    if (!req.file)
      return res.status(400).json({
        message: "No image uploaded or invalid file type.",
        success: false,
      });
    // Save file name and other details to MongoDB
    const subcategories = await subcatmodel.findOne({ subcatname });
    if (subcategories == null) {
      return res.status(400).json({
        message: "No such  sub category exist",
        success: false,
      });
    }
    const productexist = await productmodel.findOne({ prodname });
    if (productexist) {
      return res.status(400).json({
        message: "Product Already existing",
        success: false,
      });
    }

    const product = await productmodel.create({
      prodname,
      status,
      price,
      offerprice,
      stock,
      pic: req.file.filename,
      subcatId: subcategories._id,
    });
    res.status(201).json({
      message: "Product created successfully",
      success: true,
      product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error." + error, success: false });
  }
};
export const editproduct = async (req, res) => {
  try {
    const { status, prodname, price, offerprice, stock, subcatname } = req.body;
    const { prodId } = req.params;
    if (
      !status ||
      !prodname ||
      !price ||
      !offerprice ||
      !stock ||
      !subcatname
    ) {
      return res.status(400).json({
        message: "Some fields are missing",
        success: false,
      });
    }
    
    const existingProduct=await productmodel.findById(prodId)
     if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }
    // Build update object conditionally
    const updateData = {
      status: status,
      subcatname: subcatname,
      prodname: prodname,
      price: price,
      offerprice: offerprice,
      stock: stock,
    };
    // If a file is uploaded, add it to the update object
    if (req.file) {
     // Unlink old image if it exists
 if (existingProduct.pic) {
  const oldImagePath = path.join(__dirname, '../assets/storage/catpics/', existingProduct.pic);
          fs.unlink(oldImagePath, (err) => {
            if (err) {
              console.error("Error deleting old image:", err);
            } else {
              console.log("Old image deleted:", existingProduct.pic);
            }
          });
    }
        // Set new image
      updateData.pic = req.file.filename;
    }
    await productmodel.findByIdAndUpdate(prodId,updateData)
    await subcatmodel.findByIdAndUpdate({ _id: existingProduct.subcatId }, updateData);

    return res.status(200).json({
      message: "Product Updated Successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error"+error,
      success: false,
    });
  }
};

export const getProduct = async (req, res) => {
  try {
    const products = await productmodel.find().populate({
      path: "subcatId",
      select: "subcatname catId", // select fields from subcatmodel
      populate: {
        path: "catId", // this is the field in subcatmodel that references catmodel
        select: "catname", // select the field from catmodel
      },
    });

    if (products.length != 0) {
      return res.status(200).json({
        message: "Products retrieved successfully",
        success: true,
        products,
      });
    } else {
      return res
        .status(200)
        .json({ message: "No products available", success: false });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error.", success: false });
  }
};

export const getProductById = async (req, res) => {
  const { prodId } = req.params;

  try {
    const product = await productmodel.findById(prodId).populate({
      path: "subcatId",
      select: "subcatname catId", // select fields from subcatmodel
      populate: {
        path: "catId", // this is the field in subcatmodel that references catmodel
        select: "catname", // select the field from catmodel
      },
    });
    return res.status(200).json({
      message: "Product retrieved Successfully !",
      product,
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error.", success: false });
  }
};

export const DeleteProduct = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID", success: false });
    }
    const product = await productmodel.findOneAndDelete({ _id: req.params.id });
    if (product)
      return res
        .status(200)
        .json({ message: "Deleted Successfully", success: true });
    else
      return res.status(400).json({ message: "Not Deleted ", success: false });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ", success: false });
  }
};
