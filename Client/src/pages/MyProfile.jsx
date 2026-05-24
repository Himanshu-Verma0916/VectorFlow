import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'

import {
  userProfile,
  updateProfile
} from '../services/authServices'

import assets from '../assets/assets'

import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const MyProfile = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const [profilePic, setProfilePic] = useState('')
  const [previewImage, setPreviewImage] = useState(assets.boss)

  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate=useNavigate();
  // Fetch Profile
  useEffect(() => {

    const fetchUserProfile = async () => {

      setLoading(true)

      const result = await userProfile()

      if (result.success) {

        setName(result.user.name)
        setEmail(result.user.email)

        setProfilePic(result.user.profilePic)
        setPreviewImage(
          result.user.profilePic || assets.boss
        )

      } else {

        toast.error(
          result.message || 'Failed to fetch profile'
        )

      }

      setLoading(false)
    }

    fetchUserProfile()

  }, [])


  // Handle Image Change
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


  // Update Profile
  const handleUpdateProfile = async () => {

    setLoading(true)

    const result = await updateProfile(
      name,
      email,
      profilePic
    )

    if (result.success) {

      toast.success(
        'Profile updated successfully!'
      );

      setIsEditing(false);
      navigate('/');

    } else {

      toast.error(
        result.message || 'Failed to update profile'
      )

    }

    setLoading(false)
  }


  return (

    <div className='min-h-screen bg-[#0B1120] text-white overflow-hidden'>

      {/* Navbar */}
      <Navbar />

      {/* Main */}
      <div className='flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8'>

        {/* Container */}
        <div className='w-full max-w-6xl bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]'>

          {/* LEFT */}
          <div className='border-r border-white/10 flex flex-col items-center justify-center px-8 py-10 bg-[#111827]'>

            {/* Profile Image */}
            <div className='relative group'>

              <img
                src={previewImage}
                alt='profile'
                className='w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-violet-400/20 shadow-xl shadow-violet-500/10 transition-all duration-300 group-hover:scale-105'
              />

              {/* Online Dot */}
              <div className='absolute bottom-4 right-4 w-5 h-5 bg-green-400 border-4 border-[#111827] rounded-full'></div>


              {/* Upload Button */}
              {
                isEditing && (



                  <input
                    type='file'
                    accept='image/*'
                    hidden
                    onChange={handleImageChange}
                  />

                )
              }

            </div>

            {/* Upload Image */}
            {
              isEditing && (

                <label className='mt-6 bg-violet-500 hover:bg-violet-400 px-5 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all duration-300 hover:scale-[1.02]'>

                  Change Photo

                  <input
                    type='file'
                    accept='image/*'
                    hidden
                    onChange={handleImageChange}
                  />

                </label>
              )
            }

            {/* Branding */}
            <p className='text-violet-300 uppercase tracking-[0.22em] text-[11px] mt-8 mb-4 text-center'>
              AI Multimedia Intelligence
            </p>

            <h1 className='text-3xl sm:text-4xl font-bold text-white text-center'>
              Vector<span className='text-violet-300'>Flow</span>
            </h1>

            <p className='text-zinc-400 text-sm leading-7 text-center max-w-sm mt-5'>
              Manage your profile information and personalize your VectorFlow experience.
            </p>

          </div>


          {/* RIGHT */}
          <div className='flex flex-col justify-center px-6 sm:px-8 md:px-10 py-10 bg-[#111827]'>

            {/* Heading */}
            <div className='mb-10'>

              <h2 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
                My Profile
              </h2>

              <p className='text-zinc-400 text-sm sm:text-base leading-6'>
                View and manage your account details.
              </p>

            </div>


            {/* Form */}
            <div className='flex flex-col gap-6'>

              {/* Name */}
              <div>

                <label className='text-sm text-zinc-400 uppercase tracking-[0.18em] mb-3 block'>
                  Full Name
                </label>

                {
                  isEditing ? (

                    <input
                      type='text'
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                      className='w-full bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition-all duration-300'
                    />

                  ) : (

                    <div className='bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 text-white text-lg'>
                      {name}
                    </div>

                  )
                }

              </div>


              {/* Email */}
              <div>

                <label className='text-sm text-zinc-400 uppercase tracking-[0.18em] mb-3 block'>
                  Email Address
                </label>

                {
                  isEditing ? (

                    <input
                      type='email'
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      className='w-full bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition-all duration-300'
                    />

                  ) : (

                    <div className='bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 text-white text-lg break-all'>
                      {email}
                    </div>

                  )
                }

              </div>


              {/* Buttons */}
              <div className='flex flex-col sm:flex-row gap-4 pt-4'>

                {
                  isEditing ? (

                    <>

                      <button
                        onClick={handleUpdateProfile}
                        disabled={loading}
                        className='bg-violet-500 hover:bg-violet-400 text-white py-3 px-6 rounded-2xl font-medium transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-violet-500/10'
                      >
                        {
                          loading
                            ? 'Saving...'
                            : 'Save Changes'
                        }
                      </button>

                      <button
                        onClick={() =>
                          setIsEditing(false)
                        }
                        className='bg-[#0F172A] hover:bg-[#162033] border border-white/10 text-zinc-200 py-3 px-6 rounded-2xl font-medium transition-all duration-300'
                      >
                        Cancel
                      </button>

                    </>

                  ) : (

                    <button
                      onClick={() =>
                        setIsEditing(true)
                      }
                      className='bg-violet-500 hover:bg-violet-400 text-white py-3 px-6 rounded-2xl font-medium transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-violet-500/10'
                    >
                      Edit Profile
                    </button>

                  )
                }

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default MyProfile