import React from 'react'

const Features = () => {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16' id='about'>
      {/*heading*/}
      <div className='flex items-center justify-center'>
        <p className='text-center font-bold text-5xl py-2'>How can we help your business?</p>
      </div>
      <div className='flex items-center justify-center'>
        <p className='text-center text-2xl py-2'>When you resell besnik, you build trust and increase profits</p>
      </div>
      
      {/*feature */}
      <div className='flex justify-center space-x-10 pt-20'>
        {/* First Feature */}
        <div className='text-center'>
          <div className='w-32 h-32 rounded-full bg-gradient-to-br from-cyan-100 to-purple-300 flex items-center justify-center mx-auto mb-6'>
            <p className='text-6xl'>🔍</p>
          </div>
          <p className='font-bold text-3xl py-1'>Find out what you need</p>
          <p className='text-center'>We present you a proposal and discuss nitty-gritty like</p>
        </div>
        
        {/* Second Feature */}
        <div className='text-center'>
          <div className='w-32 h-32 rounded-full bg-gradient-to-br from-purple-200 to-orange-200 flex items-center justify-center mx-auto mb-6'>
            <p className='text-6xl'>⚙️</p>
          </div>
          <p className='font-bold text-3xl py-1'>Work out the details</p>
          <p className='text-center'>Communication protocols apart from the engagement models</p>
        </div>
        
        {/* Third Feature */}
        <div className='text-center'>
          <div className='w-32 h-32 rounded-full bg-gradient-to-br from-cyan-100 to-yellow-200 flex items-center justify-center mx-auto mb-6'>
            <p className='text-6xl'>🚀</p>
          </div>
          <p className='font-bold text-3xl py-1'>We get to work fast</p>
          <p className='text-center'>Protocols apart from engage models, price billing</p>
        </div>
      </div>
      
      {/*button*/}
        <button className='flex justify-center mx-auto w-44 h-14 rounded-2xl items-center py-2 mt-10 bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 active:scale-95'>
            <p p className='text-center text-md'>Become a Partner</p>
        </button>


    </section>
  )
}

export default Features