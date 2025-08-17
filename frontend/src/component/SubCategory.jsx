import React from 'react'
import AddSubCategory from './subcategory/AddSubCategory'
import AllSubCategory from './subcategory/AllSubCategory'
import useGetAllSubCategory from '@/hooks/getAllSubCategory'
import ShadowButton from '@/customDiv/ShadowButton'
import {  LucideFolderRoot } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
function SubCategory() {
  useGetAllSubCategory()
  const navigate=useNavigate()
  return (
    <>
     <div className='flex'>
    <AddSubCategory/>
    <ShadowButton >
      <div className='w-full h-full flex items-center' onClick={() => navigate("/allsubcategory")}>
          <span>Show All Sub Categories</span>
          <span><LucideFolderRoot /></span>
      </div>
    </ShadowButton>
    </div>
    <AllSubCategory/>
    </>
  )
}

export default SubCategory