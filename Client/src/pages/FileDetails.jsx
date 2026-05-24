import React from 'react'

const FileDetails = () => {
  return (
    <div className='flex flex-col gap-8'>

      {/* Heading */}
      <div>

        <h1 className='text-3xl sm:text-4xl font-bold text-white'>
          File Details
        </h1>

        <p className='text-zinc-300 mt-3 text-sm sm:text-base leading-7'>
          Analyze extracted multimedia content.
        </p>

      </div>

      {/* File Info */}
      <div className='bg-[#1E293B] border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-lg'>

        <div>

          <h2 className='text-2xl font-semibold text-white'>
            Resume.pdf
          </h2>

          <p className='text-zinc-300 text-sm mt-2'>
            PDF • 2.4 MB
          </p>

        </div>

        <span className='bg-green-500/15 border border-green-400/20 text-green-300 px-5 py-2 rounded-full text-sm w-fit'>
          Processed
        </span>

      </div>

      {/* Summary */}
      <div className='bg-[#1E293B] border border-white/10 rounded-3xl p-6 shadow-lg'>

        <h2 className='text-2xl font-semibold text-white mb-5'>
          AI Summary
        </h2>

        <p className='text-zinc-300 leading-8 text-sm sm:text-base'>
          This document contains information about technical skills, education,
          development projects, and experience related to MERN stack development.
        </p>

      </div>

      {/* Extracted Text */}
      <div className='bg-[#1E293B] border border-white/10 rounded-3xl p-6 shadow-lg'>

        <h2 className='text-2xl font-semibold text-white mb-5'>
          Extracted Text
        </h2>

        <div className='bg-[#0F172A] border border-white/10 rounded-2xl p-5 max-h-[400px] overflow-y-auto text-zinc-300 leading-8 text-sm sm:text-base'>

          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Doloremque dignissimos nemo fugiat porro, pariatur error
          aliquid similique commodi omnis laborum.

        </div>

      </div>

    </div>
  )
}

export default FileDetails