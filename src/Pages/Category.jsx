import React, { useEffect, useState } from 'react'
import Heading from '../Componets/Heading'
import Container from '../Componets/Container'
import SubHeading from '../Componets/SubHeading'
import { data } from 'react-router-dom'
import Card from '../Componets/Card'
import Flex from '../Componets/Flex'
import Button from '../Componets/Button'

const Category = () => {
  let [apidata,setApidata]=useState([])
  let [show,setShow]=useState(4)
//  console.log(apidata);
 

//  useffect call
  useEffect(()=>{
fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(data=>setApidata(data.products));
  },[])
  return (
<section>
    <Container>
        <Heading text={`Browse By Category`} />
        <SubHeading text={`Categories`} className={`mb-4`} />

<Flex className={`items-center justify-center gap-3 flex-wrap`} >
          {
  apidata.slice(0,show).map((item,index)=>(
    <Card  id={item.id} key={index} title={item.title}  image={item.thumbnail} sellprice={item.discountPercentage}  regularprice={item.price} badge={item.rating}  rating={item.rating} />
  ))
        }
       
</Flex>
 <div className='text-center my-4 ' >
   <Button onclick={()=>setShow(show+4)} title={`View All Products`} />
 </div>
    </Container>
</section>
  )
}

export default Category