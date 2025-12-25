// App.jsx
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Background from './components/Background'
import Header from './components/header'
import Layout from './components/Layout'
import Portfolioshowcase from './components/Portfolioshowcase'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Tech from './components/Tech'
import ProjectDetails from './components/ProjectDetails'

function App() {
  return (
    <div className=''>
      <Background />
      <Header />
      <div className='relative z-[1]'>
        <Routes>
          <Route path="/" element={<Layout />}>
          
            <Route path="" element={<Portfolioshowcase />}>
              <Route index element={<Projects />} />
              <Route path="projects" element={<Projects />} />
              <Route path="certificate" element={<Certificates />} />
              <Route path="tech" element={<Tech />} />
            </Route>
          </Route>
          <Route path='/projects/:id' element={<ProjectDetails/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App