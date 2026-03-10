import React from 'react'

const Certification = () => {
  return (
     <section className='px-10 py-20 bg-gray-900 '>
    <h2 className='py-6 font-bold mb-4 text-center text-4xl text-yellow-400'>Certification</h2>
    <div className='flex flex-col gap-6'>

      <div className=' bg-gray-200 p-3 rounded-lg w-1/3 self-start transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-violet-300 text-gray-800 hover:text-white"'>
        <h3 className='text-green-900 text-3xl mb-3'>Java Full Stack Development</h3>
        <p className='text-black text-xl'>Jspider, Bangalore - India</p>
      </div>
        <div className='bg-gray-200 p-3 rounded-xl w-1/3 self-end transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-violet-300 text-gray-800 hover:text-white"'>
        <h3 className='text-green-900 text-3xl mb-3'>Machine Learning(Online)</h3>
        <p className='text-black text-xl'>LinkedIn Learning</p>
      </div>


      <div className=' bg-gray-200 p-3 rounded-xl w-1/3 self-start transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-violet-300 text-gray-800 hover:text-white"'>
        <h3 className='text-green-900 text-3xl mb-3'>Java Programming (Online)</h3>
        <p className='text-black text-xl'>AIRobotica Bangalore -India</p>
      </div>

      <div className=' bg-gray-200 p-3 rounded-xl w-1/3 self-end transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-violet-300 text-gray-800 hover:text-white"'>
        <h3 className='text-green-900 text-3xl mb-3'>Overview Concept of Web Technology</h3>
        <p className='text-black text-xl '>Appin Technologies Coimbatore-India</p>
      </div>

     </div>
   </section>
  )
}

export default Certification