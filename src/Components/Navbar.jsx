import React, { useState } from 'react'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); //fix doen for mobile phone

  const toggleMobileMenu = () => {
   
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="w-full h-[78px] bg-white shadow-sm relative z-40">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 h-full flex items-center justify-between">
        {/* logo but text */}
       
        <div className="logo">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-black">CS — Ticket System</h1>
        </div>

        {/* desktop full view nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {/* navbar menu item */}
   <div className="flex items-center space-x-8">
            <a href="" className="text-black text-base font-normal opacity-90 ">Home</a>
            <a href="" className="text-black text-base font-normal opacity-90 ">FAQ</a>

           <a href="" className="text-black text-base font-normal opacity-90 ">Changelog</a>
        <a href="" className="text-black text-base font-normal opacity-90 ">Blog</a>

     <a href="" className="text-black text-base font-normal opacity-90 ">Download</a>
            <a href="" className="text-black text-base font-normal opacity-90 ">Contact</a>
          </div>
          <button 
           id="new-ticket-btn" // jodi lage pore use korbo 
           className="w-[145px]  h-[43px] bg-gradient-to-r   from-[#642fe3]  to-[#9f62f2]  text-white  font-medium  rounded-lg "
          >
        + New Ticket
          </button>
        </div>
        {/* mobile menu 3 dot */}
        <div className="lg:hidden">
          <button 
            id="mobile-menu-btn" 
            onClick={toggleMobileMenu}
            className="text-black focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* mobile menu hidden thakbe by default) */}
      <div id="mobile-menu" className={`lg:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} bg-white border-t border-gray-200 relative z-50 shadow-lg`}>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 space-y-4">
          <a href="" className="block text-black text-base font-normal opacity-90">Home</a>
          
          <a href="" className="block text-black text-base font-normal opacity-90">FAQ</a>
          <a href="" className="block text-black text-base font-normal opacity-90">Changelog</a>
         <a href="" className="block text-black text-base font-normal opacity-90">Blog</a>
          <a href="" className="block text-black text-base font-normal opacity-90">Download</a>
          
      <a href="" className="block text-black text-base font-normal opacity-90">Contact</a>
          
          <button className="w-full h-[43px] bg-gradient-to-r from-[#642fe3] to-[#9f62f2] text-white font-medium rounded-lg mt-4">
            + New Ticket
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar