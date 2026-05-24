import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  getRecentUploads,
  getChatHistory
} from '../services/fileServices';

const Dashboard = () => {

  const [recentUploads, setRecentUploads] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {

    const fetchDashboardData = async () => {

      try {

        setLoading(true);

        const uploadsResult =
          await getRecentUploads();

        const chatsResult =
          await getChatHistory();

        if (uploadsResult?.success) {

          setRecentUploads(
            uploadsResult.files || []
          );
        }

        if (chatsResult?.success) {

          setChatHistory(
            chatsResult.chats || []
          );
        }

      } catch (error) {

        console.error(
          'Dashboard Error:',
          error
        );

        setError(
          error.message ||
          'Failed to load dashboard'
        );

      } finally {

        setLoading(false);
      }
    };

    fetchDashboardData();

  }, []);

  if (loading) {

    return (
      <div className='flex items-center justify-center h-[60vh]'>
        <div className='text-zinc-300 text-lg'>
          Loading Dashboard...
        </div>
      </div>
    );
  }

  if (error) {

    return (
      <div className='flex items-center justify-center h-[60vh]'>
        <div className='text-red-400 text-lg'>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-8'>

      {/* Heading */}
      <div>

        <h1 className='text-3xl sm:text-4xl font-bold text-white'>
          Dashboard
        </h1>

        <p className='text-zinc-300 mt-3 text-sm sm:text-base leading-7'>
          Welcome to VectorFlow AI Platform.
        </p>

      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'>

        <div className='bg-[#171f2b] border border-white/10 rounded-2xl p-6 shadow-lg'>

          <h2 className='text-zinc-300 text-sm'>
            Recent Uploads
          </h2>

          <p className='text-4xl font-bold mt-4 text-white'>
            {recentUploads.length}
          </p>

        </div>

        <div className='bg-[#171f2b] border border-white/10 rounded-2xl p-6 shadow-lg'>

          <h2 className='text-zinc-300 text-sm'>
            Processed Files
          </h2>

          <p className='text-4xl font-bold mt-4 text-white'>
            {
              recentUploads.filter(
                file =>
                  file.processingStatus === 'completed'
              ).length
            }
          </p>

        </div>

        <div className='bg-[#171f2b] border border-white/10 rounded-2xl p-6 shadow-lg'>

          <h2 className='text-zinc-300 text-sm'>
            AI Conversations
          </h2>

          <p className='text-4xl font-bold mt-4 text-white'>
            {chatHistory.length}
          </p>

        </div>

      </div>

      {/* Main Content */}
      <div className='grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr] gap-5'>

        {/* Recent Uploads */}
        <div className='bg-[#171f2b] border border-white/10 rounded-2xl p-6 shadow-lg'>

          <div className='mb-6'>

            <h2 className='text-xl font-semibold text-white'>
              Recent Uploads
            </h2>

            <p className='text-zinc-400 text-sm mt-1'>
              Latest uploaded files
            </p>

          </div>

          <div className='flex flex-col gap-4'>

            {
              recentUploads.length > 0 ? (

                recentUploads.map((file) => (

                  <div
                    key={file._id}
                    className='bg-[#0F172A] border border-white/5 rounded-xl px-4 py-4 flex justify-between items-center'
                  >

                    <div>

                      <h3 className='text-white font-medium'>
                        {file.originalName}
                      </h3>

                      <p className='text-zinc-400 text-sm'>
                        {
                          file.fileType?.split('/')[1] ||
                          file.fileType
                        }
                      </p>

                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium

                      ${
                        file.processingStatus === 'completed'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-yellow-500/10 text-yellow-300'
                      }`}
                    >
                      {file.processingStatus}
                    </span>

                  </div>

                ))

              ) : (

                <p className='text-zinc-500'>
                  No uploads found
                </p>

              )
            }

          </div>

        </div>

        {/* Recent Chats */}
        <div className='bg-[#171f2b] border border-white/10 rounded-2xl p-6 shadow-lg'>

          <div className='mb-6'>

            <h2 className='text-xl font-semibold text-white'>
              Recent Chats
            </h2>

            <p className='text-zinc-400 text-sm mt-1'>
              Latest AI conversations
            </p>

          </div>

          <div className='flex flex-col gap-4'>

            {
              chatHistory.length > 0 ? (

                chatHistory.map((chat) => (

                  <div
                    key={chat._id}
                    className='bg-[#0F172A] border border-white/5 rounded-xl p-4'
                  >

                    <p className='text-zinc-200 text-sm font-medium'>
                      {chat.question}
                    </p>

                    <p className='text-zinc-500 text-xs mt-2 line-clamp-2'>
                      {
                        chat.answer ||
                        'No answer available'
                      }
                    </p>

                  </div>

                ))

              ) : (

                <p className='text-zinc-500'>
                  No conversations yet
                </p>

              )
            }

          </div>

          {/* Quick Actions */}
          <div className='mt-8'>

            <h3 className='text-white font-medium mb-4'>
              Quick Actions
            </h3>

            <div className='flex flex-col gap-3'>

              <button
                onClick={() => navigate('/upload')}
                className='bg-violet-500 hover:bg-violet-400 text-white py-3 rounded-xl text-sm font-medium transition-all duration-300'
              >
                Upload New File
              </button>

              <button
                onClick={() => navigate('/chat')}
                className='bg-[#0F172A] hover:bg-[#111827] border border-white/10 text-zinc-200 py-3 rounded-xl text-sm font-medium transition-all duration-300'
              >
                Start AI Chat
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;