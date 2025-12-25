import React from 'react'
import { motion } from 'framer-motion'
function LightBlob({top,left ,colorShadow ,bg}) {
  return (
    <motion.div animate={{x:[0,40,0,-40,0] ,y:[0,-40,0,40,0]}} transition={{duration:3,delay:Math.random*5,repeat:Infinity,ease: "easeInOut"}} style={{boxShadow:`1px 1px 90px 30px ${colorShadow}`}} className={`   filter lg:blur-[70px] sm:blur-[50px] blur-[30px] absolute z-0 ${top} ${left} rounded-full h-[40px] w-[40px] sm:h-[60px] sm:w-[60px] lg:h-[100px] lg:w-[100px] ${bg}`}>
      
    </motion.div>
  )
}

export default LightBlob
