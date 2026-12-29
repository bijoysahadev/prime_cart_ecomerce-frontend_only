import React, { useState } from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import { FiHome, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import SubHeading from '../Componets/SubHeading'
import Card from '../Componets/Card'
import PaginatedItems from '../Componets/PaginatedItems'
const ProductDetails = () => {

let [show,setShow]=useState(6)

     let handleSelect=(e)=>{
   setShow(e.target.value);
    

  }
    let data2=useSelector((state)=>state.BreadCrumbSlice.currentValue)
 
  
  let data1=useSelector((state)=>(state.BreadCrumbSlice.previousValue)
 
  )
 
  return (
   <>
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
      <Flex>
          <div className='w-3/12 ' >
          <p className='text-xl mb-3 text-black font-bold' >Shop By Category</p>
          <Flex className={`flex-col  items-start justify-center gap-4 `} >
            <SubHeading text={`Woman’s Fashion`} />
            <SubHeading text={ `Men’s Fashion`} />
            <SubHeading text={ `Electronics`} />
            <SubHeading text={ `Home & Lifestyle`} />
            <SubHeading text={ `Medicine`} />
            <SubHeading text={ `Sports & Outdoor`} />
            <SubHeading text={ `Baby’s & Toys`} />
            <SubHeading text={ `Groceries & Pets`} />
            <SubHeading text={ `Health & Beauty`} />
          </Flex>
          
          </div>
        <div className='w-9/12 ' >
         <div className='flex justify-end items-center mb-8 ' >
            <label htmlFor="
            ">Show:</label>
            <select  onChange={handleSelect} className='ml-4 py-1 px-4 border border-green-950 rounded-[5px]' >
                <option    value={`6`} >6</option>
                <option   value={`9`} >9</option>
                <option    value={`12`} >12</option>
                <option    value={`15`} >15</option>
            </select>
         </div>
      <Flex className={`flex-wrap items-center justify-between gap-4`} >
        
         <PaginatedItems itemsPerPage={show} />
      </Flex>
        </div>
        
      </Flex>
      
    </Container>
   </section>
   </>
  )
}

export default ProductDetails