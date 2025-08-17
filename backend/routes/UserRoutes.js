import express from "express"
import { login, signup } from "../controller/signupController.js"
import { category, DeleteCategory, editcategory, getAllCategories } from "../controller/categoryController.js"
import {uploadcat} from  "../utils/multer.js"
import {DeleteSubCategory, editsubcategory, getAllSubCategory, subcat} from "../controller/subcatController.js"
import { addToCart } from "../controller/cartController.js"
import { getAllOrderDetails, getOrderdetailsByOrderNo, postOrder } from "../controller/orderController.js"
import { createProduct, DeleteProduct, editproduct, getProduct, getProductById } from "../controller/productController.js"
const router=express.Router()


router.route("/category/post").post(uploadcat.single("catpic"),category)
router.route("/category/:catId").put(uploadcat.single("catpic"),editcategory)
router.route("/category/allget").get(getAllCategories)
router.route("/category/delete/:id").delete(DeleteCategory)

router.route("/subcategory/post").post(uploadcat.single("pic"),subcat)
router.route("/subcategory/:subcatId").put(uploadcat.single("catpic"),editsubcategory)
router.route("/subcategory/allget").get(getAllSubCategory)
router.route("/subcategory/delete/:id").delete(DeleteSubCategory)



router.route("/products/post").post(uploadcat.single("pic"),createProduct)
router.route("/products/:prodId").put(uploadcat.single("catpic"),editproduct)
router.route("/products/allget").get(getProduct)
router.route("/products/:prodId").get(getProductById)
router.route("/products/delete/:id").delete(DeleteProduct)


router.route("/cart/:productId").post(addToCart)
router.route("/productorder/:productId").post(postOrder)
router.route("/orderdetails/:orderno").get(getOrderdetailsByOrderNo)
router.route("/orderdetails").get(getAllOrderDetails)
router.route("/signup").post(signup)
router.route("/login").post(login)
export default router;