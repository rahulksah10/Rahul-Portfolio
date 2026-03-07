import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Skills from './Components/Skills/Skills'
import Project from './Components/Projects/Project'
import Design from './Components/Projects/Design'
import Contact from './Components/Contact/Contact'
import Footer from './Components/footer/Footer'
import Contact2 from './Components/Contact/Contact2'
const App = () => {
  return (
    <div >
      <Navbar />
      <Hero />
      <Skills />
      <Project />
      <Design />
      <Contact/>
      
      <Footer />
    </div>
  )
}

export default App
