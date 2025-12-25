import React from 'react'
import { motion } from 'framer-motion'
import certificate1 from '../assets/certificate1-M_UW3oaS.webp'
function Certificates() {
     console.log('certificate')
  return (
      <div  className='grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1   mx-auto w-[90%] xl:w-[85%]  mt-14'>
      <div className=' bg-[#1F1A34FF] p-4 rounded certificate '>
<img src={certificate1} alt="" />

      </div>
     
    </div>
  )
}

export default Certificates
