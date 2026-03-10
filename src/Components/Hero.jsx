import React from 'react'
import logo from '../assets/logo.jpeg';
const Hero = () => {
  return (
    <section className='bg-gray-900 p-10 min-h-[70vh]'>
    <div className='grid grid-cols-2 gap-2 '>
      <div className='flex flex-col'>
      <p className='text-red-600 text-bold text-4xl text-left p-4 mb-5'> Hello,<br/> I'm Sonali Ravichandran</p>
      <p className='text-white text-2xl mb-4'>Aspiring Software Developer </p>
      <p className='text-white text-xl mt-4'>Aspiring software developer passionate about building user-friendly applications and learning modern technologies to solve real-world problems.</p>
      </div>
      <div className='flex justify-center item-center p-10'>
      <img src={logo} alt="Logo" className="w-48 rounded-full object-cover" />
      </div>
    </div>
    </section>
  )
}

export default Hero