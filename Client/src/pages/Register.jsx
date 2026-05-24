import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import assets from '../assets/assets'

import { toast } from 'react-toastify'

import { registerUser } from '../services/authServices'

const Register = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Profile Pic
  const [profilePic, setProfilePic] = useState('')
  const [previewImage, setPreviewImage] = useState(assets.boss)

  const navigate = useNavigate()


  // Handle Image
  const handleImageChange = (e) => {

    const file = e.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.readAsDataURL(file)

    reader.onloadend = () => {

      setProfilePic(reader.result)

      setPreviewImage(reader.result)

    }
  }


  // Submit
  const handleSubmit = async (e) => {

    e.preventDefault()

    const result = await registerUser(
      name,
      email,
      password,
      profilePic
    )

    if (result.success) {

      toast.success(result.message)

      navigate('/')

    } else {

      toast.error(result.message)

    }
  }


  return (

    <div className='min-h-screen bg-[#0B1120] flex items-center justify-center px-4 py-10 relative overflow-hidden'>

      {/* Background Glow */}
      <div className='absolute top-[-100px] left-[-100px] w-[220px] h-[220px] bg-violet-500/5 blur-2xl rounded-full'></div>

      <div className='absolute bottom-[-100px] right-[-100px] w-[220px] h-[220px] bg-cyan-500/5 blur-2xl rounded-full'></div>


      {/* Main Container */}
      <div className='relative z-10 w-full max-w-5xl max-h-[920px] bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]'>

        {/* Left Section */}
        <div className='hidden lg:flex flex-col justify-center px-8 xl:px-10 py-10 border-r border-white/10'>

          {/* Logo */}
          <img onClick={() => navigate('/')}
            src={assets.logo}
            alt='logo'
            className='w-32 brightness-125 mb-8 cursor-pointer'
          />

          {/* Branding */}
          <p className='text-violet-300 uppercase tracking-[0.2em] text-[11px] mb-4'>
            AI Multimedia Intelligence
          </p>

          <h1 className='text-3xl xl:text-4xl font-bold text-white leading-tight mb-5'>
            Join VectorFlow
          </h1>

          <p className='text-zinc-400 text-sm leading-7 max-w-sm'>
            Create your account and experience AI-powered multimedia understanding with smart workflows.
          </p>

        </div>


        {/* Right Section */}
        <div className='flex flex-col justify-center px-6 sm:px-8 md:px-10 py-10'>

          {/* Mobile Branding */}
          <div className='lg:hidden flex flex-col items-center text-center mb-8'>

            <img
              src={assets.logo}
              alt='logo'
              className='w-24 brightness-125 mb-4'
            />

            <h1  onClick={() => navigate('/')} className='text-3xl font-bold text-white cursor-pointer'>
              Vector<span className='text-violet-300'>Flow</span>
            </h1>

            <p className='text-zinc-500 text-[11px] uppercase tracking-[0.18em] mt-2'>
              AI Multimedia Intelligence
            </p>

          </div>


          {/* Form Wrapper */}
          <div className='w-full max-w-md mx-auto lg:mx-0'>

            {/* Heading */}
            <div className='mb-8'>

              <h2 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
                Register
              </h2>

              <p className='text-zinc-400 text-sm leading-6'>
                Create your VectorFlow account.
              </p>

            </div>


            {/* Form */}
            <form
              className='flex flex-col gap-4'
              onSubmit={handleSubmit}
            >

              {/* Profile Upload */}
              <div className='flex flex-col items-center gap-4 mb-2'>

                <div className='relative group'>

                  <img
                    src={previewImage}
                    alt='profile'
                    className='w-24 h-24 rounded-full object-cover border-4 border-violet-400/20 shadow-lg shadow-violet-500/10'
                  />

                  <label className='absolute bottom-0 right-0 bg-violet-500 hover:bg-violet-400 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg shadow-violet-500/20 text-white text-lg font-bold'>

                    +

                    <input
                      type='file'
                      accept='image/*'
                      hidden
                      onChange={handleImageChange}
                    />

                  </label>

                </div>

                <p className='text-zinc-400 text-sm'>
                  Upload Profile Picture
                </p>

              </div>


              {/* Full Name */}
              <div className='flex flex-col gap-2'>

                <label className='text-sm text-zinc-300'>
                  Full Name
                </label>

                <input
                  type='text'
                  placeholder='Enter your full name'
                  className='bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 outline-none text-white placeholder:text-zinc-500 focus:border-violet-400 transition-all duration-300'
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />

              </div>


              {/* Email */}
              <div className='flex flex-col gap-2'>

                <label className='text-sm text-zinc-300'>
                  Email Address
                </label>

                <input
                  type='email'
                  placeholder='Enter your email'
                  className='bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 outline-none text-white placeholder:text-zinc-500 focus:border-violet-400 transition-all duration-300'
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

              </div>


              {/* Password */}
              <div className='flex flex-col gap-2'>

                <label className='text-sm text-zinc-300'>
                  Password
                </label>

                <input
                  type='password'
                  placeholder='Create a password'
                  className='bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 outline-none text-white placeholder:text-zinc-500 focus:border-violet-400 transition-all duration-300'
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

              </div>


              {/* Register Button */}
              <button
                className='bg-violet-500 hover:bg-violet-400 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:scale-[1.01]'
                type='submit'
              >
                Register
              </button>

            </form>


            {/* Footer */}
            <p className='text-zinc-400 text-sm mt-6 text-center lg:text-left'>

              Already have an account?{' '}

              <Link
                to='/login'
                className='text-violet-300 hover:text-violet-200 transition-all duration-300'
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Register