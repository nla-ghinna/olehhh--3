import Image from 'next/image'
import React from 'react'

function heather() {
  return (
    <div>
      <div className='bg-white h-20 w-screen border-2 border-gray-300 flex text-center items-center'>
        <h1 className='font-bold text-2xl ml-10'>Dashboard</h1>
        <div className='ml-75 flex gap-10'>
        <h1 className='text-xl gap-5 '>Home</h1>
        <h1 className='text-xl gap-5 '>Analytics</h1>
        <h1 className='text-xl gap-5 '>Projects</h1>
        <h1 className='text-xl gap-5'>Reports</h1>
        </div>
        <div className='flex gap-5 ml-auto mr-10'>
            <h1 className='text-xl'>🔔</h1>
            <h1 className='text-xl'>🔍</h1>
            <img src='/assets/pptugas3.jpeg' alt='pp' width={40} height={40} className='rounded-full'/>
        </div>
      </div>
    </div>
  )
}

export default heather
