import React from 'react'
import Heading from '../Componets/Heading'
import Container from '../Componets/Container'
import SubHeading from '../Componets/SubHeading'

const Category = () => {
  return (
<section>
    <Container>
        <Heading text={`Browse By Category`} />
        <SubHeading text={`Categories`} />
    </Container>
</section>
  )
}

export default Category