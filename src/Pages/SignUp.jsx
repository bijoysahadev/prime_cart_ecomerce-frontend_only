import React, { useState } from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Image from '../Componets/Image'
import signUp from '../assets/signUp.png'
import Button from '../Componets/Button'
import { FcGoogle } from "react-icons/fc";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom'
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { signInWithPopup, GoogleAuthProvider,sendEmailVerification } from "firebase/auth";

import { FiHome, FiChevronRight } from 'react-icons/fi'
import { useSelector } from 'react-redux'
const SignUp = () => {


  let data2=useSelector((state)=>state.BreadCrumbSlice.currentValue)
 
  
  let data1=useSelector((state)=>(state.BreadCrumbSlice.previousValue)
 
  )

 
  
  const auth = getAuth()
  
const provider = new GoogleAuthProvider();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  let [email, setEmail] = useState()
  let [password, setPassword] = useState()
  let [name, setName] = useState()
  let [nameerror, setNameerror] = useState("")
  let [loading, setLoading] = useState(false)
  let [eye, setEye] = useState(false)
  let [emailerror, setEmailerror] = useState("")
  let [passworderror, setPassworderror] = useState("")
  let navigate=useNavigate()
  let handleEye = () => {
    setEye(!eye)
  }
  let handleSignUp = () => {
  
    if (!name) {
      setNameerror("Please Enter Your Name")
    }
    if (!email) {
      setEmailerror("Please Enter Your Email")

    }
    if (!password) {
      setPassworderror("Please Enter Your Password")
    }
    else {
      if (!emailRegex.test(email)) {
        setEmailerror("Please Enter A  valid Email")
      }
      if (!passwordRegex.test(password)) {
        setPassworderror("Please Enter A Strong Password")
      }
      if (name && email && password && emailRegex.test(email) && passwordRegex.test(password)) {

        // 
        if (loading) return
        setLoading(true)

        const auth = getAuth();
        createUserWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            // console.log(userCredential);
            sendEmailVerification(auth.currentUser)
  .then(() => {
    toast.success("Regestration successfull");
  });
            
           
            // navigate('/login')


          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode);
            console.log(errorMessage);
            if (errorCode.includes("auth/weak-password")) {
              toast.error("weak Password")
            }
            if (errorCode.includes("auth/email-already-in-use")) {
              toast.error("Email Already In Use")
            }
          })
          .finally(() => {
            setLoading(false)          // runs on both success and error
          });


          // 
      }
    }






  }
  let handleEmail = (e) => {
    setEmail(e.target.value);
    setEmailerror("")

  }
  let handleName = (e) => {
    setName(e.target.value);
    setNameerror("")

  }
  let handlePassword = (e) => {
    setPassword(e.target.value);
    setPassworderror("")

  }
  let handleGoogle=()=>{
  signInWithPopup(auth, provider)
  .then((result) => {
    toast.success("Regestration successfull")
   
      setTimeout(()=>{
        navigate('/')
      },2000)
      
  
 
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode);
    console.log(errorMessage);
    
  });
   
  }
  return (
    <section className='py-[150px]' >
      <Container>




          <nav aria-label="breadcrumb" className="mb-8">
      <ol className="flex items-center gap-x-2 text-[14px]">
        <li>
          <Link to="/" className="flex items-center gap-x-2 text-black/50 transition hover:text-[#00662F]">
            <FiHome />
            {data1}
          </Link>
        </li>

        <li className="text-black/30">
          <FiChevronRight />
        </li>

        <li aria-current="page" className="font-medium text-black">
          {data2}
        </li>
      </ol>
    </nav>
      
        <Flex className={`gap-[60px]`} >
          <div className='w-1/2  ' >

            <Image src={signUp} />
          </div>
          <div className='w-1/2  ' >
            <h2 className='text-[36px] text-black font-medium ' >Create an account</h2>
            <p className='leading-[24px] text-[16px] text-black mb-3 ' >Enter your details below</p>
            <Flex className={`flex-col items-start justify-start `} >
              <form className='flex flex-col gap-y-[50px] w-1/2 ' >
                <label htmlFor="">
                  <input onChange={handleName} type="text" className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)]' placeholder='Name' />
                  {
                    nameerror && <p className='bg-red-500 mt-2 p-4 text-white rounded-2xl' >{nameerror}</p>
                  }
                </label>
                <label>
                  <input onChange={handleEmail} type="text" className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)] ' placeholder='Email or Phone Number' />
                  {
                    emailerror && <p className='bg-red-500  mt-2 p-4 text-white rounded-2xl' >{emailerror}</p>
                  }
                </label>
                <label>
                  <div className='relative' > <input onChange={handlePassword} type={eye ? "text" : "password"} className='w-full outline-0 border-b-2 border-[rgba(0,0,0,0.10)] ' placeholder='Password' />

                    <div onClick={handleEye} className='absolute top-1/2 -translate-y-1/2 right-0 ' >

                      {
                        eye ? <FaRegEye /> : <FaRegEyeSlash />
                      }
                    </div>
                  </div>
                  {
                    passworderror && <p className='bg-red-500  mt-2 p-4 text-white rounded-2xl' >{passworderror}</p>
                  }
                </label>
              </form>
            </Flex>
            {loading ? (
              <div className='py-[20px] px-[122px] my-4 w-[350px] flex items-center justify-center'>
                <div className='w-7 h-7 border-4 border-gray-300 border-t-black rounded-full animate-spin'></div>
              </div>
            ) : (
              <Button onclick={handleSignUp} className={`py-[20px] px-[122px] my-4`} title={`Create Account`} />
            )}
            {/* <Button  className={`py-[20px] px-[110px] my-4   !text-red-800 `} title={`Sign up with Google`} icon={<FcGoogle />}/> */}
            <button  onClick={handleGoogle} className='w-[350px] cursor-pointer py-4 flex items-center justify-center gap-x-4 border border-[rgba(0,0,0,0.40)] rounded-md transition hover:bg-gray-50'  >
              <FcGoogle />
              <p className='text-4 font-poppins font-normal leading-6' >Sign up with Google</p>
            </button>


            <Flex className={`  ml-10 gap-x-2 mt-8`} >
              <p className='text-poppins font-normal  text-[rgba(0,0,0,1)] text-4  text-center ' >Already have account?</p>
              <Link to='/Login' >
                <p href="" className='text-poppins font-medium  text-4  text-black underline' >Log in</p>
              </Link>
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

export default SignUp