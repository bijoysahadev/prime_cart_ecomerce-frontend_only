import React, { useState } from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Login2 from '../assets/Login.png'
import Image from '../Componets/Image'
import Button from '../Componets/Button'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom'

const Login = () => {
  let[email,setEmail]=useState()
  let[password,setPassword]=useState()
    let [loading, setLoading] = useState(false)
    let[eye,setEye]=useState(false)
    let navigate=useNavigate()
  let handleEmail=(e)=>{
    setEmail(e.target.value)
  }
  let handlePassword=(e)=>{
setPassword(e.target.value)

  }
  let handleEye=()=>{
  setEye(!eye)
}
  let handleLogin=()=>{
  if(loading) return
  setLoading(true)
    const auth = getAuth();
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    toast.success("Login Successfull")
     navigate("/")

    // console.log("login succesfully");
    

  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode);
    console.log(errorMessage);
    if(errorCode.includes("auth/invalid-credential")) {
      toast.error("auth/invalid-credential")
    }
    
  }).finally(()=>{
    setLoading(false)
  })
 




    
  }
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
              <input  onChange={handleEmail} type="text" className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)]'  placeholder='Email Or Phone Number Please' />
            </label>
            <label>
            <div className='relative' >
                <input  onChange={handlePassword} type={eye?"text":"password"}  className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)]  ' placeholder='Enter Your Password'  />
                <div  onClick={handleEye} className='absolute top-1/2 -translate-y-1/2 right-0 ' >

                {
                  eye  ?   <FaRegEye />   : <FaRegEyeSlash /> 
                }
            

</div>
            </div>



            </label>
          </form>
      
                  {loading ? (
  <div className='py-[20px] px-[122px] my-4 w-[350px] flex items-center justify-center'>
    <div className='w-7 h-7 border-4 border-gray-300 border-t-black rounded-full animate-spin'></div>
  </div>
) : (
<Button onclick={handleLogin} title={`Login`}  className={`!py-[20px]`} />
)}
       <Button title={`Forget Password`}  className={`!py-[20px]`} />
        </Flex>
          
          
          </div>
        </Flex>
      </Container>
     <ToastContainer
              position="top-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
    
            />
    </section>
  )
}

export default Login