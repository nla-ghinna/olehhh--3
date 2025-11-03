import React from 'react'

function left() {
  return (
    <div>
      <div className='bg-white h-185 w-50 border-2 border-gray-300'>
        <h1 className='text-gray-700 font-bold mt-5 ml-5 font-sans'>Navigation</h1>
        <div>
          <h1 className='ml-5 mt-3 text-gray-500 font-sans'>🏠 Dashboard</h1>
          <h1 className='ml-5 mt-3 text-gray-500 font-sans'>📈 Analytics</h1>
          <h1 className='ml-5 mt-3 text-gray-500 font-sans'>🗂️ Projects</h1>
          <h1 className='ml-5 mt-3 text-gray-500'>👥 Team</h1>
          <h1 className='ml-5 mt-3 text-gray-500'>⚙️ Settings</h1>
        </div>

      <h1 className='text-gray-700 font-bold mt-5 ml-5'>Recent</h1>
      <div>
        <div className='flex'>
          <div className='bg-green-600 h-[10px] w-[10px] rounded-full ml-5 mt-5'></div>
          <h1 className='ml-3 mt-3 font-sans'>Project</h1>
        </div>
        <div className='flex'>
          <div className='bg-yellow-400 h-[10px] w-[10px] rounded-full ml-5 mt-5'></div>
          <h1 className='ml-3 mt-3 font-sans'>Beta relase</h1>
        </div>
        <div className='flex'>
          <div className='bg-red-600 h-[10px] w-[10px] rounded-full ml-5 mt-5'></div>
          <h1 className='ml-3 mt-3 font-sans'>Bug </h1>
        </div>
        </div>
      </div>
    </div>
  )
}

export default left
