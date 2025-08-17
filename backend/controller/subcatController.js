import { subcatmodel } from "../models/subcategoryModel.js";
import { catmodel } from "../models/categoryModel.js";
import mongoose from "mongoose";
import { productmodel } from "../models/productModel.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const subcat = async (req, res) => {
  try {
    const { subcatname, status, catname } = req.body;
    if (!status || !subcatname || !catname) {
      return res.status(400).json({
        message: "Some fields are missing",
        success: false,
      });
    }
    const subcategories = await subcatmodel.find({ subcatname });
    if (subcategories.length != 0) {
      return res.status(400).json({
        message: "Already existing",
        success: false,
      });
    }
    const categories = await catmodel.findOne({ catname });
    if (categories.length == 0) {
      return res.status(404).json({
        message: "No such category exist",
        success: false,
      });
    }
    // multer adds the file info to req.file
    if (!req.file)
      return res.status(400).send("No image uploaded or invalid file type.");

    // Save file name and other details to MongoDB

    const subcategory = await subcatmodel.create({
      status,
      pic: req.file.filename, // store file name for reference
      subcatname,
      catId: categories._id,
    });

    return res.status(201).json({
      message: "SubCategory Created Successfully",
      success: true,
      subcategory,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const editsubcategory = async (req, res) => {
  try {
    const { status, catname, subcatname } = req.body;
    const { subcatId } = req.params;
    if (!status || !catname || !subcatname) {
      return res.status(400).json({
        message: "Some fields are missing",
        success: false,
      });
    }

    const existingSubCat = await subcatmodel.findById(subcatId);
    if (!existingSubCat) {
      return res.status(404).json({
        message: "Sub Category not found",
        success: false,
      });
    }

    // Build update object conditionally
    const updateData = {
      catname: catname,
      status: status,
      subcatname: subcatname,
    };
   // If new image is uploaded
       if (req.file) {
         // Unlink old image if it exists
         if (existingSubCat.pic) {
           const oldImagePath = path.join(__dirname, '../assets/storage/catpics/', existingSubCat.pic);
           fs.unlink(oldImagePath, (err) => {
             if (err) {
               console.error("Error deleting old image:", err);
             } else {
               console.log("Old image deleted:", existingSubCat.pic);
             }
           });
         }
   
         // Set new image
         updateData.pic = req.file.filename;
       }
    const subcat = await subcatmodel.findOneAndUpdate(
      { _id: subcatId },
      updateData
    );

    await catmodel.findByIdAndUpdate({ _id: subcat.catId }, updateData);

    return res.status(200).json({
      message: "Sub Category Updated Successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error"+error,
      success: false,
    });
  }
};

export const getAllSubCategory = async (req, res) => {
  try {
    const subcateg = await subcatmodel.find().populate("catId", "catname");
    if (subcateg) {
      return res.status(200).json({
        message: "Successfully retrieved",
        success: true,
        subcateg,
      });
    } else {
      return res.status(200).json({
        message: "No subCategory Available",
        success: false,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ", success: false });
  }
};
export const DeleteSubCategory = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID", success: false });
    }
    const subcateg = await subcatmodel.findOneAndDelete({ _id: req.params.id });

    // Delete all products with that subcategory ID
    if (subcateg) {
      await productmodel.deleteMany({ subcatId: req.params.id });
      return res
        .status(200)
        .json({ message: "Deleted Successfully", success: true });
    } else
      return res
        .status(400)
        .json({ message: "Already Deleted ! ", success: false });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error " + error, success: false });
  }
};
