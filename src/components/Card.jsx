import React from 'react'
import { FiExternalLink } from "react-icons/fi";
import { MdOutlineReadMore } from "react-icons/md";

function Card({p,img,title ,to ,id}) {
  console.log('card')
  return (
    <div className='p-[20px] card rounded-xl xl:rounded-2xl bg-[#1F1A34FF] '>
      <div className='rounded-2xl overflow-hidden'>
        <img src={img} alt="" />
        <h2 className='mt-[15px] text-[#CDC7D1FF] text-lg lg:text-xl xl:text-2xl'>{title}</h2>
    <p className='mt-[8px] text-[#CDC7D1FF]/70 text-xs md:text-sm xl:text-md '>{p}</p>
    <div className='flex justify-between mt-[40px] items-center '>
<a className='xl:text-xl text-md flex gap-3 items-center text-[#909EF7FF]' target='_blanck' href={to}>Live Demo <FiExternalLink/></a>
<a className='xl:text-xl text-md flex xl:gap-3 gap-2 items-center bg-[#3A345BFF]/70 px-4 xl:px-5 py-2 rounded-3xl text-[#ECD6F9FF]' href={`projects/${id}`}>Details <MdOutlineReadMore/></a>
    </div>
      </div>
    </div>
  )
}

export default Card
