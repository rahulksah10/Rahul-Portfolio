import React, { useEffect, useState } from 'react'
import theme_pattern from '../../assets/theme_pattern.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {



    // skeleton of contact

    const [loading, setLoading] = useState(true);


    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 900)
    }, [])

    if (loading) {
        return (

            <div className='flex flex-col mx-auto   my-20 pb-12 max-w-7xl justify-center gap-4  '>
                <div className='flex  justify-between items-center'>
                    <div className=' flex flex-col  gap-4'>
                        <div className='relative w-1/8  '>
                            <h1 className=' h-16 w-48 bg-gray-600 rounded-full   animate-pulse ' ></h1>
                        </div>
                        <p className='  h-12 w-124 bg-gray-600 rounded-full   animate-pulse'></p>
                    </div>
                    <div className='flex gap-4 w-1/3 h-fit  '>
                        <div className='  h-16 w-72 bg-gray-600 rounded-full   animate-pulse'>
                            
                        </div>
                        <button className=' h-16 w-48 bg-gray-600 rounded-full   animate-pulse'></button>
                    </div>
                </div>

                <div className='bg-gray-600 flex justify-center h-[2px]'>

                </div>
                <div className='flex justify-between '>
                    <div className=' h-8 w-96 bg-gray-600 rounded-full   animate-pulse'>
                        <p></p>
                    </div>
                    <div className='flex gap-6 '>
                        <span className='h-8 w-32 bg-gray-600 rounded-full   animate-pulse'  ></span>
                        <span className='h-8 w-32 bg-gray-600 rounded-full   animate-pulse'  ></span>
                        <span className='h-8 w-32 bg-gray-600 rounded-full   animate-pulse'  ></span>
                    </div>
                </div>
            </div>

        )
    }




    return (
        <div className='flex flex-col mx-auto px-6 lg:px-0 overflow-hidden    my-20 pb-12 md:max-w-7xl  gap-4  '>
            <div className='flex flex-col mx-auto md:mx-px   md:flex-row  md:justify-between md:items-center gap-4 md:gap-0'>
                <div className=' flex flex-col  mx-auto md:mx-px   gap-4'>
                    <div className='relative md:w-1/8 '>
                        <h1 className=' text-3xl md:text-5xl font-medium ' >𝓡ahul</h1>
                        <img className='hidden md:block absolute -right-12 bottom-1 md:bottom-0 -z-1 h-4  md:h-5 lg:9 ' src={theme_pattern} alt="" />
                    </div>
                    <p className=' text-sm w-[340px] md:w-2/3'>I’m a Frontend Developer based in Bengaluru, India, hands-on experience  to building web applications.</p>
                </div>
                <div className='flex flex-col lg:flex-row   gap-4 md:w-2/3 lg:w-1/3 h-fit  '>
                    <div className=' flex  md:mx-auto w-[280px] lg:w-fit md:h-fit focus:border bg-[#1d1d28] px-3 md:py-1 rounded-full'>
                        <img className=' mt-2 ' src={user_icon} alt="" />
                        <input type="email" placeholder='Enter your email' className=' rounded-full outline-none bg-[#1d1d28]  px-4 py-4' />
                    </div>
                    <button className='hidden lg:block bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] rounded-full md:mx-auto w-[280px] md:w-fit md:px-6 text-xl font-medium cursor-pointer hover:scale-105  duration-300'>subscribe</button>
                </div>
            </div>

            <div className='bg-white/80 flex justify-center  h-[2px]'>

            </div>
            <div className='grid  md:grid-cols-2 mx-auto md:mx-px  md:justify-between gap-2 md:gap-0   '>
                <div>
                    <p>© 2025 Rahul Kumar Sah. All rights reserved.</p>
                </div>
                <div className='grid grid-cols-2 md:grid-cols-3   '>
                    
                    <span><a href="#">Term of Services</a></span>
                    <span><a href="#">Privacy Policy</a></span>
                    <span className='hidden sm:block' ><a href="#">Connect with me</a></span>
                </div>
            </div>
        </div>
    )
}

export default Footer
