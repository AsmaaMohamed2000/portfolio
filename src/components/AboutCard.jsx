import React from 'react'
import { motion } from 'framer-motion';
import {  FiArrowUpRight } from "react-icons/fi";
function AboutCard({icons,p1,p2,count ,iconfont , variants}) {
  console.log('aboutcard')
  return (
    <motion.a variants={variants} className=' aboutcard  bg-[#5959BDFF]/10 w-[90%] sm:w-[45%] md:w-[90%] lg:w-[86%] md:mx-auto rounded-2xl lg:rounded-3xl px-[14px] lg:px-[20px] py-[10px] lg:py-[16px]'>
       <div className='flex justify-between'>
        <span className={`bg-gradient-to-r from-[#2B1F7969] to-[#25336B6E] ${iconfont} flex gap-1 justify-center items-center text-[#F4EDF9FF]  rounded-full text-sm sm:text-[13px] md:text-sm lg:text-md xl:text-xl w-[34px] h-[34px] sm:w-[27px] sm:h-[27px] md:w-[31px] md:h-[31px] lg:w-[37px] lg:h-[37px] xl:h-[47px]  xl:w-[47px] `}>
         <span className=' '>{icons[0]}</span>
          <span className=' -ml-2 '> {icons[1]}</span>
       </span>
       <span className='mt-2 text-[#D9D6DCFF] text-lg md:text-xl lg:text-2xl xl:text-3xl'>{count}</span>
       </div>
     <div className='flex justify-between'>
        <div>
              <p className='lg:mt-4 md:mt-2 mt-1 text-[#E4E1E7FF]/90 text-md md:text-lg lg:text-xl '>{p1}</p>
       <p className='lg:mt-1 text-[#D7D4DAFF]/70 text-sm lg:text-md xl:text-lg'>{p2}</p>
      
        </div>
      <span className='text-[#D7D2DBFF]/70 text-lg md:text-xl lg:text-2xl xl:text-3xl self-end'>< FiArrowUpRight/></span>
     </div>
        </motion.a>
  )
}

export default AboutCard
