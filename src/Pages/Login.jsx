import React from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Login2 from '../assets/Login.png'
import Image from '../Componets/Image'
import Button from '../Componets/Button'
const Login = () => {
  return (
    <section className='py-[150px]' >
      <Container>
        <Flex className={` flex flex-col md:flex-row md:justify-around md:items-center gap-x-[90px] `} >
          <div className=' w-1/2' >
          <Image src={Login2}   />
          </div>
          <div className=' w-[370px] min-w-[370px]' >
        <Flex className={`flex-col   gap-y-[25px] `} >
            <h2 className='text-[36px] text-black font-medium ' >Log in   PrimeChart</h2>
            <p className='leading-[24px] text-[16px] text-black ' >Enter your details below</p>
          
          <form className='flex flex-col gap-y-[40px]'  >
            <label htmlFor="">
              <input type="text" className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)]'  placeholder='Email Or Phone Number Please' />
            </label>
            <label>
              <input type="text"  className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)] ' placeholder='Enter Your Password' />
            </label>
          </form>
       <Button title={`Login`}  className={`!py-[20px]`} />
       <Button title={`Forget Password`}  className={`!py-[20px]`} />
        </Flex>
          
          
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default Login