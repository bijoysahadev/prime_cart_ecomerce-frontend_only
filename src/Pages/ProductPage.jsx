import React from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Image from '../Componets/Image'
import product1 from '../assets/product1.png'
import product2 from '../assets/product2.png'
import product3 from '../assets/product3.png'
import product4 from '../assets/product4.png'
import productMain from '../assets/productMain.png'
import { FaStar } from 'react-icons/fa'
import { CiStar } from 'react-icons/ci'
const ProductPage = () => {
  return (
    <>
    <section className='py-[150px]' >
       <Container>
        <Flex className={`gap-4 `} >
             <div className='w-2/12  flex flex-col items-center justify-center gap-4  ' >
             <div className='w-[170px] h-[138px]   ' >
          <Image src={product1}  className={`w-full h-full`} />
             </div>
             <div className='w-[170px] h-[138px]   ' >
          <Image src={product2}  className={`w-full h-full`} />
             </div>
             <div className='w-[170px] h-[138px]   ' >
          <Image src={product3}  className={`w-full h-full`} />
             </div>
             <div className='w-[170px] h-[138px]   ' >
          <Image src={product4}  className={`w-full h-full`} />
             </div>
             
             </div>
        <div className='w-5/12 ' >       
        <Image src={productMain} className={`w-full h-full`} />
        </div>
        <div className='w-5/12 ' >
        <h2 className='font-bold text-[24px] text-black leading-[3px]' >Havic HV G-92 Gamepad</h2>
          
<div className='flex  gap-4 items-center mt-8' >
         <FaStar   className='text-yellow-500
         ' />
         <FaStar   className='text-yellow-500
         ' />
         <FaStar   className='text-yellow-500
         ' />
         <FaStar   className='text-yellow-500
         ' />
         <div className='text-black text-[16px]' >  <CiStar /></div>
        

           <span className='text-gray-500'>(150 Reviews)</span>
              <span className='text-gray-300'>|</span>
              <span className='text-[#00FF66]'>In Stock</span>
</div>

          <div>
             <p className='text-[24px] text-black mt-4'>$192.00</p>

                <p className='text-[14px] text-black mt-4 pb-6 border-b border-gray-400 max-w-[400px]'>
              PlayStation 5 Controller Skin High quality vinyl with air channel adhesive
              for easy bubble free install &amp; mess free removal Pressure sensitive.
            </p>
          </div>
        
        </div>
        </Flex>
       </Container>
    </section>
    </>
  )
}

export default ProductPage