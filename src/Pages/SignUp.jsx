import React from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Image from '../Componets/Image'
import signUp from '../assets/signUp.png'
import Button from '../Componets/Button'
import { FcGoogle } from "react-icons/fc";
const SignUp = () => {
  return (
   <section className='py-[150px]' >
    <Container>
      <Flex className={`gap-[60px]`} >
        <div className='w-1/2  ' >
        
        <Image src={signUp} />
        </div>
        <div className='w-1/2  ' >
         <h2 className='text-[36px] text-black font-medium ' >Create an account</h2>
         <p className='leading-[24px] text-[16px] text-black mb-3 ' >Enter your details below</p>
         <Flex className={`flex-col items-start justify-start `} >
 <form  className='flex flex-col gap-y-[50px] w-1/2 ' >
            <label htmlFor="">
              <input type="text" className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)]'  placeholder='Name' />
            </label>
            <label>
              <input type="text"  className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)] ' placeholder='Email or Phone Number' />
            </label>
            <label>
              <input type="text"  className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)] ' placeholder='Password' />
            </label>
          </form>
         </Flex>
         <Button  className={`py-[20px] px-[122px] my-4 `} title={`Create Account`} />
         {/* <Button  className={`py-[20px] px-[110px] my-4   !text-red-800 `} title={`Sign up with Google`} icon={<FcGoogle />}/> */}
             <button className='w-[350px] cursor-pointer py-4 flex items-center justify-center gap-x-4 border border-[rgba(0,0,0,0.40)] rounded-md transition hover:bg-gray-50'  >
                  <FcGoogle />
                  <p className='text-4 font-poppins font-normal leading-6' >Sign up with Google</p>
                </button>
        </div>
      </Flex>
    </Container>

   </section>
  )
}

export default SignUp