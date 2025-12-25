// Button4.jsx
import React from 'react'
import { Link, useResolvedPath, useMatch } from 'react-router-dom'
import { motion } from 'framer-motion'

function Button4({ to, icon, title, variants }) {
  console.log('btn4')
  const resolved = useResolvedPath(to)
  const match = useMatch({ path: resolved.pathname, end: false })

  return (
    <motion.div variants={variants} className='flex-1'>
      <Link
        to={to}
        className={`block pointer-events-auto  text-center rounded-lg sm:rounded-2xl xl:rounded-3xl sm:py-[12px] py-[7px]  lg:py-[15px] lg:px-3 transition-transform
          ${match ? 'bg-[#B9C1E7FF]/25 text-white scale-[1.01]' : 'bg-[#D1CDE2FF]/10 text-[#D9CDE2FF]'}
        `}
      >
        <span className='flex w-fit text-sm sm:text-xl mx-auto sm:mb-1 lg:mb-2'>{icon}</span>
        <span className=' w-fit text-sm sm:text-lg lg:text-xl  mx-auto'>{title}</span>
      </Link>
    </motion.div>
  )
}

export default React.memo(Button4)