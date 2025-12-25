import React from 'react'
import { motion } from 'framer-motion'
import grocey from '../assets/grocefy.webp'
import pro2 from '../assets/pro2.webp'
import Card from './Card'
function Projects() {
    console.log('project')
  return (
   <div  className='grid  lg:grid-cols-3 sm:grid-cols-2 grid-cols-1  items-center gap-[20px] xl:gap-[30px] mx-auto w-[90%] mt-14'>
<Card id={1} to={'https://grocery-store-3b694.web.app/'} img={grocey} title='Grocery Store Website' p='Quick access to fresh daily products, smooth interactions powered by a clean UI, effortless shopping with intuitive navigation.....'/>
<Card id={2} to={'https://asmaamohamed2000.github.io/project4/'} img={pro2} title='HomeStyle Project' p='HomeStyle is a simple front-end e-commerce web application built with HTML, CSS, JavaScript, and Bootstrap......'/>
<Card img={grocey} title='Grocery Store Website' p='Quick access to fresh daily products, smooth interactions powered by a clean UI, effortless shopping with intuitive navigation..... '/>

</div>
  )
}

export default Projects
