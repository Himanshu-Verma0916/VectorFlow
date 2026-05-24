import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const MainLayout = () => {

  const [showSidebar, setShowSidebar] = useState(false)

  return (
    <div className='flex h-screen overflow-hidden bg-[#0F172A] text-white'>

      {/* Sidebar */}
      <Sidebar
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      {/* Main Content */}
      <div className='flex-1 flex flex-col overflow-hidden'>

        {/* Navbar */}
        <Navbar setShowSidebar={setShowSidebar} />

        {/* Pages */}
        <div className='flex-1 overflow-y-auto bg-[#111827] p-4 sm:p-5 md:p-6'>
          <Outlet />
        </div>

      </div>

    </div>
  )
}

export default MainLayout