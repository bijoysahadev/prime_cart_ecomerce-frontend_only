import React, { useState } from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Login2 from '../assets/Login.png'
import Image from '../Componets/Image'
import Button from '../Componets/Button'
import { getAuth, signInWithEmailAndPassword,sendPasswordResetEmail  } from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEnvelope, FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom'

const Login = () => {
  let[email,setEmail]=useState()
  let[password,setPassword]=useState()
    let [loading, setLoading] = useState(false)
    let[eye,setEye]=useState(false)
    let navigate=useNavigate()
    let[popup,setPopup]=useState(false)
  let handleEmail=(e)=>{
    setEmail(e.target.value)
  }
  let handleForget=()=>{
  setPopup(true)
  
}
let handleClose =()=>{
setPopup(false)
// console.log("Clcioed");

}
let handleForgetEmail=()=>{
  const auth = getAuth();
  sendPasswordResetEmail(auth, email)
  .then(() => {
   console.log("done!");
   
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode);
    console.log(errorMessage);
    
    // ..
  });


}
  let handlePassword=(e)=>{
setPassword(e.target.value)

  }
  let handleForgetBack =()=>{
    setPopup(false)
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
    // console.log(userCredential.user.emailVerified);
    if(userCredential.user.emailVerified) {
   
    toast.success("Login Successfull")
     navigate("/")
    }
    else {
      toast.error("Please Verify your Email")
    }
 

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
 <>   


 {
  popup ?   
  

      <section  >
  <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4'>
  <div className='relative w-full max-w-[450px] bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-y-5'>

    {/* Close button */}
    <button   onClick={handleClose} className='absolute top-4 right-5 text-2xl text-gray-400 hover:text-black cursor-pointer'>
      &times;
    </button>

    {/* Icon */}
    <div className='w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-2xl'>
      <FaRegEnvelope />
    </div>

    <h3 className='text-[26px] font-medium text-black'>Forgot Password?</h3>
    <p className='text-center text-gray-500 text-[15px] leading-[22px]'>
      Enter your email and we will send you a link to reset your password.
    </p>

    {/* Input */}
    <input
      type='email'
      placeholder='Enter your email'
      className='w-full px-4 py-3 rounded-lg border border-gray-300 outline-0 focus:border-green-700 focus:ring-2 focus:ring-green-100 transition'
    />

    {/* Send button */}
    <button onClick={handleForgetEmail} className='w-full py-3 rounded-lg bg-green-800 text-white font-medium hover:bg-green-900 transition cursor-pointer'>
      Send Reset Link
    </button>

    <button onClick={handleForgetBack} className='text-sm text-gray-500 hover:text-black underline cursor-pointer'>
      Back to Login
    </button>
  </div>
</div>
      
    </section>

  
  :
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
       <Button onclick={handleForget} title={`Forget Password`}  className={`!py-[20px]`} />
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
 }

  
 </>
  )
}

export default Login