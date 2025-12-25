import React, { useState  } from 'react'
import { motion } from 'framer-motion'
import htmlicon from '../assets/html-B5UguBeb.webp'
import cssicon from '../assets/css-DOzRUUdQ.webp'
import jsicon from '../assets/js-B6IAKzYP.webp'
import reacticon from '../assets/react-CndrwIJw.webp'
import tailwindicon from '../assets/tailwind-Mu6yKQrY.webp'
import viteicon from '../assets/vite-C10iM80x.webp'
import bootstrapicon from '../assets/bootstrab-B9lD-jwe.webp'
import typescripticon from '../assets/type-CFv5qeQB.webp'
import SkillsCard from './SkillsCard'
import swipericon from '../assets/swiper-DVIY8K-0.webp'
import framericon from '../assets/framer--QYZ6PQv.webp'
import useVisbleSkills from './useVisbleSkills'
import firebase from '../assets/WhatsApp Image 2025-12-25 at 11.37.59 PM.jpeg'

function Tech() {
     
     const count=useVisbleSkills()
     const [showall,setshowall]=useState(false)
    const visibleskills = React.useMemo(() => {
  return showall ? skills : skills.slice(0, count)
}, [showall, count])
  return (
    <>
       <div className={` skils grid grid-cols-2 xl:grid-cols-5 sm:grid-cols-4 place-content-center gap-y-[30px] gap-x-[20px] sm:gap-[20px] md:gap-[30px] md:gap-x-[40px] lg:gap-[37px] xl:gap-y-[50px] xl:gap-x-[40px] mx-auto w-[88%] max-w-[320px] sm:max-w-[600px] md:max-w-[750px]  xl:max-w-[1200px] md:w-[80%] lg:w-[80%] xl:w-[76%] mt-24`}>
 {visibleskills.map(item=>(
  <div key={item.id} className=' '>
    <SkillsCard  properties={item.properties} img={item.icon} text={item.title}/>
  </div>
 ))}
 
    </div>
    {count < skills.length&&(
      <div className='text-center mt-10'>
         <button className='  text-white text-lg sm:text-xl' onClick={()=>setshowall(!showall)}>{showall?'Show Less':'Show More'}</button>
     </div> )}
    
     
    
    </>
  )
}

export default Tech
const skills=[
  {
    id:1,
    title:'HTML',
    icon:htmlicon ,
    properties:''
  },
    { id:2,
    title:'CSS',
    icon: cssicon,
    properties:'scale-[1.3] -translate-y-[9px]'
  },
    { id:3,
    title:'JavaScript',
    icon: jsicon,
    properties:''
  },
    { id:4,
    title:'React',
    icon:reacticon ,
    properties:'scale-[0.9]'
  },
    { id:5,
    title:'Tailwind CSS',
    icon:tailwindicon ,
    properties:''
  },
    { id:6,
    title:'Vite',
    icon: viteicon,
    properties:'scale-[.8] object-cover'
  },
    { id:7,
    title:'TypeScript',
    icon: typescripticon,
    properties:'scale-[1.9] translate-y-[14%] translate-x-[10%]'
  },
    { id:8,
    title:'Bootstrap',
    icon: bootstrapicon,
    properties:'scale-[.9]'
  },
    { id:9,
    title:'Swiper',
    icon: swipericon,
    properties:'scale-[.7]'
  },
    { id:10,
    title:'Framer Motion',
    icon: framericon,
    properties:'scale-[1.7]'
  },
    { id:11,
    title:'Firebase',
    icon: firebase,
    properties:'scale-[1]'
  },
]