import React from 'react'

const Skills = () => {
  return (
    <section  className="px-10 py-20 bg-gray-900 p-10 min-h-[70vh]">

      <h2 className="text-yellow-400 text-3xl font-bold text-center mb-10 ">
        Technical Expertise
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-gray-200 p-3 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-pink-300 text-gray-800 hover:text-white">
          <h3 className="text-green-900 text-3xl">
            Frontend
          </h3>
          <ul className='text-black text-xl p-3 text-center'>
            <li>HTML</li>
            <li>CSS</li>
            <li>TailwindCSS</li>
            <li>JS</li>
            <li>React-Js</li>
          </ul>
        </div>

        <div className="bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-pink-300 text-gray-800 hover:text-white ">
          <h3 className="text-green-900 text-3xl">
            Backend
          </h3>
          <ul className='text-black text-xl p-3 text-center '>
            <li>Java</li>
            <li>Hibernate</li>
            <li>Basics of Python</li></ul>
        </div>

        <div className="bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-pink-300 text-gray-800 hover:text-white">
          <h3 className="text-green-900 text-3xl">
           Database
          </h3>
          <ul className='text-black text-xl p-3 text-center'>
            <li>SQl</li>
          </ul>
        </div>
        <div className="bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-pink-300 text-gray-800 hover:text-white">
          <h3 className="text-green-900 text-3xl">
           Tools
          </h3>
          <ul className='text-black text-xl p-3 text-center'>
            <li>VS Code</li>
            <li>Github</li>
          </ul>
        </div>

      </div>
    </section>
    )
}

export default Skills