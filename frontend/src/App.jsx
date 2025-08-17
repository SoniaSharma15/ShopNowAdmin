import React from "react";
import Header from "./common/Header.jsx";
import { Routes, Route } from "react-router-dom";
import Category from "./component/Category.jsx";
import SubCategory from "./component/SubCategory.jsx";
import Login from "./auth/Login.jsx";
import Signup from "./auth/Signup.jsx";
import Products from "./component/Products.jsx";
import { Toaster } from "sonner";
import SingleProduct from "./component/products/SingleProduct.jsx";
import AllItemsPage from "./component/AllItemsPage.jsx";
function App() {
  return (
    <>
      <Toaster />
      <Header />
      <Routes>
        <Route path="/" element={<Category />} />
        <Route path="/category" element={<Category />} />
        <Route path="/allcategory" element={<AllItemsPage />} />
        <Route path="/allsubcategory" element={<AllItemsPage />} />
        <Route path="/allproducts" element={<AllItemsPage />} />
        <Route path="/subcategory" element={<SubCategory />} />
        <Route path="/products" element={<Products />} />
        <Route path="/allproducts/:prodId" element={<SingleProduct />} />
        <Route path="/products/:prodId" element={<SingleProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
