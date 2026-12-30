import React, { useEffect, useState } from 'react'
import Heading from '../Componets/Heading'
import card1 from '../assets/card1.png'
import Flex from '../Componets/Flex'
import Card from '../Componets/Card'
import Container from '../Componets/Container'
import Button from '../Componets/Button'
import SubHeading from '../Componets/SubHeading'

const Products = () => {
  let [show,setshow]=useState(4)
  let[apidata,setApidata]=useState([])
  // console.log(apidata);
  
  useEffect(()=>{
 fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setApidata(data));
 
  
  },[])
  return (
    <section className='  py-[100px]' >
<Container>
  <Heading text={`Explore Our Products`} />
  <SubHeading text={`Our Products`}  className={`mb-4`} />
<Flex className={`items-center justify-center flex-wrap gap-5 `} >


 {
  apidata.slice(0,show).map((item,index)=>(
    <div>
      <Card   id={item.id} rating={item.rating.rate} title={item.title} image={item.image} sellprice={item.price} regularprice={item.price} badge={item.badge} />
    </div>
  ))
} 
<div>


</div>
</Flex>
 <div className='text-center my-4 ' >
   <Button onclick={()=>setshow(show+4)} title={`View All Products`} />
 </div>
</Container>
    </section>
  )
}

export default Products