import React from 'react'

function right() {
  return (
    <div>
      <div className='bg-white h-185 w-50 border-2 border-gray-300'>
        <h1 className='text-gray-700 font-bold mt-5 ml-5 font-sans'>Notification</h1>

        <div className="bg-blue-200 h-15 w-40 ml-5 rounded-md mt-5 flex items-center">
          <h1 className="text-blue-600 text-2xl font-bold ml-3">ⓘ</h1>
          <div>
            <h1 className='font-sans ml-2'>System update</h1>
            <h1 className='font-sans ml-2 text-gray-500 text-[10px]'>New features avaiblable</h1>
          </div>
        </div>

        <div className="bg-green-200 h-15 w-40 ml-5 rounded-md mt-5 flex items-center">
          <h1 className="text-blue-600 font-bold ml-3">✅</h1>
          <div>
            <h1 className='font-sans ml-2'>Backup</h1>
            <h1 className='font-sans ml-2 text-gray-500 text-[10px]'>All data secured</h1>
          </div>
        </div>

        <h1 className='text-gray-700 font-bold mt-5 ml-5 font-sans'>Team members</h1>
        {/* 1 */}
        <div className='flex'>
          <img src='/assets/nailoong.jpg' alt='pp' width={35} height={35} className='rounded-full ml-5 mt-3' />
          <div>
            <h1 className='font-bold font-sans mt-2 ml-3'>Nailongg</h1>
            <h1 className='font-sans ml-3 text-xs'>frontend developer</h1>
          </div>
        </div>
        {/* 2 */}
        <div className='flex'>
          <img src='/assets/loopypp.jpeg' alt='pp' width={35} height={35} className='rounded-full ml-5 mt-3' />
          <div>
            <h1 className='font-bold font-sans mt-2 ml-3'>Loopy</h1>
            <h1 className='font-sans ml-3 text-xs'>UI designer</h1>
          </div>
        </div>
        {/* 3 */}
        <div className='flex'>
          <img src='/assets/snoopypp.jpeg' alt='pp' width={35} height={35} className='rounded-full ml-5 mt-3' />
          <div>
            <h1 className='font-bold font-sans mt-2 ml-3'>Snoopy</h1>
            <h1 className='font-sans ml-3 text-xs'>backend developer</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default right
