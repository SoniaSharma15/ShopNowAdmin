import React, { useEffect } from 'react'
import AddCategory from './category/AddCategory'
import AllCategory from './category/AllCategory'
import useGetAllCategory  from '@/hooks/getAllCategory'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { LucideFolderRoot } from 'lucide-react'
import ShadowButton from '@/customDiv/shadowButton'
function Category() {
   useGetAllCategory ()
   const navigate=useNavigate()
  
  return (
    <>
    <div className='flex'>
    <AddCategory/>
    <ShadowButton >
      <div className='w-full h-full flex items-center' onClick={() => navigate("/allcategory")}>
          <span>Show All Categories</span>
          <span><LucideFolderRoot /></span>
      </div>
    </ShadowButton>
    </div>
     <AllCategory/>
    </>
  )
}

export default Category