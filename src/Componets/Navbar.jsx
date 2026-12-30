import React, { useState } from 'react'
import {
  RiHeartLine,
  RiSearchLine,
  RiShoppingBagLine,
  RiShoppingCartLine,
  RiCloseLine,
  RiDeleteBinLine,
  RiAddLine,
  RiSubtractLine
} from "@remixicon/react"
import Container from './Container'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addBreadCrumb } from '../Slices/BreadCrumbSlice'

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  let dispatch = useDispatch()

  let handleBreadCrumb = (name) => {
    dispatch(addBreadCrumb(name))
  }

  let handleCart = () => {
    setIsCartOpen(!isCartOpen)
  }

  return (
    <nav className='relative'>
      <Container>
        <div className='w-full p-8 flex items-center justify-between'>
          <h1 className='font-bold flex items-center gap-1 text-2xl'>
            <RiShoppingBagLine size={30} />PrimeCart
          </h1>

          <div className='flex flex-wrap gap-10 font-mono'>
            <Link onClick={() => handleBreadCrumb("Home")} className='text-md font-mono hover:text-green-800 duration-300' to={`/`}>Home</Link>
            <Link onClick={() => handleBreadCrumb("Shop")} className='text-md font-mono hover:text-green-800 duration-300' to={`/shop`}>Shop</Link>
            <Link onClick={() => handleBreadCrumb("Category")} className='text-md font-mono hover:text-green-800 duration-300' to={`/category`}>Category</Link>
            <Link onClick={() => handleBreadCrumb("Deals")} className='text-md font-mono hover:text-green-800 duration-300' to={`/deals`}>Deals</Link>
            <Link onClick={() => handleBreadCrumb("about")} className='text-md font-mono hover:text-green-800 duration-300' to={`/about`}>About</Link>
            <Link onClick={() => handleBreadCrumb("sign")} className='text-md font-mono hover:text-green-800 duration-300' to={`/sign`}>Sign</Link>
          </div>

          <div className='flex gap-4'>
            <RiSearchLine size={24} className='cursor-pointer' />
            <RiHeartLine size={24} className='cursor-pointer' />
            <div className='relative'>
              <RiShoppingCartLine onClick={handleCart} className='cursor-pointer' size={24} />
              {/* <span className='absolute bg-green-800 text-white font-bold w-5 h-5 -top-3 left-2 rounded-full flex items-center justify-center'>0</span> */}
            </div>
          </div>
        </div>
      </Container>

      {/* --- Simple Cart Dropdown / Side Drawer Design --- */}
      {isCartOpen && (
        <>
          {/* Dark Overlay */}
          <div
            onClick={handleCart}
            className='fixed inset-0 bg-black/40 z-40'
          ></div>

          {/* Cart Panel */}
          <div className='fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col'>
            {/* Header */}
            <div className='flex items-center justify-between p-6 border-b border-gray-200'>
              <h2 className='text-xl font-bold flex items-center gap-2'>
                <RiShoppingBagLine size={22} className='text-green-800' />
                Your Cart <span className='text-sm font-normal text-gray-500'>(2 items)</span>
              </h2>
              <button
                onClick={handleCart}
                className='p-1 hover:bg-gray-100 rounded-full duration-200 cursor-pointer'
              >
                <RiCloseLine size={24} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className='flex-1 overflow-y-auto p-6 space-y-5'>
              {/* Single Cart Item (Duplicate/map this later) */}
              <div className='flex gap-4 border-b border-gray-100 pb-5'>
                <div className='w-20 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0'>
                  <img
                    src='https://via.placeholder.com/150'
                    alt='Product'
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                  <div className='flex justify-between items-start gap-2'>
                    <div>
                      <h3 className='font-semibold text-gray-900'>Green Overshirt Jacket</h3>
                      <p className='text-xs text-gray-500 font-mono mt-0.5'>Size: M • Olive</p>
                    </div>
                    <button className='text-gray-400 hover:text-red-500 duration-200 cursor-pointer'>
                      <RiDeleteBinLine size={18} />
                    </button>
                  </div>

                  <div className='flex items-center justify-between mt-3'>
                    {/* Quantity Control */}
                    <div className='flex items-center border border-gray-300 rounded-full'>
                      <button className='px-2.5 py-1 hover:bg-gray-100 rounded-l-full cursor-pointer'>
                        <RiSubtractLine size={14} />
                      </button>
                      <span className='px-2 text-sm font-mono'>1</span>
                      <button className='px-2.5 py-1 hover:bg-gray-100 rounded-r-full cursor-pointer'>
                        <RiAddLine size={14} />
                      </button>
                    </div>
                    <p className='font-bold text-green-800'>$49.00</p>
                  </div>
                </div>
              </div>

              {/* Second Sample Item */}
              <div className='flex gap-4 border-b border-gray-100 pb-5'>
                <div className='w-20 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0'>
                  <img
                    src='https://via.placeholder.com/150'
                    alt='Product'
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                  <div className='flex justify-between items-start gap-2'>
                    <div>
                      <h3 className='font-semibold text-gray-900'>Classic Sunglasses</h3>
                      <p className='text-xs text-gray-500 font-mono mt-0.5'>Black Frame</p>
                    </div>
                    <button className='text-gray-400 hover:text-red-500 duration-200 cursor-pointer'>
                      <RiDeleteBinLine size={18} />
                    </button>
                  </div>

                  <div className='flex items-center justify-between mt-3'>
                    <div className='flex items-center border border-gray-300 rounded-full'>
                      <button className='px-2.5 py-1 hover:bg-gray-100 rounded-l-full cursor-pointer'>
                        <RiSubtractLine size={14} />
                      </button>
                      <span className='px-2 text-sm font-mono'>1</span>
                      <button className='px-2.5 py-1 hover:bg-gray-100 rounded-r-full cursor-pointer'>
                        <RiAddLine size={14} />
                      </button>
                    </div>
                    <p className='font-bold text-green-800'>$25.00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer / Subtotal & Actions */}
            <div className='p-6 border-t border-gray-200 bg-gray-50 space-y-4'>
              <div className='flex items-center justify-between text-sm text-gray-600 font-mono'>
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className='flex items-center justify-between text-lg font-bold'>
                <span>Subtotal</span>
                <span className='text-green-800'>$74.00</span>
              </div>
              <div className='flex flex-col gap-2.5 pt-1'>
                <Link
                  to='/checkout'
                  onClick={handleCart}
                  className='w-full py-3 bg-green-800 text-white text-center font-semibold rounded-full hover:bg-green-900 duration-300'
                >
                  Checkout
                </Link>
                <Link
                  to='/cart'
                  onClick={handleCart}
                  className='w-full py-2.5 border border-green-800 text-green-800 text-center font-semibold rounded-full hover:bg-green-50 duration-300'
                >
                  View Full Cart
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  )
}

export default Navbar