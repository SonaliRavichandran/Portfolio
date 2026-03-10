import React from 'react'

const Projects = () => {
  return (
   <section className='px-10 py-20 bg-gray-900'>
    <h2 className='py-6 font-bold mb-4 text-center text-4xl text-yellow-400'>Projects</h2>
    <div className='grid  md:grid-cols-2 gap-7'>

      <div className='bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-orange-300 text-gray-800 hover:text-white'>
        <h3 className='text-green-900 text-3xl mb-3'>AI Financial Assistant</h3>
        <p className='text-black text-xl'>An AI-powered web application that analyzes personal transaction data to track spending, detect unusual expenses, and predict future financial trends. Built with React.js, Flask, Pandas, and Scikit-learn, the system provides interactive charts and intelligent budgeting recommendations from uploaded CSV financial data.</p>
      </div>

      <div className=' bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-orange-300 text-gray-800 hover:text-white'>
        <h3 className='text-green-900 text-3xl mb-3'>Trip Management System</h3>
        <p className='text-black text-xl'>A web-based application designed to simplify travel planning and management by allowing users to organize trips, manage bookings, and track travel details in one place. The system provides features for itinerary management, trip scheduling, and easy access to travel information through an intuitive interface</p>
      </div>

      <div className=' bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-orange-300 text-gray-800 hover:text-white'>
        <h3 className='text-green-900 text-3xl mb-3'>Concert Booking Website</h3>
        <p className='text-black text-xl '>A web-based platform that allows users to browse upcoming concerts, check event details, and book tickets online. The system provides an easy-to-use interface for selecting seats, managing bookings, and viewing event schedules, making concert ticket purchasing convenient and efficient.</p>
      </div>
   

    <div className='bg-gray-200 p-6 rounded-xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:bg-orange-300 text-gray-800 hover:text-white'>
        <h3 className='text-green-900 text-3xl mb-3'>TrackMyFunds</h3>
        <p className='text-black text-xl'>An Android application developed in Java using Android Studio that helps users track income, expenses, and savings in one place. The app allows users to record financial transactions, monitor spending patterns, and manage their budget through a simple and user-friendly mobile interface.</p>
      </div>

     </div>
   </section>
  )
}

export default Projects