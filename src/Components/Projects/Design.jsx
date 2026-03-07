import React, { useEffect, useState } from 'react'
import theme_pattern from '../../assets/theme_pattern.svg'
import project1 from '../../assets/project_1.svg'
import project2 from '../../assets/project_2.svg'
import project3 from '../../assets/project_3.svg'
import project4 from '../../assets/project_4.svg'
import project5 from '../../assets/project_5.svg'
import project6 from '../../assets/project_6.svg'

const Design = () => {
    const design_data = [
        {
            s_no: 1,
            img: project1
        },
        {
            s_no: 2,
            img: project2
        },
        {
            s_no: 3,
            img: project3
        },
        {
            s_no: 4,
            img: project4
        },
        {
            s_no: 5,
            img: project5
        },
        {
            s_no: 6,
            img: project6
        },
    ]
             

     const [loading, setLoading] = useState(true);
     
     
         useEffect(() => {
             setTimeout(() => {
                 setLoading(false)
             }, 900)
         }, [])
     
         if (loading) {
             return (
                 <div className='flex flex-col justify-center items-center'>
                     <div>
                         <div className='relative  flex  justify-center '>
                             <h1 className=' h-20 w-80 rounded-full mt-36 bg-gray-600 animate-pulse  ' ></h1>
                         </div>
                     </div>

                     <div
                className="grid grid-cols-3 gap-4 p-6  animate-pulse  ">
                {design_data.map(() => (
                    <div className=' p-[3px]  '>
                        <div className='rounded-xl  w-100 h-64 m-2  bg-gray-600 '>
                        </div>
                    </div>
                ))}
            </div>
                </div>
             )}



    return (
        <div id='design' className=' flex flex-col overflow-hidden  items-center gap-20 mx-auto lg:my-16 lg:pb-4'>

            <div className='relative  '>
                <h1 className='text-5xl md:text-6xl lg:text-7xl font-medium ' > Designs</h1>
                <img className='absolute right-1 bottom-0 -z-1 h-7 md:h-8 lg:h-10' src={theme_pattern} alt="" />
            </div>

            <div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 rounded-lg p-2   overflow-hidden shadow-lg  ">
                {design_data.map((design, index) => (
                    <div className='rounded-xl p-[3px] hover:bg-[#ff00ff] hover:scale-102 lg:hover:scale-104  duration-500'>
                        <div key={index} className='rounded-xl overflow-hidden'>
                            <img src={design.img} alt={`design-${index}`} className="w-[380px] lg:w-full lg:h-full object-cover " />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Design
