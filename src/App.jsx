import React from 'react'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Products from './Pages/Products'
import AboutUs from './Pages/AboutUs'
import ContactUs from './Pages/ContactUs'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import RootLayout from './Layout/RootLayout'
import ErrorPPage from './Pages/ErrorPPage'
import Deals from './Pages/Deals'
import Shop from './Pages/Shop'
import ProductDetails from './Pages/ProductDetails'
import ProductPage from './Pages/ProductPage'
const App = () => {
  return (
    <div className='' >
      {/* <Home/> */}
      <Routes>
    <Route path='/' element={<RootLayout/>} >
          <Route  path='/' element={<Home/>} />
        <Route  path='/product' element={<Products/>} />
        <Route  path='/about' element={<AboutUs/>} />
        <Route  path='/contact' element={<ContactUs/>} />
        <Route  path='/login' element={<Login/>} />
        <Route  path='/sign' element={<SignUp/>} />
        <Route  path='/deals' element={<Deals/>} />
        <Route  path='/shop' element={<Shop/>} />
        <Route  path='/productdetail' element={<ProductDetails/>} />
        <Route  path='/productpage/:id' element={<ProductPage/>} />
        <Route  path='/*' element={<ErrorPPage/>} />
    </Route>
      </Routes>
    </div>
  )
}

export default App