import React from 'react'

function SkillsCard({img,text ,properties}) {
  console.log('skilcard')
  return (
       <div className=' skiledCard bg-gradient-to-r from-[#1F1A34FF] to-[#3A3063FF] pt-3 w-[90%] sm:w-[100%]  mx-auto overflow-hidden  rounded-md  pb-3 text-[#CFD1E7FF] text-center '>
   <img className={`   object-contain ${properties} mx-auto w-[70%] h-[85px] md:h-[100px] lg:h-[120px]  `} src={img} alt="" />
       <p className='[white-space:nowrap]  text-md lg:text-lg'>{text}</p>
         </div>
  )
}

export default React.memo(SkillsCard)
