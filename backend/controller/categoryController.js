import mongoose from "mongoose";
import { catmodel } from "../models/categoryModel.js";
import { subcatmodel } from "../models/subcategoryModel.js";
import { productmodel } from "../models/productModel.js";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const category = async (req, res) => {
  try {
    const { status, catname } = req.body;
    if (!status || !catname) {
      return res.status(400).json({
        message: "Some fields are missing",
        success: false,
      });
    }
    const categ = await catmodel.findOne({ catname });
    if (categ) {
      return res.status(400).json({
        message: "Already existing",
        success: false,
      });
    }
    // multer adds the file info to req.file
    if (!req.file)
      return res.status(400).send("No image uploaded or invalid file type.");

    // Save file name and other details to MongoDB

    await catmodel.create({
      status,
      catpic: req.file.filename, // store file name for reference
      catname,
    });

    return res.status(201).json({
      message: "Category Created Successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const editcategory = async (req, res) => {
  try {
    const { status, catname } = req.body;
    const { catId } = req.params;

    if (!status || !catname) {
      return res.status(400).json({
        message: "Some fields are missing",
        success: false,
      });
    }

    // Fetch existing category to get current image
    const existingCategory = await catmodel.findById(catId);
    if (!existingCategory) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }

    // Prepare update data
    const updateData = {
      catname,
      status,
    };
    // If new image is uploaded
    if (req.file) {
      // Unlink old image if it exists
      if (existingCategory.catpic) {
        const oldImagePath = path.join(__dirname, '../assets/storage/catpics/', existingCategory.catpic);
        fs.unlink(oldImagePath, (err) => {
          if (err) {
            console.error("Error deleting old image:", err);
          } else {
            console.log("Old image deleted:", existingCategory.catpic);
          }
        });
      }

      // Set new image
      updateData.catpic = req.file.filename;
    }

    // Update category
    await catmodel.findByIdAndUpdate(catId, updateData);

    return res.status(200).json({
      message: "Category Updated Successfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categ = await catmodel.find().sort({ createdAt: -1 });

    if (categ) {
      return res.status(200).json({
        message: "Successfully retrieved",
        success: true,
        categ,
      });
    } else {
      return res.status(200).json({
        message: "No Category Exist",
        success: false,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ", success: false });
  }
};
export const DeleteCategory = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID", success: false });
    }
    const categ = await catmodel.findOneAndDelete({ _id: req.params.id });
    // Delete the subcategory
    const deletedSubcat = await subcatmodel.deleteMany({
      catId: req.params.id,
    });

    // Delete all products with that subcategory ID
    if (deletedSubcat) {
      await productmodel.deleteMany({ subcatId: deletedSubcat._id });
    }

    if (categ)
      return res
        .status(200)
        .json({ message: "Deleted Successfully", success: true });
    else
      return res
        .status(400)
        .json({ message: "Write Correct Name ", success: false });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error ", success: false });
  }
};
