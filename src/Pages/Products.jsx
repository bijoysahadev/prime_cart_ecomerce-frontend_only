import React from 'react'
import Heading from '../Componets/Heading'
import card1 from '../assets/card1.png'
import Flex from '../Componets/Flex'
import Card from '../Componets/Card'
import Container from '../Componets/Container'
import Button from '../Componets/Button'
import SubHeading from '../Componets/SubHeading'
const Products = () => {
  return (
    <section className='py-[100px]' >
<Container>
  <Heading text={`Explore Our Products`} />
  <SubHeading text={`Our Products`} />
<Flex className={`items-center justify-center flex-wrap gap-5 `} >
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<Card image={card1} title={`nbsdfdfs`} badge={`100`} sellprice={`10`} regularprice={`120`}  /> 
<div>

  <Button title={`View All Products`} />
</div>
</Flex>
</Container>
    </section>
  )
}

export default Products