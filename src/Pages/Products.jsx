import { RiArrowRightLine, RiShoppingCart2Line, RiStarLine } from '@remixicon/react'
import React from 'react'
import headphone from '../assets/headphone.png'
import Watch from '../assets/watch1.png'
import tshirt from '../assets/tshirt.png'
import women from '../assets/womena-floar-dress.png'
import Image from '../Componets/Image'

const Products = () => {
  return (
    <div className='w-full p-8' >
      <div className='flex items-center  justify-between' >
        <h1 className='text-3xl font-semibold' >Trending Products</h1>
        <a href="" className='text-md flex items-center text-gray-600 gap-2  hover:text-green-800 duration-500' >View All <RiArrowRightLine seize={20} /> </a>
      </div>
      <div className='w-full grid grid-cols-2 md:grid-cols-4  mt-5' >


        <div className='w-70  rounded-sm  overflow-hidden ' >
          <Image className={`w-full h-52 object-cover `} src={headphone}/>
          <h1 className='text-md mt-1  font-mono' >Nothing Headphone 2</h1>
          <div className='flex gap-1 items-center ' >
            <RiStarLine color="rgba(240,187,64,1)" />
            <h3 className='text-sm text-gray-600 ' >4.5 <span  >(4.2k)</span></h3>
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex items-end gap-1' >
              <h1 className='text-[20px] font-mono ' >$1200</h1>
              <h3 className='text-sm text-gray-500 line-through ' >$1000</h3>
            </div>
             <div className='w-12 cursor-pointer hover:bg-green-900 duration-300 h-8 bg-green-800 rounded-sm flex items-center justify-center text-white ' >
      <RiShoppingCart2Line />
     </div>
          </div>
    
        </div>
        <div className='w-70  rounded-sm  overflow-hidden ' >
          <Image className={`w-full h-52 object-cover `} src={tshirt}/>
          <h1 className='text-md mt-1  font-mono' >Men's Polo Shirt</h1>
          <div className='flex gap-1 items-center ' >
            <RiStarLine color="rgba(240,187,64,1)" />
            <h3 className='text-sm text-gray-600 ' >4.5 <span  >(3.2k)</span></h3>
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex items-end gap-1' >
              <h1 className='text-[20px] font-mono ' >$1100</h1>
              <h3 className='text-sm text-gray-500 line-through ' >$9000</h3>
            </div>
             <div className='w-12 cursor-pointer hover:bg-green-900 duration-300 h-8 bg-green-800 rounded-sm flex items-center justify-center text-white ' >
      <RiShoppingCart2Line />
     </div>
          </div>
    
        </div>
        <div className='w-70  rounded-sm  overflow-hidden ' >
          <Image className={`w-full h-52 object-cover `} src={Watch}/>
          <h1 className='text-md mt-1  font-mono' >Nothing Watch 2</h1>
          <div className='flex gap-1 items-center ' >
            <RiStarLine color="rgba(240,187,64,1)" />
            <h3 className='text-sm text-gray-600 ' >4.5 <span  >(3.2k)</span></h3>
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex items-end gap-1' >
              <h1 className='text-[20px] font-mono ' >$1200</h1>
              <h3 className='text-sm text-gray-500 line-through ' >$1000</h3>
            </div>
             <div className='w-12 cursor-pointer hover:bg-green-900 duration-300 h-8 bg-green-800 rounded-sm flex items-center justify-center text-white ' >
      <RiShoppingCart2Line />
     </div>
          </div>
    
        </div>
        <div className='w-70 rounded-sm  overflow-hidden ' >
          <Image className={`w-full h-52 object-cover `} src={women}/>
          <h1 className='text-md mt-1  font-mono' >Nothing Watch 2</h1>
          <div className='flex gap-1 items-center ' >
            <RiStarLine color="rgba(240,187,64,1)" />
            <h3 className='text-sm text-gray-600 ' >4.5 <span  >(3.2k)</span></h3>
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex items-end gap-1' >
              <h1 className='text-[20px] font-mono ' >$1200</h1>
              <h3 className='text-sm text-gray-500 line-through ' >$1000</h3>
            </div>
             <div className='w-12 cursor-pointer hover:bg-green-900 duration-300 h-8 bg-green-800 rounded-sm flex items-center justify-center text-white ' >
      <RiShoppingCart2Line />
     </div>
          </div>
    
        </div>



      </div>
    </div>
  )
}

export default Products