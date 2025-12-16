import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form"
import theme_pattern from '../../assets/theme_pattern.svg'
import nav_underline from '../../assets/nav_underline.svg'

const Contact = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()


    // skeleton of contact

    const [loading, setLoading] = useState(true);


    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 900)
    }, [])

    if (loading) {
        return (


            <div className=' flex flex-col min-h-screen  '>

                <div className=' flex justify-center my-20 pb-4  gap-1 '>
                    <div className='relative '>
                        <h1 className=' h-20 w-80 rounded-full mt-36 bg-gray-600 animate-pulse ' ></h1>
                    </div>
                </div>

                <div className='flex mx-auto  justify-center  gap-12  '>
                    <div className=" max-w-xl   space-y-12">
                        <h1 className="h-20 w-80  bg-gray-600 animate-pulse rounded-2xl">

                        </h1>
                        <p className="h-30 w-144  bg-gray-600 animate-pulse rounded-2xl">

                        </p>

                        <div className="space-y-4">
                            <div className="flex h-10 w-60  bg-gray-600 animate-pulse rounded-2xl items-center gap-3">


                            </div>

                            <div className="flex h-10 w-60  bg-gray-600 animate-pulse rounded-2xl items-center gap-3">

                            </div>

                            <div className="flex h-10 w-60  bg-gray-600 animate-pulse rounded-2xl items-center gap-3">

                            </div>
                        </div>
                    </div>




                    <div className='w-full max-w-2xl '>
                        <form className="bg-transparent  w-full max-w-2xl space-y-5">
                            <div className='w-164 h-20  bg-gray-600 animate-pulse rounded-2xl'>

                            </div>

                            <div className='w-164 h-20  bg-gray-600 animate-pulse rounded-2xl'>

                            </div>

                            <div className='w-164 h-80  bg-gray-600 animate-pulse rounded-2xl'>

                            </div>

                            {/* Fake Captcha Box */}
                            <div className="">
                                <div className="flex items-center w-164 h-12  bg-gray-600 animate-pulse rounded-2xl gap-3">

                                </div>

                            </div>

                            <button
                                type="submit"
                                className="w-164 h-12  bg-gray-600 animate-pulse rounded-2xl"
                            >

                            </button>
                        </form>
                    </div>
                </div>

            </div>
        )
    }


    // code for getting email notification while someone in contacting to you{ USING WEB3FORMS }

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "1dc2052b-b6d1-422c-b1a1-d05224547b1d");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            }).then((res) => res.json());

            if (res.success) {
                console.log("Success", res);
                alert("Message sent successfully!");
                event.target.reset(); // Clear the form
            } else {
                console.log("Error", res);
                alert("Failed to send message. Please try again.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong. Please try again.");
        }
    };





    return (
        <div id='contact' className='flex flex-col px-6 lg:px-0 mx-6 md:mx-auto   min-h-screen   '>

            <div className=' relative flex mx-auto  justify-center my-20 pb-4  gap-1 '>
                <div className='relative '>
                    <h1 className='text-4xl md:text-5xl lg:text-7xl font-medium ' >Get in touch</h1>
                    <img className='absolute right-1 top-5 lg:top-8 -z-1 h-5 md:h-8 lg:h-10' src={theme_pattern} alt="" />
                </div>
            </div>

            <div className='flex flex-col justify-center    md:flex-row   gap-12  '>
                <div className=" flex flex-col   max-w-xl   space-y-6">
                    <h1 className="text-5xl lg:text-6xl font-bold  ">
                        <span className="text-[#d946ef]">Let’s</span>
                        <span className="text-[#f97316]"> talk</span>
                    </h1>
                    <p className="text-gray-300 md:text-lg leading-relaxed">
                        I'm currently available to take on new projects, so feel free to send
                        me a message about anything that you want me to work on. You can
                        contact anytime.
                    </p>

                    <div className="flex flex-col  space-y-2 lg:space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📧</span>
                            <a
                                href="mailto:rahulksah10@gmail.com"
                                className="text-gray-200 text-lg hover:text-white"
                            >
                                rahulksah10@gmail.com
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📞</span>
                            <a href="tel:+917764881067" className="text-gray-200 text-lg  hover:text-white">
                                +91 7764881067
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📍</span>
                            <p className="text-gray-200 text-lg ">Bengaluru, INDIA</p>
                        </div>
                    </div>
                </div>



                {/* // contactform */}



                <form onSubmit={onSubmit} className="flex flex-col  items-center bg-transparent   max-w-2xl space-y-5">
                    <div className=' p-4 lg:p-0   w-96 lg:w-164'>
                        <label className="block mb-1 text-lg font-medium text-white/80">Your Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            required
                            className="w-full bg-[#1d1d28] text-white rounded-md p-5 outline-none border border-gray-700 focus:border-purple-500"
                        />
                    </div>

                    <div className=' p-4 lg:p-0  w-96 lg:w-164'>
                        <label className="block mb-1 text-lg font-medium text-white/80">Your Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                            className="w-full bg-[#1d1d28] text-white rounded-md p-5 outline-none border border-gray-700 focus:border-purple-500"
                        />
                    </div>

                    <div className='p-4 lg:p-0 w-96 lg:w-164'>
                        <label className="block mb-1 text-lg font-medium text-white/80">Write your message here</label>
                        <textarea
                            rows="10"
                            name="message"
                            placeholder="Enter your message"
                            required
                            className="w-full bg-[#1d1d28] text-white rounded-md p-5 outline-none border border-gray-700 focus:border-purple-500"
                        ></textarea>
                    </div>

                    {/* Fake Captcha Box */}


                    <button
                        type="submit"
                        className="  w-88 lg:w-full   py-3 rounded-md text-white cursor-pointer font-semibold bg-gradient-to-r from-purple-500 to-orange-500 hover:opacity-90 transition"
                    >
                        Submit now
                    </button>
                </form>
            </div>
        </div>


    )
}

export default Contact
