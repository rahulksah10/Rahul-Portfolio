import React, { useEffect, useState } from 'react'
import profile_img from '../assets/profile_img.jpg'
import IMG_3940 from '../assets/IMG_3940.jpg'
import resumeFile from '../assets/resume.pdf' // ✅ import your resume
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 900)
  }, [])

  // 🦴 Skeleton Loader
  if (loading) {
    return (
      <div className='flex flex-col items-center space-y-8 animate-pulse pt-20 pb-40 px-6'>
        <div className='h-40 w-40 sm:h-56 sm:w-56 md:h-60 md:w-60 rounded-full bg-slate-700'></div>
        <h1 className='w-full sm:w-[75%] h-12 sm:h-16 md:h-20 bg-slate-700 rounded-full'></h1>
        <p className='w-full sm:w-[75%] h-8 bg-slate-700 rounded-full'></p>
        <div className='flex flex-col sm:flex-row gap-4 sm:space-x-6 w-full sm:w-auto'>
          <div className='bg-slate-700 h-12 sm:h-14 w-full sm:w-44 rounded-full'></div>
          <div className='bg-slate-700 h-12 sm:h-14 w-full sm:w-44 rounded-full'></div>
        </div>
      </div>
    )
  }

  // 🌟 Main Hero Section
  return (
    <div
      id='home'
      className='flex flex-col items-center text-center h-fit  lg:min-h-screen pt-8 md:pt-20  px-8 sm:px-10 lg:px-16 space-y-8  lg:space-y-10 overflow-hidden'
    >
      {/* Profile Image */}
      <img
        className='h-40 w-40 sm:h-56 sm:w-56 md:h-60 md:w-60 rounded-full object-cover hover:scale-105 duration-500 border border-gray-700'
        src={IMG_3940}
        alt='profile'
      />

      {/* Heading */}
      <h1 className='md:w-[65%] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight'>
        <span className='bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] bg-clip-text text-transparent'>
          I'm Rahul Kumar Sah,
        </span>{' '}
        frontend developer based in India
      </h1>

      {/* Description */}
      <p className='text-base sm:text-lg md:text-xl font-light text-gray-300 w-full sm:w-[85%] md:w-[65%]'>
        I’m a Frontend Developer based in Bengaluru, India, with 3 months of hands-on experience at StamperHR,
        where I contributed to building and enhancing user-friendly web applications.
      </p>

      {/* Buttons */}
      <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4'>
        {/* Contact Button */}
        <AnchorLink offset={50} href='#contact'> <div className='bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] rounded-full px-8 py-4 sm:px-10 sm:py-5 text-lg sm:text-xl font-medium cursor-pointer hover:scale-105 duration-300'>
          Connect with me
        </div>
        </AnchorLink>

        {/* Resume Download Button */}
        
        <a
          href={resumeFile}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-8 py-4 sm:px-10 sm:py-5 text-lg sm:text-xl font-medium border border-white text-white 
            hover:scale-105  relative overflow-hidden group bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)]  cursor-pointer border-none duration-300  "
        >
          My Resume
          
        </a>

      </div>
    </div>
  )
}

export default Hero
