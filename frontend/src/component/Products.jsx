import React from 'react'
import AddProducts from './products/AddProducts'
import AllProducts from './products/AllProducts'
import useGetAllProducts from '@/hooks/getAllProducts'
import ShadowButton from '@/customDiv/ShadowButton'
import { LucideFolderRoot } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Products() {
  const navigate=useNavigate()
  useGetAllProducts()
  return (
    <>
    <div className='flex'>
    <AddProducts/>
    <ShadowButton >
      <div className='w-full h-full flex items-center gap-2' onClick={() => navigate("/allproducts")}>
          <span>Show All Products</span>
          <span><LucideFolderRoot /></span>
      </div>
    </ShadowButton>
    </div>
   <AllProducts/>
    </>
  )
}

export default Products