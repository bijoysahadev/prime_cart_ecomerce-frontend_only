import React from 'react'

const SubHeading = ({text,className}) => {
  return (
    <div className={`  text-green-800 font-semibold text-[16px] ${className} `} >{text}</div>
  )
}

export default SubHeading