import React from 'react'
import UploadBox from '../components/UploadBox'

const Upload = () => {
  return (
    <div className='flex flex-col gap-8'>

      <div>

        <h1 className='text-3xl sm:text-4xl font-bold text-white'>
          Upload Files
        </h1>

        <p className='text-zinc-300 mt-3 text-sm sm:text-base leading-7'>
          Upload multimedia files for AI processing.
        </p>

      </div>

      <UploadBox />

    </div>
  )
}

export default Upload