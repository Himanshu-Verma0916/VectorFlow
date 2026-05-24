import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

import { uploadFile } from '../services/fileServices';

const UploadBox = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleFileSubmit = async () => {

    try {

      const fileInput = document.createElement('input');

      fileInput.type = 'file';

      fileInput.accept =
        '.pdf,image/*,audio/*,video/*';

      fileInput.onchange = async (event) => {

        try {

          const file = event.target.files[0];

          if (!file) return;

          setLoading(true);

          const response = await uploadFile(file);

          if (response.success) {

            toast.success(
              'File uploaded successfully. You can start chatting now!'
            );

            // navigate('/chat', {
            //   state: {
            //     fileId: response.file._id
            //   }
            // });
            localStorage.setItem(
              'fileId',
              response.file._id
            );
            localStorage.setItem(
              'fileName',
              response.file.originalName
            );

            navigate('/chat');

          } else {

            toast.error(
              response.message || 'Upload failed'
            );
          }

        } catch (error) {

          console.error(error);

          toast.error(
            error.message || 'Failed to upload file'
          );

        } finally {

          setLoading(false);
        }
      };

      fileInput.click();

    } catch (error) {

      console.error('Error uploading file:', error);

      toast.error('Failed to upload file');

      setLoading(false);
    }
  };

  return (
    <div className='bg-[#151c29] border border-dashed border-violet-400/40 rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[320px] shadow-lg'>

      <h2 className='text-3xl font-bold text-white mb-4'>
        Upload Your File
      </h2>

      <p className='text-zinc-300 text-sm sm:text-base mb-8 max-w-md leading-7'>
        Supports PDF, Images, Audio and Video files
      </p>

      <button
        onClick={handleFileSubmit}
        type='button'
        disabled={loading}
        className='bg-violet-500 hover:bg-violet-400 px-6 py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-300 shadow-lg shadow-violet-500/10 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2'
      >

        {
          loading ? (
            <>
              <Loader2 className='w-5 h-5 animate-spin' />
              Uploading...
            </>
          ) : (
            'Choose File'
          )
        }

      </button>

    </div>
  );
};

export default UploadBox;