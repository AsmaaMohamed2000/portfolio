import React from 'react'
import Home from './Home'
import About from './About'
// import Portfolioshowcase from './Portfolioshowcase'
import { Outlet } from 'react-router-dom'
import Contact from './Contact'
function Layout() {
  console.log('lay')
  return (
    <>
     <Home/>
     <About/>
     <Outlet/>
     {/* <Portfolioshowcase/> */}
     <Contact/>
    </>
  )
}

export default Layout
