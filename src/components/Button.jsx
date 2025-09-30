import React from 'react'
import { IoMdReturnRight } from "react-icons/io";
function Button({title="Get Started"}) {
  return (
    <div className='w-fit px-3 py-2 bg-zinc-100 text-black rounded-full flex items-center gap-6 justify-between'>
      <span className='text-sm font-regular'>{title}</span>
      <IoMdReturnRight />
    </div>
  )
}

export default Button
