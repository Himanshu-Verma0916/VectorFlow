import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import assets from '../assets/assets'

import { toast } from 'react-toastify'

import {
  logoutUser,
  userProfile
} from '../services/authServices'

const Navbar = ({ setShowSidebar }) => {

  const navigate = useNavigate()

  // auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // dropdown state
  const [showDropdown, setShowDropdown] = useState(false)

  // user data
  const [user, setUser] = useState(null)


  // Logout
  const handleLogout = async () => {

    try {

      const result = await logoutUser()

      if (result.success) {

        toast.success('Logged out successfully')

        setIsLoggedIn(false)

        navigate('/login')

      }

    } catch (error) {

      toast.error('Failed to logout')

    }
  }


  // Check Login
  useEffect(() => {

    const checkLoginStatus = async () => {

      try {

        const result = await userProfile()

        if (result.success) {

          setIsLoggedIn(true)

          setUser(result.user)

        } else {

          setIsLoggedIn(false)

          setUser(null)

        }

      } catch (error) {

        setIsLoggedIn(false)

        setUser(null)

      }
    }

    checkLoginStatus()

  }, [])


  return (

    <div className='h-20 border-b border-white/10 bg-[#111827] flex items-center justify-between px-4 sm:px-6 md:px-8'>

      {/* Left */}
      <div className='flex items-center gap-4'>

        {/* Mobile Menu */}
        <button
          onClick={() => setShowSidebar(true)}
          className='md:hidden text-2xl text-zinc-200 hover:text-violet-300 transition-all duration-300 cursor-pointer'
        >
          ☰
        </button>

        {/* Brand */}
        <div
          onClick={() => navigate('/')}
          className='flex flex-col leading-tight cursor-pointer'
        >

          <h1 className='text-2xl sm:text-3xl font-extrabold tracking-wide text-white'>

            Vector<span className='text-violet-300'>Flow</span>

          </h1>

          <p className='text-zinc-400 text-[11px] sm:text-xs tracking-[0.18em] uppercase mt-1'>
            AI Powered Multimedia Intelligence
          </p>

        </div>

      </div>


      {/* Right */}
      <div className='relative'>

        {
          isLoggedIn ? (

            <>

              {/* Profile Button */}
              <button
                onClick={() =>
                  setShowDropdown(!showDropdown)
                }
                className='w-11 h-11 rounded-full overflow-hidden border-2 border-violet-400/30 hover:border-violet-300 transition-all duration-300 cursor-pointer hover:scale-105'
              >

                <img
                  src={
                    user?.profilePic || assets.boss
                  }
                  alt='profile'
                  className='w-full h-full object-cover'
                />

              </button>


              {/* Dropdown */}
              <div
                className={`absolute right-0 mt-3 w-52 bg-[#1E293B]
                border border-white/10 rounded-2xl shadow-2xl
                overflow-hidden transition-all duration-300 origin-top-right z-50
                ${showDropdown
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-2'
                  }`}
              >

                {/* User Info */}
                <div className='px-5 py-4 border-b border-white/5'>

                  <p className='text-white font-medium truncate'>
                    {user?.name}
                  </p>

                  <p className='text-zinc-400 text-xs mt-1 truncate'>
                    {user?.email}
                  </p>

                </div>


                {/* Profile */}
                <Link
                  to='/profile'
                  onClick={() =>
                    setShowDropdown(false)
                  }
                  className='block px-5 py-4 text-sm text-zinc-200 hover:bg-white/5 transition-all duration-300'
                >
                  My Profile
                </Link>


                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className='w-full text-left px-5 py-4 text-sm text-red-300 hover:bg-red-500/10 transition-all duration-300 cursor-pointer'
                >
                  Logout
                </button>

              </div>

            </>

          ) : (

            <Link
              to='/login'
              className='bg-violet-500 hover:bg-violet-400 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-[1.02]'
            >
              Sign Up / Login
            </Link>

          )
        }

      </div>

    </div>
  )
}

export default Navbar