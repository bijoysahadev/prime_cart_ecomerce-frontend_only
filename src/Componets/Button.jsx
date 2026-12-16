import React from 'react'

const Button = ({className,title}) => {
  return (
   <button className={`bg-green-800 py-[16px] px-[48px] text-white hover:bg-green-600 ${className} `} >{title}</button>
  )
}

export default Button