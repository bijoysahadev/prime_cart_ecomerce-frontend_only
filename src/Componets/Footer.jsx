import { RiFacebookCircleFill, RiMessengerFill, RiShoppingBagLine, RiTwitterFill, RiYoutubeFill } from '@remixicon/react'
import React from 'react'
import Container from './Container'

const Footer = () => {
    return (
    <footer className='w-full p-8 bg-zinc-900 text-white' >
       <Container>
             <div className='w-full p-8 bg-zinc-900 text-white flex items-center justify-between' >
            <div>
                <h1 className=' font-bold seize={30} flex items-center gap-1 text-2xl' ><RiShoppingBagLine />PrimeCart</h1>
                <p className='text-sm text-gray-400 mt-1' >Your One-Stopp destination for fashion,clothes and more</p>
                <div className='flex items-center gap-5 mt-3' >
                    <RiFacebookCircleFill className='cursor-pointer hover:text-blue-600 duration-300' />
                    <RiMessengerFill className='cursor-pointer hover:text-blue-600 duration-300' />
                    <RiTwitterFill className='cursor-pointer hover:text-blue-600 duration-300' />
                    <RiYoutubeFill className='cursor-pointer hover:text-red-600 duration-300' />
                </div>
            </div>

            <div>
                <h1 className='text-xl font-semibold' >Customer Support</h1>
                <div className='flex flex-col mt-5' >
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >My Account</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Track Order</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Return & Refunds</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >FAQ</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Help Center</a>
                </div>
            </div>
            <div>
                <h1 className='text-xl font-semibold' >Policis</h1>
                <div className='flex flex-col mt-5' >
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Privacy Policy</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Term & Conditon</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Shippingh Policy</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Return Polciy</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Watch's</a>
                </div>
            </div>
            <div>
                <h1 className='text-xl font-semibold' >Quicks Links</h1>
                <div className='flex flex-col mt-5' >
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Home</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Shop</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Men</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Woemn</a>
                    <a href="" className='text-md font-mono text-gray-400 hover:text-blue-600 duration-300' >Watch</a>
                </div>
            </div>
        </div>
       </Container>
    </footer>
    )
}

export default Footer