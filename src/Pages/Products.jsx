import React, { useState } from 'react'
import Heading from '../Componets/Heading'
import card1 from '../assets/card1.png'
import Flex from '../Componets/Flex'
import Card from '../Componets/Card'
import Container from '../Componets/Container'
import Button from '../Componets/Button'
import SubHeading from '../Componets/SubHeading'
import Apidata from '../data'
const Products = () => {
  let [show,setshow]=useState(4)
  console.log(Apidata);
  
  return (
    <section className='py-[100px]' >
<Container>
  <Heading text={`Explore Our Products`} />
  <SubHeading text={`Our Products`} />
<Flex className={`items-center justify-center flex-wrap gap-5 `} >


{
  Apidata.slice(0,show).map((item,index)=>(
    <div>
      <Card title={item.title} image={item.image} sellprice={item.sellprice} regularprice={item.regularprice} badge={item.badge} />
    </div>
  ))
}
<div>

  <Button onclick={()=>setshow(show+4)} title={`View All Products`} />
</div>
</Flex>
</Container>
    </section>
  )
}

export default Products