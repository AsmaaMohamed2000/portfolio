import React, { useCallback, useEffect, useState } from 'react'

import { FiMenu, FiX } from "react-icons/fi";
import logo from '../assets/layers_7270210-B6c_AgOC.webp'
import { Link } from 'react-scroll';
function Header() {
  console.log('header')
    const [toggeled,settoggeled]=useState(false)
    const [scrl,setScrl]=useState(false)
    const handleToggle=()=>{
      settoggeled(!toggeled)
       
    }
     const handleScroll = useCallback(() => {
  const shouldBeScrolled = window.scrollY >= 80
  setScrl(prev => (prev === shouldBeScrolled ? prev : shouldBeScrolled))
}, [])
    useEffect(()=>{
   
window.addEventListener('scroll',handleScroll,{ passive: true })
return ()=> window.removeEventListener('scroll',handleScroll)
    },[handleScroll])
  return (
<>
      
       <ul className={`header sm:hidden flex flex-col items-center py-[40px] px-[100px] rounded-xl backdrop-blur-lg bg-[#37067068]/10 fixed z-[5] top-[100px] ${toggeled?'left-1/2 -translate-x-1/2 opacity-100 ':'-left-[100%] opacity-0'} transition-all ease-in-out duration-500   text-[#DCD3E8FF] gap-[12px]`}>
        <li><Link smooth={true} spy={true} duration={600} offset={-50}  to='home' >Home</Link></li>
          <li><Link smooth={true} spy={true} duration={600} offset={-50}  to='about' >About</Link></li>
            <li><Link smooth={true} spy={true} duration={600} offset={-50} to='portfolio'>Portofolio</Link></li>
              <li><Link smooth={true} spy={true} duration={600} offset={-50} to='contact'>Contact</Link></li>
  
    </ul>

    
    <div className={`${scrl?' bg-gradient-to-r from-[#2123AB52] via-[#0F795B33] to-[#3C0B705A]':'bg-transparent'} backdrop-blur-xl  fixed z-[5] lg:px-[100px] px-[20px] sm:px-[40px]  py-[20px]   xl:pe-[100px] flex justify-between items-center top-0 left-0 right-0`}> 
    <a className=' ms-[7px] lg:ms-0  flex w-[50px] h-[50px]    lg:w-[70px] lg:h-[70px]  overflow-hidden' href=""><img className='w-full h-full' src={logo} alt="" /></a>
    <ul className='header   hidden  sm:flex lg:gap-[40px] md:gap-[30px] gap-[20px]  xl:pe-[80px] lg:pe-[10px]  lg:text-lg xl:text-xl md:text-[15px] text-[14px]    text-[#CED7E9FF] text-xl flex-1 justify-end'>
            <li><Link smooth={true} spy={true} duration={600} offset={-50}  to='home' >Home</Link></li>
          <li><Link smooth={true} spy={true} duration={600} offset={-50}  to='about' >About</Link></li>
            <li><Link smooth={true} spy={true} duration={600} offset={-50} to='portfolio'>Portofolio</Link></li>
              <li><Link smooth={true} spy={true} duration={600} offset={-50} to='contact'>Contact</Link></li>
  
    </ul>
    <button onClick={handleToggle} className='flex sm:hidden text-white text-2xl'>{toggeled?<FiX/>:<FiMenu/>}</button>
    </div>
  </>
  )
}

export default React.memo(Header)
