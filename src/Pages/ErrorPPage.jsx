import React from 'react'
import Button from '../Componets/Button'
import { useNavigate } from 'react-router-dom'
import Container from '../Componets/Container'
import { useSelector } from 'react-redux'

const ErrorPPage = () => {
   let data2=useSelector((state)=>state.BreadCrumbSlice.currentValue)
 
  
  let data1=useSelector((state)=>(state.BreadCrumbSlice.previousValue)
 
  )

    let navigate=useNavigate()
    let handleError=()=>{
       navigate("/")       
    }
  return (
    
    <section className='py-[150px]' >
        <Container>
            <p className='ml-12' >{data1} / <span>{data2}</span></p>
        <h1 className='font-medium text-black leading-[115px] text-[110px]  text-center' >404 Not Found</h1>
        <p className=' mt-10 text-center text-[16px] text-black leading-[24px]' >Your visited page not found. You may go home page.</p>
      <div className=' mt-[88px] flex items-center justify-center' >
          <Button  onclick={handleError} title={`Back to home page`} />
      </div>
        </Container>
    </section>
  )
}

export default ErrorPPage