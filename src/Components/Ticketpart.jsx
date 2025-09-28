import React, { useState, useEffect } from 'react'
// import { tost } from 'react-roastify'
import { toast } from 'react-toastify'

import calendarIcon from '../assets/calender.png'

const Ticketpart = ({ onInProgressChange, onResolvedChange }) => {
 const [tickets, setTickets] = useState([])
  const [taskStatus, setTaskStatus] = useState([])
 const [resolvedTasks, setResolvedTasks] = useState([])

  // json theke data load hobe but simply korar jonno await use korbo? naki na
  useEffect(() => {
    const loadTickets = async () => {
      try {
        // const response = fetch('/data.json')
        const response = await fetch('/data.json')
        const data = await response.json()
        setTickets(data)
      } catch (error) {
        console.error('Error loading tickets:', error)
        toast.error('Failed to load tickets')
      }
    }
    
    loadTickets()
  }, [])

  // colour setting done
  const getPriorityColor = (priority) => {
    switch (priority?.toUpperCase()) {
      case 'HIGH':
        return 'text-red-500'
      case 'MEDIUM':
        return 'text-yellow-500'
      case 'LOW':
        return 'text-green-500'
      default:
        // return 'text-grayis-500'
        return 'text-gray-500'
    }
  }

  // get status stylin
  const getStatusStyling = (status) => {
    switch (status?.toLowerCase()) {
      case 'open':
        return {
          bg: 'bg-green-100',
          text: 'text-green-600',
          dot: 'bg-green-500'
        }
      case 'in-progress':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-600',
          dot: 'bg-yellow-500'
        }
      default:
        return {
      bg: 'bg-gray-100',
          text: 'text-gray-600',
          dot: 'bg-gray-500'
        }
    }
  }

  // Handle ticket 
  const handleTicketClick = (ticket) => {
    // if (taskStatus.find(task => task.code === ticket.id)){
    
    
    if (taskStatus.find(task => task.id === ticket.id)) {
      toast.warning('Ar clik dis na bhai already ache') 
      return
    }

    setTaskStatus(prev => {
      const newTaskStatus = [...prev, ticket]
      onInProgressChange(newTaskStatus.length)
      return newTaskStatus
    })
    toast.success('Task added to status')
  }

  // Handle complete
  const handleCompleteTask = (taskId) => {
    const task = taskStatus.find(t => t.id === taskId)
    if (!task) return

    // Remove from task status
    setTaskStatus(prev => {
      const newTaskStatus = prev.filter(t => t.id !== taskId)
      onInProgressChange(newTaskStatus.length)
      return newTaskStatus
    })
    
    // Add to resolved site
    setResolvedTasks(prev => {
      const newResolvedTasks = [...prev, task]
      onResolvedChange(newResolvedTasks.length)
      return newResolvedTasks
    })
    
    // setTickets(prev => prev.map(t => t)) 
    setTickets(prev => prev.filter(t => t.id !== taskId))
    
    toast.success('Task done😶‍🌫️')
  }

  return (
    <section className="w-full min-h-[950px] bg-[#f5f5f5] py-8 lg:py-0">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 w-full">
        <div className="pt-8 lg:pt-[30px] pb-16 lg:pb-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* <h2 className="text-xl font-semibold">Tickets</h2> */}
              <h2 className="text-2xl lg:text-[26px] font-semibold text-[#34485A] mb-6 lg:mb-8">
                Customer Tickets
              </h2> 
              {/* Tickets grid paRt*/}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                {tickets.map((ticket) => {
                  const statusStyle = getStatusStyling(ticket.status)
                  
                  return (
                    <div
                      key={ticket.id}
                      id={`ticket-${ticket.id}`}
                      // className="w-full bg-white p-2"
                      className="w-full bg-white rounded-lg p-4 cursor-pointer border border-gray-100"
                      onClick={() => handleTicketClick(ticket)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-[#001931] flex-1 pr-3 leading-tight">
                          {ticket.title}
                        </h3>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusStyle.bg} ${statusStyle.text} flex-shrink-0`}>
                          <span className={`w-2 h-2 rounded-full mr-2 ${statusStyle.dot}`}></span>
                          {ticket.status}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-[#627382] mb-4 leading-relaxed">
                        {ticket.description}
                      </p>

                      {/* Footer side v3*/}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-[#627382] font-medium">
                            #{ticket.id}
                          </span>
                          <span className={`font-semibold ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority} PRIORITY
                          </span>
                          <span className="text-[#627382]">
                            {ticket.customer}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-[#627382]">
                          {/* <img src={calenderIcon} alt="" /> */}
                          <img 
                            src={calendarIcon} 
                            alt="Calendar" 
                            className="w-4 h-4"
                          />
                          <span>{ticket.createdAt}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="lg:col-span-1">
              <h2 className="text-2xl lg:text-[26px] font-semibold text-[#34485A] mb-6 lg:mb-8">
                Task Status
              </h2>
              {/* In progress tasks */}
              <div className="space-y-4 mb-8">
                {taskStatus.length > 0 ? (
                  taskStatus.map((task) => (
                    <div
                      key={task.id}
                      className="bg-white rounded-lg p-4 border border-gray-100">
                      <h4 className="font-medium text-[#001931] mb-3 text-center">
                        {task.title}
                      </h4>
                      {/* <button className="bg-red-500">Done</button> */}
           <button
                        onClick={() => handleCompleteTask(task.id)}
                        className="w-full bg-green-500 text-white px-4 py-2 rounded-md text-sm font-medium"
                      >
                        Complete
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="bg-white rounded-lg p-4 border border-gray-100 text-center text-gray-500">
                    No tasks in progress😪
                  </div>
                )}
              </div>

              {/* resolved tasks */}
              <div>
                <h3 className="text-lg font-semibold text-[#34485A] mb-4">
                  Resolved Task
                </h3>
                {resolvedTasks.length > 0 ? (
                  <div className="space-y-3">
                    {resolvedTasks.map((task) => (
                      <div
                        key={`resolved-${task.id}`}
                        className="bg-blue-50 border border-blue-200 rounded-lg p-3"
                      >
                        <h4 className="font-medium text-[#001931] truncate">
                          {task.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg p-4 border border-gray-100 text-center text-gray-500">
                    No resolved tasks yet😒
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}










export default Ticketpart
