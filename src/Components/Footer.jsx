// import react from 'react'
// import React, {useStte} from 'react'
import React from 'react'


import xIcon from '../assets/x.png'
import linkedinIcon from '../assets/l.png'
import facebookIcon from '../assets/f.png'
// import mailicon from '../Assets/m.PNG'
import mailIcon from '../assets/m.png'

// const footer = () => {
const Footer = () => {
  return (
    // <footer className="w-full bg-blck py-12 lg:py-16">
    <footer className="w-full bg-black py-12 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 w-full">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          
          {/* Logo description */}
          <div className="lg:col-span-2">
            {/* <h2 className="text-xl font-bold text-white mb-4 lg:mb-6">CS Ticket</h2> */}
            <h2 className="text-2xl font-bold text-white mb-4 lg:mb-6">
              CS — Ticket System
            </h2>
            {/* <p className="tet-base text-[#A1A1AA]"> random text </p> */}
            <p className="text-base text-[#A1A1AA] leading-relaxed max-w-md">
              Our comprehensive ticket management system empowers your support team to deliver exceptional customer service efficiently. 
              Track, prioritize, and resolve customer inquiries seamlessly while maintaining complete visibility into your support workflow.
              Monitor active cases with real-time updates on in-progress tickets, ensuring no customer concern goes unaddressed. 
              Celebrate your team's success as resolved tickets showcase your commitment to customer satisfaction.
            </p>
          </div>

          {/* Company section */}
          <div>
            {/* <h3 className="text-lg text-white">Company Info</h3> */}
            <h3 className="text-xl font-medium text-white mb-4 lg:mb-6">
              Company
            </h3>
            <ul className="space-y-3 lg:space-y-4">
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  About Us
                </a>
              </li>
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Our Mission
                </a>
              </li>
              <li>
                {/* <a href="#" className="text-[#A1A1AA]">Contact</a> */}
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Contact Sales
                </a>
              </li>
            </ul>
          </div>

          {/* Services Section */}
          <div>
            {/* <h3 className="text-xl font-semibold text-white">Service</h3> */}
            <h3 className="text-xl font-medium text-white mb-4 lg:mb-6">
              Services
            </h3>
            <ul className="space-y-3 lg:space-y-4">
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Products & Services
                </a>
              </li>
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Customer Stories
                </a>
              </li>
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Download Apps
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4 lg:mb-6">
              Information
            </h3>
            <ul className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
              <li>
                {/* <a href="" className="text-[#a1a1aa]">Policy</a> */}
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="" className="text-[#A1A1AA] hover:text-white transition-colors text-base">
                  Join Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-medium text-white mb-4 lg:mb-6">
              Social Links
            </h3>
            <div className="space-y-3 lg:space-y-4">
              <div className="flex items-center gap-3">
                {/* <div className="w-6 h-6 bg-gray-200"></div> */}
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                  <img src={xIcon} alt="X" className="w-4 h-4" />
                </div>
                <span className="text-[#A1A1AA] text-sm lg:text-base">
                  @CS — Ticket System
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                  <img src={linkedinIcon} alt="LinkedIn" className="w-4 h-4" />
                </div>
                <span className="text-[#A1A1AA] text-sm lg:text-base">
                  @CS — Ticket System
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                  <img src={facebookIcon} alt="Facebook" className="w-4 h-4" />
                </div>
                <span className="text-[#A1A1AA] text-sm lg:text-base">
                  @CS — Ticket System
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                  <img src={mailIcon} alt="Email" className="w-4 h-4" />
                </div>
                <span className="text-[#A1A1AA] text-sm lg:text-base">
                  support@cst.com
                </span>
              </div>
            </div>
          </div>

        </div>
        <div className="border-t border-gray-800 pt-6 lg:pt-8">
          {/* <p className="text-xs text-gray-400">2025 All right reseved</p> */}
          <p className="text-center text-[#A1A1AA] text-sm lg:text-base">
            © 2025 CS — Ticket System By SAMI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
// export difault Footer