import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <nav className='flex flex-col sm:flex-row bg-white justify-between items-start sm:items-center p-5 fixed top-0 left-0 right-0 shadow-md gap-1 sm:gap-0 z-30'>
      <div className='flex justify-between items-center'>
        <Link to="/" className='w-[10rem]'><img src="/logo.png" alt="" /></Link>
      </div>
      <ul className='flex gap-5 text-lg font-semibold text-gray-400'>
        <Link to="/" className='hover:text-black cursor-pointer sm:p-2'>About</Link>
        <Link to="/" className='hover:text-black cursor-pointer sm:p-2'>Contact</Link>
        <Link to="/login" className='hover:text-black cursor-pointer sm:p-2'>Log In</Link>
        <Link to="/signup" className='hover:text-black cursor-pointer sm:p-2'>Sign In</Link>
      </ul>
    </nav>
  )
}

export default Navbar