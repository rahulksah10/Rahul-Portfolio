import React, { useEffect, useState } from 'react'
import theme_pattern from '../../assets/theme_pattern.svg'
import Services_Data from '../../assets/services_data'

const Skills = () => {
  const [loading, setLoading] = useState(true)
  const [hoverIndex, setHoverIndex] = useState(null)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 900)
  }, [])

  // 🦴 Skeleton loader
  if (loading) {
    return (
      <div className='flex flex-col items-center gap-8 mt-20 px-6'>
        <div className='relative flex flex-col items-center'>
          <h1 className='text-4xl sm:text-6xl md:text-7xl font-medium animate-pulse h-16 sm:h-20 w-60 sm:w-80 md:w-96 rounded-full bg-slate-500'></h1>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl animate-pulse'>
          {Services_Data.map((_, index) => (
            <div
              key={index}
              className='flex flex-col items-center p-6 gap-4 border rounded-xl bg-slate-800 w-full'
            >
              <div className='h-12 w-12 bg-slate-600 rounded-full'></div>
              <h2 className='h-6 w-24 bg-slate-500 rounded-full'></h2>
              <p className='h-4 w-32 bg-slate-600 rounded-full'></p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 🌟 Main Section
  return (
    <div
      id='skills'
      className='flex flex-col justify-center  lg:min-h-screen items-center gap-16 lg:gap-20 mx-auto my-20  lg:my-0   lg:pb-4 p-6'
    >
      {/* Title */}
      <div className='relative text-center'>
        <h1 className='text-5xl md:text-6xl lg:text-7xl font-medium'>My Skills</h1>
        <img
          className='absolute right-1 bottom-0 -z-1 h-6 md:h-8 lg:h-10'
          src={theme_pattern}
          alt='pattern'
        />
       
      </div>

      {/* Skills Grid */}
      <div className='grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-7xl'>
        {Services_Data.map((service, index) => (
          <div
            key={index}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
            className='relative flex flex-col items-start p-6 gap-3 border rounded-xl overflow-hidden transition-all duration-500 hover:border-[#ff00ff]'
            style={{
              transform: hoverIndex === index ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            {/* Gradient Overlay */}
            <div
              className='absolute inset-0 transition-transform duration-500 ease-in-out'
              style={{
                background: `linear-gradient(to top, ${service.s_bg}, transparent)`,
                transform: hoverIndex === index
                  ? 'translateY(0%)'
                  : 'translateY(100%)',
              }}
            ></div>

            {/* Card Content */}
            <div className='relative z-10'>
              <img
                src={service.s_img}
                alt='skills_logo'
                className='h-12 w-12 mb-2'
              />
              <h2 className='text-xl font-medium'>{service.s_name}</h2>
              <h3 className='text-gray-300 text-sm'>{service.s_desc}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
