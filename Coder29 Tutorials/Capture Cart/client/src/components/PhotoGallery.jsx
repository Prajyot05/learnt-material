import React from 'react'
import ImageCard from './ImageCard';
import { CiShoppingCart } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoIosHeart } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";

function PhotoGallery() {
  return (
    <div className="mt-10 bg-white flex flex-col justify-center items-center">
        <h3 className='text-3xl font-semibold my-14'>Photos</h3>
        <div className='cards-container pb-16 grid grid-cols-1 sm:grid-cols-3 gap-5'>
            <ImageCard 
                title="The Mountains" 
                author="author" 
                price={10} 
                image="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2774&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                icon1={
                    <CiShoppingCart fontSize='2rem' className='text-black cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
                icon2={
                    <CiHeart fontSize='2rem' className='text-red-500 cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
            />
            <ImageCard 
                title="The Mountains 2" 
                author="author" 
                price={15} 
                image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2948&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                icon1={
                    <CiShoppingCart fontSize='2rem' className='text-black cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
                icon2={
                    <CiHeart fontSize='2rem' className='text-red-500 cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
            />
            <ImageCard 
                title="The Mountains 3" 
                author="author" 
                price={20} 
                image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                icon1={
                    <CiShoppingCart fontSize='2rem' className='text-black cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
                icon2={
                    <CiHeart fontSize='2rem' className='text-red-500 cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
            />
            <ImageCard 
                title="The Mountains 4" 
                author="author" 
                price={25} 
                image="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                icon1={
                    <CiShoppingCart fontSize='2rem' className='text-black cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
                icon2={
                    <CiHeart fontSize='2rem' className='text-red-500 cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
            />
            <ImageCard 
                title="The Forest" 
                author="author" 
                price={15} 
                image="https://images.unsplash.com/photo-1445964047600-cdbdb873673d?q=80&w=2792&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                icon1={
                    <CiShoppingCart fontSize='2rem' className='text-black cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
                icon2={
                    <CiHeart fontSize='2rem' className='text-red-500 cursor-pointer hover:scale-110 transition-all ease-linear duration-300' />
                }
            />
        </div>
    </div>
  )
}

export default PhotoGallery