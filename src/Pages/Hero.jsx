import React from 'react'
import banner from '../assets/banner.png'
import Image from '../Componets/Image'
import Container from '../Componets/Container'
const Hero = () => {
  return (
   <section className='w-full' >
  
       <div className='w-full h-[550px] ' >
   <Image src={banner} className={`w-full h-full cursor-pointer `} />
    </div>
   
   </section>
  )
}

export default Hero