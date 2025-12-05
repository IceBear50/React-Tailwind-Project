import React from 'react'
import scheduleImage from "../assets/stats.webp"
import { FaArrowRight } from "react-icons/fa";


const Schedule = () => {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16 md:py-24'>
        
        <div className='flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24'>
        {/* left section */}
        <div className='md:w-1/2 w-full'>
            <img src ={scheduleImage} alt="schedule image" className='w-full h-auto'/>
        </div>
        
        {/* right section */}
        <div className='md:w-1/2 w-full'>
            <p className='text-orange-500 font-semibold'>SCHEDULE</p>
            <h2 className='text-3xl md:text-4xl font-bold text-neutral-900 mb-6'>Streamline your business
                <br />
                with Smart Scheduling Solutions
            </h2>

            <p className='text-gray-600 mb-6'>
                Take control of your time and boost productivity with our intelligent scheduling system.
                Automate appointments, manage team availability, and deliver exceptional customer experiences
                through seamless calendar managenent.
            </p>

            <a className='font-semibold text-blue-500 flex items-center gap-2 hover:gap-4 transition-all' href='#'>
            Explore scheduling features
            <FaArrowRight className='size-6'/>
            </a>
            
        </div>
        </div>
        
    </section>
  )
}

export default Schedule
