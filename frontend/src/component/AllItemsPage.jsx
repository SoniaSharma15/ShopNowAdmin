import React, { useEffect, useState } from 'react';
import AllSubCategory from './subcategory/AllSubCategory';
import { useSelector } from 'react-redux';
import { CheckCircle, XCircle } from 'lucide-react'
import { useResolvedPath } from 'react-router-dom';
import AllCategory from './category/AllCategory';
import AllProducts from './products/AllProducts';

function AllItemsPage() {
  const path=useResolvedPath();
  const [page,setPage]=useState("")
useEffect(() => {
  const routeMap = {
    "/allcategory": "allCategory",
    "/allsubcategory": "allSubCategory",
    "/allproducts": "allProducts",
  };

  if (routeMap[path.pathname]) {
    setPage(routeMap[path.pathname]);
  }
}, [path.pathname]);

  
 // Dynamic store access based on `page`
  const storeData = useSelector((store) => {
    if (page === 'allCategory') return store.category?.allCategory || [];
    if (page === 'allSubCategory') return store.subcategory?.allSubCategory || [];
    if (page === 'allProducts') return store.products?.allProducts || [];
    return [];
  });

  // Filter logic 
  const available = storeData.filter((item) => item.status === 'Available');
  const unavailable = storeData.filter((item) => item.status !== 'Available');
  
  return (
  <div className='flex flex-col sm:flex-row'>
        <div className=' sm:w-1/6 flex flex-col px-5 sm:pl-5 my-5'>
       {available.length!=0 &&  <h1 className='font-medium my-2 flex gap-2 bg-warning/35 rounded p-1 justify-center'><CheckCircle/> Available</h1>}
        <ul className='self-center'>
          {available.map((item,index) => (
            <li key={index}>{item.subcatname || item.catname || item.prodname}</li>
          ))}
        </ul>

        {unavailable.length > 0 && <h1 className='font-medium mt-5 my-2 flex gap-2 bg-warning/35 rounded p-1 justify-center'><XCircle/>Unavailable</h1>}
        <ul className='self-center'>
          {unavailable.map((item) => (
            <li key={item.id}>{item.subcatname || item.catname || item.prodname}</li>
          ))}
        </ul>
      </div>

      <div className='w-full sm:w-5/6'>
            {page === 'allSubCategory' && <AllSubCategory />}
            {page === 'allCategory' && <AllCategory />}
            {page === 'allProducts' && <AllProducts />}
      </div>
    </div>
  );
}

export default AllItemsPage;