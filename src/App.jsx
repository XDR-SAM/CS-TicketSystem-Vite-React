import React, { useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import Ticketpart from './Components/Ticketpart'
import Footer from './Components/Footer'  

function App() {

  const [inProgressCount, setInProgressCount] = useState(0)

  const [resolvedCount, setResolvedCount] = useState(0)

  const handleInProgressChange = (count) => {
    setInProgressCount(count)
  }

  const handleResolvedChange = (count) => {
    setResolvedCount(count)
  }

  return (
    <>
      <Navbar></Navbar>

      <Banner 
        inProgressCount={inProgressCount} 
        resolvedCount={resolvedCount} 
      ></Banner>

      <Ticketpart 
        onInProgressChange={handleInProgressChange} onResolvedChange={handleResolvedChange}
      ></Ticketpart>

      <Footer></Footer>  

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false}   closeOnClickrtl={false} pauseOnFocusLoss  draggable pauseOnHover></ToastContainer>

    
      
      {/* <Bannerr></Bannerr> extra r দিয়ে  error khaisi */}
      {/* <CustomerTickets></CustomerTickets> s বেশি 😶‍🌫️ */}
    
    </>
  )
}

export default App