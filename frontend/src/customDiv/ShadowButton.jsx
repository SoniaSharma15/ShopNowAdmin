import React from 'react'

function ShadowButton({children}) {
  return (
    <div className='shadow-md shadow-gray-500 rounded w-50 p-5 text-center font-semibold flex gap-5 m-4 hover:cursor-pointer'>
        {children}
    </div>
  )
}

export default ShadowButton