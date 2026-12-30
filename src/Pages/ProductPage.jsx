import React, { useEffect, useState } from 'react'
import Container from '../Componets/Container'
import Flex from '../Componets/Flex'
import Image from '../Componets/Image'
import product1 from '../assets/product1.png'
import product2 from '../assets/product2.png'
import product3 from '../assets/product3.png'
import product4 from '../assets/product4.png'
import productMain from '../assets/productMain.png'
import { FaStar } from 'react-icons/fa'
import { CiStar } from 'react-icons/ci'
import Button from '../Componets/Button'
import { FiTruck, FiRefreshCw } from 'react-icons/fi'
import SubHeading from '../Componets/SubHeading'
import Card from '../Componets/Card'
import { useParams } from 'react-router-dom'
const ProductPage = () => {
    let [singleproduct, setSingleproduct] = useState([])

    let params = useParams()
    // console.log(params.id);
    useEffect(() => {

        fetch(`https://dummyjson.com/products/${params.id}`)
            .then(response => response.json())
            .then(data => setSingleproduct([data]));


    }, [])
    console.log(singleproduct);





    return (
        <>
            <section className='py-[150px]' >
                <Container>
                    <Flex className={`gap-4 `} >
                        <div className='w-2/12  flex flex-col items-center justify-center gap-4  ' >






                           {
                            singleproduct.map((item)=>(
   <>



     <div className='w-[170px] h-[138px]   ' >
                                <Image src={item.images[0]} className={`w-full h-full`} />
                            </div>
                            <div className='w-[170px] h-[138px]   ' >
                                <Image src={item.images[1]} className={`w-full h-full`} />
                            </div>
                            <div className='w-[170px] h-[138px]   ' >
                                <Image src={item.images[2]} className={`w-full h-full`} />
                            </div>
                            <div className='w-[170px] h-[138px]   ' >
                                <Image src={item.images[3]} className={`w-full h-full`} />
                            </div>
   </>
                            ))
                           }
                          


                        </div>
                        <div className='w-5/12 ' >
                        {
                            singleproduct.map((item)=>(
                                    <Image src={item.thumbnail} className={`w-full h-full`} />
                            ))
                        }
                        </div>
                        <div className='w-5/12 ' >


                        {
                            singleproduct.map((item)=> (

<>

 <h2 className='font-bold text-[24px] text-black leading-[3px]' >{item.title}</h2>
                            {/* star */}
                            <div className='flex  gap-4 items-center mt-8' >
                                <FaStar className='text-yellow-500
         ' />
                                <FaStar className='text-yellow-500
         ' />
                                <FaStar className='text-yellow-500
         ' />
                                <FaStar className='text-yellow-500
         ' />
                                <div className='text-black text-[16px]' >  <CiStar /></div>


                                <span className='text-gray-500'>(150 Reviews)</span>
                                <span className='text-gray-300'>|</span>
                                <span className='text-[#00FF66]'>{item.stock}</span>
                            </div>
                            {/* star */}
</>

                                
                            )
                        )
                        }
                        {/* mapp start */}
                           
                            {/* paragraph */}
                            <div>

  {
    singleproduct.map((item)=>(
        <>
  <p className='text-[24px] text-black mt-4'>${item.price}</p>

                                <p className='text-[14px] text-black mt-4 pb-6 border-b border-gray-400 max-w-[400px]'>
                                    {item.description}
                                </p>
        
        </>
    ))
  }


                              
                            </div>
                            {/* paragraph */}
                            <div className='flex items-center gap-3 mt-6'>
                                <span className='text-[20px] mr-2'>Colours:</span>
                                <div className='w-[25px] h-[25px] rounded-full bg-red-600 border hover:border-black duration-300 ' ></div>
                                <div className='w-[25px] h-[25px] rounded-full bg-green-600 ' ></div>
                            </div>
                            {/* size comparsion button */}
                            <div className='flex items-center gap-4 mt-6'>
                                <span className='text-[20px] mr-2'>Size:</span>
                                <div>
                                    <Button title={`XS`} className={`!py-[10px] !px-[10px] `} />
                                </div>
                                <div>
                                    <Button title={`S`} className={`!py-[10px] !px-[10px] `} />
                                </div>
                                <div>
                                    <Button title={`M`} className={`!py-[10px] !px-[10px] `} />
                                </div>
                                <div>
                                    <Button title={`L`} className={`!py-[10px] !px-[10px] `} />
                                </div>
                                <div>
                                    <Button title={`XL`} className={`!py-[10px] !px-[10px] `} />
                                </div>
                            </div   >
                            {/* add to cart button */}
                            <div className='w-[160px]   cursor-pointerinter  h-[44px] bg-[rgba(0,0,0,0.1)] flex items-center   mt-10' >
                                <div className='w-[40px] h-[44px]  border-r border-black ' >
                                    <p className='w-full h-full  flex items-center justify-center ' >-</p>
                                </div>
                                <div className='w-[80px] h-[44px] flex items-center justify-center ' >
                                    <p className='flex items-center justify-center text-black ' >2</p>


                                </div  >
                                <div className='w-[40px] h-[44px] border-l border-black ' >
                                    <p className='w-full h-full flex items-center justify-center ' >+</p>
                                </div>
                            </div>
                            {/* deliebery box */}

                            {/* Delivery box */}
                            <div className='mt-8 max-w-[400px] border border-gray-500 rounded divide-y divide-gray-500'>
                                <div className='flex items-center gap-4 p-4'>
                                    <FiTruck className='text-[32px] shrink-0' />
                                    <div>
                                        <h3 className='font-medium'>Free Delivery</h3>
                                        <p className='text-[12px] underline'>
                                            Enter your postal code for Delivery Availability
                                        </p>
                                    </div>
                                </div>

                                <div className='flex items-center gap-4 p-4'>
                                    <FiRefreshCw className='text-[32px] shrink-0' />
                                    <div>
                                        <h3 className='font-medium'>Return Delivery</h3>
                                        <p className='text-[12px]'>
                                            Free 30 Days Delivery Returns. <span className='underline'>Details</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Flex>

                    {/* card start */}
                    <div>
                        <SubHeading text={`Related Item`} className={`my-6`} />
                        <Flex className={`flex-wrap items-center justify-between`} >
                            <Card />
                            <Card />
                            <Card />
                            <Card />
                        </Flex>
                    </div>
                    {/* card end */}
                </Container>
            </section>
        </>
    )
}

export default ProductPage