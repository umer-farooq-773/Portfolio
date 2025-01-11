import React, { useEffect, useLayoutEffect } from 'react'
import hero from "./assets/hero.png";
import { TypeAnimation } from "react-type-animation";
import Nav from './Nav';
import Aos from 'aos';
import 'aos/dist/aos.css';
function Home() {
    
      
      
  return (
    <>
        <Nav />                        
        <div className="grid sm:grid-cols-1 w-auto h-auto md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 bg-gray-900">
          <div className="xl:mt-52 lg:mt-16">
            <p className="font-medium text-2xl pl-12 text-white text-center lg:text-left xl:text-left uppercase animate-pulse">
              I am MUHAMMAD UMER FAROOQ
            </p>
            <p className="pl-12 pt-4 text-xl font-extrabold relative glow-2 animate-glow2 text-fuchsia-700">
              <TypeAnimation
                sequence={[
                  // Same substring at the start will only be typed out once, initially
                  "Full Stack",
                  1000, // wait 1s before replacing "Mice" with "Hamsters"
                  "Full Stack React Larvel",
                  1000,
                  "Full Stack React Larvel Developer",
                  1000,
                  "Api's Developer",
                  1000,
                ]}
                wrapper="span"
                speed={60}
                style={{ display: "inline-block" }}
                className=""
                repeat={Infinity}
              />
            </p>
            <p className="pl-12 pt-4 text-wrap text-justify text-sm text-white lg:text-left xl:text-left leading-relaxed capitalize">
              I am a highly skilled Full-Stack Developer with expertise in React
              for frontend development and Laravel for backend solutions. With
              6 Month of industry experience, I
              have successfully designed, developed, and deployed scalable web
              applications, combining interactive and responsive user interfaces
              with efficient server-side logic. My proficiency includes building
              robust APIs, integrating databases, and ensuring seamless
              communication between frontend and backend systems. I excel in
              delivering clean, maintainable code and am committed to creating
              user-focused applications that meet business goals." Feel free to
              adjust based on your years of experience or specific achievements!
              😊
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 justify-center p-12 gap-4">
              <div className="flex justify-center">
                <button className="bg-fuchsia-700 font-medium text-fuchsia-100 w-36 h-11 rounded shadow-lg shadow-fuchsia-900 glow animate-pulse">
                  Contact Us
                </button>
              </div>
              <div className="flex justify-center">
                <button className="bg-fuchsia-700 font-medium text-fuchsia-100 w-36 h-11 rounded shadow-lg shadow-fuchsia-900 glow animate-pulse">
                  Services
                </button>
              </div>
            </div>
          </div>
      

          <div className="relative" data-aos="fade-up">
            <div className="relative glow-2 animate-glow2">
              <svg
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                className="shadow-sm"
                style={{
                  filter:
                    "drop-shadow(0 0 10px #C026D3) drop-shadow(0 0 50px #C026D3)",
                }}
              >
                <path
                  fill="#C026D3"
                  d="M65.6,-21.2C74.7,6.8,64.8,41.2,41.7,58.1C18.7,75,-17.6,74.5,-40.6,57.4C-63.6,40.3,-73.5,6.6,-64.5,-21.2C-55.6,-49,-27.8,-70.9,0.2,-71C28.2,-71.1,56.4,-49.3,65.6,-21.2Z"
                  transform="translate(100 100)"
                />
              </svg>
            </div>

            <div className="absolute inset-0 flex justify-center items-center z-10  xl:mb-10 lg:mb-10">
              <img
                src={hero}
                alt=""
                className="lg:w-auto lg:h-96 xl:[height:550px] object-contain"
              />
            </div>
          </div>
        </div>
        
    </>
  )
}

export default Home