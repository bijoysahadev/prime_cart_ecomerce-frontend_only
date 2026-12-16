import React from 'react'

const Button = ({className,title,icon,onclick}) => {
  return (
   <button  onClick={onclick} className={`bg-green-800 py-[16px] px-[48px] text-white hover:bg-green-600 ${className} `} >{title}{icon}</button>
  )
}

export default Button