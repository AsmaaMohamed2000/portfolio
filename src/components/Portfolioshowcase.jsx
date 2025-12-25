
import React from 'react'
import useVariant from './useVariant'
import { motion } from 'framer-motion'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa'
import { FiAward, FiLayers } from 'react-icons/fi'
import { Outlet} from 'react-router-dom'
import Button4 from './Button4'

function Portfolioshowcase() {
  console.log('port')
  const { itemvariants, containervariant } = useVariant()


  return (
    <div id='portfolio' name='portfolio' className="pt-[160px]  xl:max-w-[1200px]  mx-auto">
      <motion.div
        variants={containervariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: .4, once: true }}
      >
        <motion.h2 className=' text-center text-3xl sm:text-4xl xl:text-5xl ' variants={itemvariants}>
       <p className='inline-block bg-gradient-to-r from-[#A195F5F6] to-[#1D7093DB] text-transparent bg-clip-text '>Portfolio Showcase</p>
       
         
        </motion.h2>

        <motion.p className='w-[80%] mx-auto sm:w-[60%]  md:w-[50%] text-center mt-5 text-[13px] xl:mt-7 sm:text-md lg:text-lg xl:text-xl text-[#CAC8CDFF]/80' variants={itemvariants}>
          Explore my work through projects, certificates and skills. Each section represents a milestone in my continuous learning path.
        </motion.p>

        <motion.div className='w-[90%] xl:w-[80%]  mx-auto mt-14 lg:mt-20 flex   gap-3 sm:gap-[30px]' variants={itemvariants}>
          <Button4 to='projects' variants={itemvariants} title='Projects' icon={[<FaAngleLeft key="left"/>, <FaAngleRight key="right"/>]} />
          <Button4 to='certificate' variants={itemvariants} title='Certificates' icon={<FiAward/>} />
          <Button4 to='tech' variants={itemvariants} title='Tech Stack' icon={<FiLayers/>} />
        </motion.div>

        <motion.div variants={itemvariants} className='mt-8  ' >
          <Outlet />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Portfolioshowcase