import React from 'react'

function ImageCard({id, image, title, price, author, icon1, icon2}) {
  return (
    <div className='image-card rounded-2xl shadow-2xl p-2 flex flex-col items-center'>
        <div className='w-full h-[200px] overflow-hidden rounded-2xl'>
            <img src={image} alt="" className='w-full h-full hover:scale-105 transition-all ease-linear duration-300 transform cursor-pointer' />
        </div>
        <p className='font-semibold mt-2 text-white bg-black px-5 py-1 rounded-full text-sm w-fit'>@{author.charAt(0).toUpperCase() + author.slice(1)}</p>
        <div className='flex items-center w-full p-5 justify-between'>
            <div>
                <h3 className='text-lg font-semibold'>{title}</h3>
                <p className='text-gray-500'>Price: ${price}</p>
            </div>
            <div className='flex gap-5'>
                {icon1}
                {icon2}
            </div>
        </div>
    </div>
  )
}

export default ImageCard