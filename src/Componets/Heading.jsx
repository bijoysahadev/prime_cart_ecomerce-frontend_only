import React from 'react'

const Heading = ({text,className}) => {
  return (
<h1 className={`text-[36px] text-start]   font-semibold leading-[48px] text-black ${className} `} >
   {text}
</h1>  )
}

export default Heading