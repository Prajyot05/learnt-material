import React from 'react'
import { IoIosSearch } from "react-icons/io";

function HeroSection() {
  return (
    <div className='sm:w-[60vw] h-[20vh] overflow-clip sm:rounded-3xl mx-auto flex justify-center items-center'>
        <form className='absolute flex justify-center items-center'>
            <input type="search" id='search' name='search' className='py-5 px-3 w-[80vw] sm:w-[40vw] text-lg sm:text-3xl mx-auto outline-none border-b-2 rounded-[50px] bg-bgColor' placeholder='Search here' />
            <IoIosSearch className='text-3xl sm:text-5xl text-gray-400 -ml-20' />
        </form>
    </div>
  )
}

export default HeroSection