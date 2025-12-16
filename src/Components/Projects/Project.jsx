import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import theme_pattern from '../../assets/theme_pattern.svg'
const Project = () => {
    const projectData = [
        {
            p_head: "Spinly",
            p_name: "Spinly",
            P_desc:
                "A web app for easy content management with full CRUD functionality. Perfect for managing notes, snippets, or any text-based data efficiently.",
            p_color: "#dbc961",
            p_border: "#dbc961"
        },
        {
            p_head: "NoteHive",
            p_name: "NoteHive",
            P_desc:
                "A sleek and modern note-taking app with tags, categories, and quick search features.",
            p_color: "#db6171",
            p_border: "#db6171"

        },
        {
            p_head: "TaskMate",
            p_name: "TaskMate",
            P_desc:
                "A productivity app for managing tasks, deadlines, and priorities with reminders.",
            p_color: "#7361db",
            p_border: "#7361db"

        },
    ];

    const [current, setCurrent] = useState(0);

    // Auto-slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) =>
                prev === projectData.length - 1 ? 0 : prev + 1
            );
        }, 5000);
        return () => clearInterval(interval);
    }, [projectData.length]);

    // Next & Prev
    const nextSlide = () => {
        setCurrent((prev) =>
            prev === projectData.length - 1 ? 0 : prev + 1
        );
    };
    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? projectData.length - 1 : prev - 1
        );
    };


    // scalletan

    const [loading, setLoading] = useState(true);


    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 900)
    }, [])

    if (loading) {
        return (
            <div>
                <div>
                    <div className='relative  flex  justify-center '>
                        <h1 className=' text-7xl font-medium h-20 w-80 rounded-full mt-36 bg-gray-600 animate-pulse  ' ></h1>

                        {/* <p>I bring expertise in the following skills.</p> */}
                    </div>
                </div>
                <div className="flex flex-row gap-24 justify-center items-center   ">
                    {/* bg-[#121212] */}
                    {/* {} */}


                    <div>
                        {/* Controls */}
                        {/* <div className="flex justify-between items-center mt-6 w-[420px]"> */}
                        <div className="  ">
                            <button
                                onClick={prevSlide}
                                className=" mt-28  h-16 w-16 bg-gray-600  animate-pulse  rounded-full  "
                            >

                            </button>

                        </div>
                        {/* </div> */}
                    </div>

                    <div className="flex flex-col justify-center items-center min-h-screen ">

                       
                        <div className="flex mb-16 space-x-3">
                            {[...Array(3)].map((_, index) => (
                                <div
                                    key={index}
                                    className="w-12 h-12 rounded-full bg-gray-600 animate-pulse"
                                ></div>
                            ))}
                        </div>



                        {/* CARD */}
                        <div className={`relative w-[680px] h-[440px] border-4 border-gray-600  rounded-xl shadow-lg p-6 cursor-pointer flex items-center  animate-pulse
                                transform transition-transform duration-500 ease-in-out  hover:scale-105 hover:shadow-2xl group`}>

                            {/* Floating Badge */}
                            <div className="absolute -left-12 top-4 transform -rotate-6 animate-[float_1.8s_ease-in-out_infinite]">
                                <div className="w-52 h-[400px] border-4 border-gray-600 rounded-xl shadow-xl  flex items-center justify-center rounded-br-lg">
                                    <div className={`w-36 h-36 border-4 border-gray-600 rounded-xl flex items-center justify-center`}>
                                        <div className="w-24 h-24 rounded-full bg-[#161513]/95 p-14 border-4 border-gray-600 flex items-center justify-center">
                                            {/* <span className="text-xl font-bold text-white/95 tracking-wide text-center">
                                                {loading ? (
                                                    <span className="inline-block h-6 w-20 bg-gray-600 rounded animate-pulse"></span>
                                                ) : (
                                                    projectData[current].p_name
                                                )}
                                            </span> */}
                                            <span className=" border-28 w-24 h-12 animate-pulse rounded-4xl border-gray-600 text-center">

                                            </span>

                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="ml-44 flex flex-col gap-2">
                                <h2 className=" w-40 h-8 rounded-full border-4 border-gray-600 animate-pulse font-bold ">

                                </h2>
                                <p className="mt-1 w-80 h-6 border-4 border-gray-600 animate-pulse rounded-full">

                                </p>
                                <p className="mt-1 w-80 h-6 border-4 border-gray-600 animate-pulse rounded-full">

                                </p>
                            </div>
                        </div>



                    </div>

                    <div>
                        <button
                            onClick={nextSlide}
                            className=" mt-28  h-16 w-16 bg-gray-600  animate-pulse  rounded-full  "
                        >
                        </button>
                    </div>
                </div>
            </div >
        )
    }






    return (
        <>
            <div id="experience" className="flex flex-col lg:min-h-screen overflow-hidden space-y-12 lg:space-y-0 items-center mb-20   " >
                <div>
                    <div className='relative  flex  justify-center '>
                        <h1 className=' text-5xl md:text-6xl lg:text-7xl font-medium ' >Projects</h1>
                        <img className='absolute right-1 -bottom-1 -z-1 h-6 md:h-8 lg:h-10' src={theme_pattern} alt="" />

                        {/* <p>I bring expertise in the following skills.</p> */}
                    </div>
                </div>
                <div className=" flex flex-col mx-auto  md:flex-row  md:gap-24 md:justify-center   md:items-center   ">



                    <div className="hidden  lg:flex">
                        <div className=" ">
                            <button
                                onClick={prevSlide}
                                className="  px-4 py-2  lg:mt-28 lg:h-20 font-bold rounded-full  cursor-pointer"
                            >
                                <ArrowLeftCircle className=" h-16 w-16  hover:bg-gray-900 hover:p-2 hover:rounded-full  hover:scale-103  duration-500" />
                            </button>

                        </div>
                    </div>

                    <div className="flex flex-col  justify-center items-center lg:min-h-screen pb-12 md:pb-0">

                       
                        <div className="flex mb-16  space-x-3">
                            {projectData.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrent(index)}
                                    className={`text-5xl  cursor-pointer   font-bold ${index === current
                                        ? "bg-white/80 bg-clip-text text-transparent text-7xl  "
                                        : "text-gray-600  hover:text-gray-500"
                                        }`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>

                        {/* CARD */}
                        <div style={{ backgroundColor: projectData[current].p_color }} className={`relative mx-auto w-[380px] md:w-[580px] h-[320px]  lg:w-[680px] md:h-[440px] bg-[${projectData[current].p_color}]  rounded-xl shadow-lg  p-8 lg:p-6 cursor-pointer flex items-center 
        transform transition-transform duration-500 ease-in-out  hover:scale-105 hover:shadow-2xl group`}>

                            {/* Floating Badge */}
                            <div className="absolute -left-2 md:-left-12 top-4 transform -rotate-6 animate-[float_1.8s_ease-in-out_infinite]">
                                <div style={{ border: `1px solid ${projectData[current].p_color}` }} className="w-fit md:w-52  
                                h-[280px] md:h-[400px] bg-[#161513] rounded-xl shadow-xl   flex items-center justify-center rounded-br-lg">
                                    <div style={{ backgroundColor: projectData[current].p_color }} className={` m-2 w-36 h-36 bg-[${projectData[current].p_color}] rounded-xl flex items-center justify-center`}>
                                        <div className="w-24 h-24 rounded-full bg-[#161513]/95  md:p-14 border-4 border-white flex items-center justify-center">
                                            <span className="lg:text-xl font-bold  text-white/95 tracking-wide  text-center">
                                                {projectData[current].p_name}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="ml-44 flex flex-col gap-2">
                                <h2 className="text-3xl font-bold text-white/95">
                                    {projectData[current].p_head}
                                </h2>
                                <p className="mt-2 font-medium text-white/85">
                                    {projectData[current].P_desc}
                                </p>
                            </div>
                        </div>



                    </div>

                    <div className=" hidden lg:flex  ">
                        <button
                            onClick={nextSlide}
                            className=" px-4 py-2  lg:mt-28 md:h-20 font-bold rounded-full  cursor-pointer"
                        >
                            <ArrowRightCircle className="h-16 w-16 hover:bg-gray-900 hover:p-2 hover:rounded-full  hover:scale-103  duration-500" />

                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Project;
