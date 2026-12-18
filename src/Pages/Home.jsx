import React from 'react'
import Navbar from '../Componets/Navbar'
import Hero from './Hero'
import Products from './Products'
import Category from './Category'
import Footer from '../Componets/Footer'
import Card from '../Componets/Card'

import Heading from '../Componets/Heading'

const Home = () => {
  return (
    <div>
       
    <Hero  />
 
<Products/>
<Category/>
    </div>
  )
}

export default Home