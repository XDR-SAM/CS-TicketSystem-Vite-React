import React from 'react'
// import vectorleft from '../assets/vector-left.png'
import vectorLeft from '../assets/vector-left.png'

import vectorRight from '../assets/vector-right.png'

// const Banner = ( inprogresscount = 0, resolvedCount = 0 ) => {
const Banner = ({ inProgressCount = 0, resolvedCount = 0 }) => {
// const Banner = ({ inProgressCount, resolvedcount = 0 }) => {
  return (
    <section className="w-full h-auto lg:h-[410px] bg-[#f5f5f5] flex items-center py-8 lg:py-0">
      {/* <div className="max-w-[1600px] mx-auto sm:px-10 lg:px-20 w-full"> */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 w-full">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 justify-between">
          
          {/* in-progress card */}
          {/* <div id="inprogress-card"> */}
          <div 
            id="in-progress-card" 
            className="w-full lg:w-[708px] h-[200px] lg:h-[250px] bg-gradient-to-r from-[#632ee3] to-[#9f62f2] rounded-2xl relative overflow-hidden flex flex-col justify-center items-center"
          >
            {/* <img src={vectorleft} /> */}
            <img 
              src={vectorLeft} 
              alt="" 
              className="absolute left-0 top-0 w-auto h-full object-contain opacity-20" 
            />
           
            <img 
              src={vectorRight}  
              alt="" 
              className="absolute right-0 top-0 w-auto h-full object-contain opacity-20"
            />

            <div className="relative z-10 text-center">
             
              <h3 className="text-white text-xl lg:text-2xl font-normal mb-3 lg:mb-4">
                In-Progress
              </h3>
              <p id="in-progress-count" className="text-white text-5xl lg:text-6xl font-semibold">
                {/* {inprogresscount} */}
                {inProgressCount}
              </p>
            </div>
          </div>

          {/* resolved card */}
          <div id="resolved-card" className="w-full lg:w-[708px] h-[200px]  lg:h-[250px] bg-gradient-to-r from-[#54cf68] to-[#01827b] rounded-2xl relative overflow-hidden flex flex-col justify-center items-center">
            {/* <img src={vectorleft} alt="" /> */}
            <img 
              src={vectorLeft} 
              alt="" 
              className="absolute left-0 top-0 w-auto h-full object-contain opacity-20"
            />
             {/* <img 
              src={vectorLeft} 
              alt="" 
              className="absolute  w-auto h-full object-contain opacity-20"
            /> */}
            <img 
              src={vectorRight} 
              alt="" 
              className="absolute right-0 top-0 w-auto h-full object-contain opacity-20"
            />

            <div className="relative z-10 text-center">
         
              <h3 className="text-white text-xl lg:text-2xl font-normal mb-3 lg:mb-4">
                Resolved
              </h3>
              {/* <p id="resolved-count">{resolvedcount}</p> */}
              <p id="resolved-count" className="text-white text-5xl lg:text-6xl font-semibold">
                {resolvedCount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// export default banner
export default Banner
