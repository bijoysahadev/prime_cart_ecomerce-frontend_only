import React from 'react'
import { RiHeartLine, RiSearchLine, RiShoppingBagLine, RiShoppingCartLine } from "@remixicon/react"
import Container from './Container'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addBreadCrumb } from '../Slices/BreadCrumbSlice'
const Navbar = () => {
    let dispatch=useDispatch()
    let handleBreadCrumb=(name)=>{
  dispatch(addBreadCrumb(name))

    }
    return (
        <nav>
           <Container>
             <div className='w-full p-8 flex items-center justify-between ' >
            <h1 className=' font-bold seize={30} flex items-center gap-1 text-2xl' ><RiShoppingBagLine />PrimeCart</h1>
            <div className='flex flex-wrap gap-10 font-mono  ' >
                <Link onClick={()=>handleBreadCrumb("Home")} className='text-md font-mono hover:text-green-800 duration-300' to={`/`} >Home</Link>
                <Link  onClick={()=>handleBreadCrumb("Shop")}className='text-md font-mono hover:text-green-800 duration-300' to={`/shop`} >Shop</Link>
                <Link   onClick={()=>handleBreadCrumb("Category")} className='text-md font-mono hover:text-green-800 duration-300' to={`/category`} >Category</Link>
                <Link  onClick={()=>handleBreadCrumb("Deals")} className='text-md font-mono hover:text-green-800 duration-300' to={`/deals`} >Deals</Link>
                <Link onClick={()=>handleBreadCrumb("about")}  className='text-md font-mono hover:text-green-800 duration-300' to={`/about`} >About</Link>
                <Link onClick={()=>handleBreadCrumb("sign")}  className='text-md font-mono hover:text-green-800 duration-300' to={`/sign`} >Sign</Link>
             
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