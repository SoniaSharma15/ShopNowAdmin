import { Button } from '@/components/ui/button'
import React from 'react'
import { NavLink } from 'react-router-dom';
import DarkMode from '../customDiv/DarkMode';
function Header() {
  return (
    <div className='flex shadow-md shadow-gray-500   p-5 items-center justify-around bg-primary/35'>
  <h2 className='font-bold text-2xl'>ShopNow.Admin</h2>
    <div className='hidden sm:flex    sm:items-center sm:w-[80%] sm:justify-center mx-2'>
  <ul className='flex gap-5 md:gap-15'>
<NavLink to="/category">Category</NavLink>
<NavLink to="/subcategory">Subcategory</NavLink>
<NavLink to="/products">Products</NavLink>
   </ul>
    </div>

    <div className='flex gap-4 justify-center items-center h-min'>
      {/* <NavLink to="/login"><Button variant="outline">Login</Button></NavLink>  
    <NavLink to="/signup"><Button variant="outline">Signup</Button></NavLink>  */}
    <DarkMode/>
    </div>
    </div>
  )
}

export default Header