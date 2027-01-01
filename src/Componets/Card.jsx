import React from 'react'
import Image from './Image'
import card1 from '../assets/card1.png'
import { CiHeart } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Flex from './Flex';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AddToCart } from '../Slices/AddToCartSlice';

const Card = ({id,badge,image,sellprice,regularprice,title,rating}) => {
let dispatch=useDispatch()

//    let handleaddtocart
        let handleAddToCart = () => {
       dispatch(AddToCart({
            id,
            title,
            image,
            quanity: 1,
            price: sellprice
        }))
         }
    return (
      <>
             <div className=' w-[270px]  group  bg-[#F5F5F5] ' >
            <div className=' overflow-hidden rounded-[4px]  relative flex items-center justify-center w-[270px] h-[250px] ' >
                <Link to={`/productpage/${id}`} >
                  <Image src={image} />
                </Link>
              
                <p className='absolute top-4 left-4 bg-green-800 py-1 px-3 rounded-[4px] text-white text-xs ' >-40%</p>
                <li className=' absolute top-5 right-3 list-none bg-white w-[34px] h-[34px] rounded-full flex items-center justify-center' ><CiHeart className='text-base' /></li>
                <li className=' absolute top-15 right-3 list-none bg-white w-[40px] h-[40px] rounded-full flex items-center justify-center' ><FaRegEye className='text-base' /></li>

                <div   onClick={handleAddToCart} className='bg-black rounded-b cursor-pointer text-center text-white py-2 w-full absolute  group-hover:bottom-0  duration-300 -bottom-[50px] left-0' ><p className='text-[16px] text-white font-medium text-center' >Add to Cart</p></div>


            </div>
            <div className='-[270px] ' >
                <div>
                    <Link to={`/productpage/${id}`} >
                      <h3 className=' text-black text-base font-medium' >{title}</h3>
                    </Link>
                  
                    <p className=' text-green-800 text-base font-medium' >${regularprice} <del className='text-green-800'><span className='text-black' >${sellprice}</span></del> </p>

                    <Flex className={`items-center gap-3 `} >
                        <ul className='text-yellow-500 flex items-center justify-start list-none text-sm gap-2 ' >
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li className='text-black text-[14px] text-xs font-normal ' ><FaStar /></li>

                        </ul>
                        <p>({rating})</p>
                    </Flex>
                </div>
            </div>

        </div>
    
      
      </>
    )
}

export default Card