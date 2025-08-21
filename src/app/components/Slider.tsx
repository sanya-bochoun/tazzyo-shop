"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
     {
          id: 1,
          title: "Summer Sale Collection",
          description: "Sale! Up to 50% off",
          image: "/slider/slider-1.jpg",
          url: "/",
          bg: "bg-gradient-to-r from-yellow-50 to-pink-50",
     },
     {
          id: 2,
          title: "Winter Sale Collection",
          description: "Sale! Up to 30% off",
          image: "/slider/slider-2.jpg", 
          url: "/",
          bg: "bg-gradient-to-r from-blue-50 to-purple-50",
     },
     {
          id: 3,
          title: "Spring Sale Collection",
          description: "Sale! Up to 40% off",
          image: "/slider/slider-3.jpg", 
          url: "/",
          bg: "bg-gradient-to-r from-green-50 to-blue-50",
     },
]

const Slider = () => {
     const [current, setCurrent] = useState(0);

     // Auto-play functionality
     useEffect(() => {
          const interval = setInterval(() => {
               setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
          }, 4000);

          return () => clearInterval(interval);
     }, []);

     return (
          <div className="h-[calc(100vh-80px)] overflow-hidden relative">
               <div 
                    className="w-max h-full flex transition-all ease-in-out duration-1000"
                    style={{ transform: `translateX(-${current * 100}vw)` }}
               >
                    {slides.map((slide) => (
                         <div 
                              className={`${slide.bg} w-screen h-full flex flex-col lg:flex-row relative`} 
                              key={slide.id}
                         >
                              {/* TEXT CONTAINER */}
                              <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col items-center justify-center gap-8 px-6 text-center lg:text-left">
                                   <h2 className="text-xl md:text-3xl lg:text-5xl font-semibold text-gray-700">
                                        {slide.description}
                                   </h2>
                                   <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-800">
                                        {slide.title}
                                   </h1>
                                   <Link href={slide.url}>
                                        <button className="rounded-md bg-black text-white py-3 px-6 text-sm md:text-base hover:bg-gray-50 transition-colors duration-300 hover:text-black hover:border-black border-2 border-gray-500">
                                             SHOP NOW
                                        </button>
                                   </Link>
                              </div>
                              {/* IMAGE CONTAINER */}
                              <div className="h-1/2 lg:h-full lg:w-1/2 relative">
                                   <Image 
                                        src={slide.image} 
                                        alt={slide.title} 
                                        fill 
                                        sizes="(max-width: 768px) 100vw, 50vw" 
                                        className="object-cover" 
                                        priority={slide.id === 1}
                                   />
                              </div>
                         </div>
                    ))}
               </div>
               
               {/* NAVIGATION DOTS */}
               <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
                    {slides.map((_, index) => (
                         <div
                              key={index}
                              className={`w-3 h-3 rounded-full border-2 border-gray-600 cursor-pointer transition-all duration-300 ${
                                   current === index ? "bg-gray-600" : "bg-transparent"
                              }`}
                              onClick={() => setCurrent(index)}
                         />
                    ))}
               </div>

               {/* NAVIGATION ARROWS */}
               <div className="absolute top-1/2 transform -translate-y-1/2 left-6">
                    <button
                         className="w-10 h-10 flex items-center justify-center rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-300"
                         onClick={() => setCurrent(current === 0 ? slides.length - 1 : current - 1)}
                    >
                         ‹
                    </button>
               </div>
               <div className="absolute top-1/2 transform -translate-y-1/2 right-6">
                    <button
                         className="w-10 h-10 flex items-center justify-center rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-300"
                         onClick={() => setCurrent(current === slides.length - 1 ? 0 : current + 1)}
                    >
                         ›
                    </button>
               </div>
          </div>
     )
}

export default Slider;