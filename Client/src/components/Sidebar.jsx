import React from 'react'
import { NavLink } from 'react-router-dom'
import assets from '../assets/assets';

import { logoutUser } from '../services/authServices';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Sidebar = ({ showSidebar, setShowSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = async() => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <>

      {/* Overlay */}
      <div
        onClick={() => setShowSidebar(false)}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-all duration-300
        ${showSidebar
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
          }`}
      ></div>


      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 z-50 h-screen w-64 bg-[#0F172A]
        border-r border-white/10 p-5 flex flex-col
        transform transition-all duration-300 ease-in-out
        ${showSidebar
            ? 'translate-x-0'
            : '-translate-x-full'
          }
        md:translate-x-0`}
      >

        {/* Logo */}
        <div className='mb-12 flex items-center justify-between'>

          <img
            src={assets.logo}
            alt='logo'
            className='w-32 lg:w-40 brightness-110 drop-shadow-[0_0_20px_rgba(139,92,246,0.2)]'
          />

          {/* Close Button */}
          <button
            onClick={() => setShowSidebar(false)}
            className='md:hidden text-3xl text-zinc-300 hover:text-violet-300 transition-all duration-300'
          >
            ×
          </button>

        </div>


        {/* Navigation */}
        <div className='flex flex-col gap-3 flex-1'>

          <NavLink
            to='/'
            className={({ isActive }) =>
              `px-4 py-3 rounded-xl text-base transition-all duration-300
              ${isActive
                ? 'bg-violet-500/15 border border-violet-400/20 text-violet-300 shadow-lg shadow-violet-500/5'
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            Dashboard
          </NavLink>


          <NavLink
            to='/upload'
            className={({ isActive }) =>
              `px-4 py-3 rounded-xl text-base transition-all duration-300
              ${isActive
                ? 'bg-violet-500/15 border border-violet-400/20 text-violet-300 shadow-lg shadow-violet-500/5'
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            Upload
          </NavLink>


          <NavLink
            to='/chat'
            className={({ isActive }) =>
              `px-4 py-3 rounded-xl text-base transition-all duration-300
              ${isActive
                ? 'bg-violet-500/15 border border-violet-400/20 text-violet-300 shadow-lg shadow-violet-500/5'
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            AI Chat
          </NavLink>


          {/* Bottom Section */}
          <div className='mt-auto pt-6'>

            <button
              onClick={handleLogout}
              className='w-full text-left px-4 py-3 rounded-xl text-base transition-all duration-300
  text-red-300 border border-red-400/10
  hover:bg-red-500/10 hover:text-red-200
  hover:border-red-400/20 cursor-pointer'
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </>
  )
}

export default Sidebar