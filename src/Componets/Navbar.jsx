import React from 'react'
import { RiHeartLine, RiSearchLine, RiShoppingBagLine, RiShoppingCartLine } from "@remixicon/react"
import Container from './Container'
const Navbar = () => {
    return (
        <nav>
           <Container>
             <div className='w-full p-8 flex items-center justify-between ' >
            <h1 className=' font-bold seize={30} flex items-center gap-1 text-2xl' ><RiShoppingBagLine />PrimeCart</h1>
            <div className='flex flex-wrap gap-10 font-mono  ' >
              <a href="#"  className='text-md font-mono hover:text-green-800 duration-300' >Home</a>
              <a href="#"  className='text-md font-mono hover:text-green-800 duration-300' >Shop</a>
              <a href="#"  className='text-md font-mono hover:text-green-800 duration-300' >Category</a>
              <a href="#"  className='text-md font-mono hover:text-green-800 duration-300' >Deals</a>
              <a href="#"  className='text-md font-mono hover:text-green-800 duration-300' >About</a>
            </div>
            <div className='flex gap-4' >
                <RiSearchLine seize={24}  className='cursor-pointer' />
                <RiHeartLine seize={24} className='cursor-pointer'  />
                <div className='relative' >
                    <RiShoppingCartLine   className='cursor-pointer'  seize={24}  />
                    <span className='absolute  bg-green-800 text-white font-bold w-5 h-5 -top-3 left-2 rounded-full  flex items-center justify-center' >0</span>
                </div>
            </div>
        </div>
           </Container>
        </nav>
    )
}

export default Navbar