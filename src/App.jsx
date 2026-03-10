import { useState } from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import Footer from './Components/Footer'


import {Routes, Route} from "react-router-dom"
import Certification from './Components/Certification'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='bg-gray-900 p-5'>

      <Navbar />

      <Routes >
        <Route path="/" element={<Hero />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/certification" element={<Certification/>}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </div>

  )
}

export default App
