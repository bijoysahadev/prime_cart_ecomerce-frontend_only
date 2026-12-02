import React from 'react'
import Navbar from '../Componets/Navbar'
import Hero from './Hero'
import Products from './Products'
import Footer from '../Componets/Footer'

const Home = () => {
  return (
    <div>
        <Navbar/>
    <Hero/>
    <Products/>
    <Footer/>
    </div>
  )
}

export default Home