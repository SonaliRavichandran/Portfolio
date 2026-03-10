import React from 'react'

const Contact = () => {
  return (
    <section className='text-center px-8 py-8 '>
      <h2 className='text-center text-green-700  mb-5 font-bold text-5xl'>Contact Me</h2>
      <p className='text-gray-500 text-2xl hover:bg-rose-200'>sonaliravichandran63@gmail.com</p>
      <div className='flex items-center justify-center gap-4 text-2xl mt-7 '> 
        <a href='https://github.com/SonaliRavichandran' target='_blank' className='text-gray-500 hover:bg-slate-200 p-5 rounded-md'>Github</a>
        <a href='https://www.linkedin.com/in/sonaravichandran/' target='_blank' className='text-gray-500 hover:bg-slate-200 p-5 rounded-md'>LinkedIn</a>
      </div>
    </section>
  )
}

export default Contact