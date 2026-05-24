import React, { useState } from 'react';
import { askQuestion } from '../services/chatServices';
import { toast } from 'react-toastify';
import {
  Send,
  Paperclip,
  Loader2,
  FileText,
  X
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

const Chat = () => {

  const navigate = useNavigate();

  const [question, setQuestion] = useState('');

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      type: 'ai',
      text: 'Hello 👋 Ask questions about your uploaded files.'
    }
  ]);

  const fileId = localStorage.getItem('fileId');

  const [fileName, setFileName] = useState(
    localStorage.getItem('fileName')
  );

  const handleAskQuestion = async () => {

    try {

      if (!question.trim()) return;

      if (!fileId) {

        toast.error('No uploaded file found');

        return;
      }

      // user message
      const userMessage = {
        type: 'user',
        text: question
      };

      setMessages((prev) => [
        ...prev,
        userMessage
      ]);

      const currentQuestion = question;

      setQuestion('');

      setLoading(true);

      const response = await askQuestion(
        fileId,
        currentQuestion
      );

      // ai message
      const aiMessage = {
        type: 'ai',
        text: response.answer
      };

      setMessages((prev) => {

        const updated = [
          ...prev,
          aiMessage
        ];

        setTimeout(() => {

          const chatContainer =
            document.querySelector(
              '#chat-messages'
            );

          if (chatContainer) {

            chatContainer.scrollTop =
              chatContainer.scrollHeight;
          }

        }, 100);

        return updated;
      });

    } catch (error) {

      console.error(error);

      toast.error(
        error.message ||
        'Failed to get answer'
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col h-full gap-6'>

      {/* Heading */}
      <div>

        <h1 className='text-3xl sm:text-4xl font-bold text-white'>
          AI Chat
        </h1>

        <p className='text-zinc-300 mt-3 text-sm sm:text-base leading-7'>
          Chat with uploaded files using AI assistance.
        </p>

      </div>

      {/* Chat Container */}
      <div className='flex-1 bg-[#141b26] border border-white/10 rounded-3xl p-4 sm:p-5 shadow-lg overflow-hidden'>

        <div className='h-full flex flex-col justify-between gap-5'>

          {/* Messages */}
          <div
            id='chat-messages'
            className='flex flex-col gap-5 overflow-y-auto pr-1 flex-1'
          >

            {
              messages.map((message, index) => (

                <div
                  key={index}
                  className={`px-5 py-4 rounded-2xl max-w-[90%] sm:max-w-[70%]

                  text-sm sm:text-base leading-8 whitespace-pre-wrap

                  ${message.type === 'user'
                      ? 'self-end bg-violet-500 text-white shadow-lg shadow-violet-500/10'
                      : 'self-start bg-[#0F172A] border border-white/10 text-zinc-200'
                    }`}
                >

                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p className='mb-3 last:mb-0'>
                          {children}
                        </p>
                      ),

                      li: ({ children }) => (
                        <li className='ml-5 list-disc mb-1'>
                          {children}
                        </li>
                      ),

                      strong: ({ children }) => (
                        <strong className='font-semibold text-white'>
                          {children}
                        </strong>
                      )
                    }}
                  >
                    {message.text}
                  </ReactMarkdown>

                </div>
              ))
            }

            {
              loading && (
                <div className='self-start bg-[#0F172A] border border-white/10 px-5 py-4 rounded-2xl text-zinc-300 flex items-center gap-2'>
                  <Loader2 className='w-4 h-4 animate-spin' />
                  AI is thinking...
                </div>
              )
            }

          </div>

          {/* Uploaded File Preview */}
          {
            fileName && (
              <div className='flex items-center justify-between bg-[#0F172A] border border-white/10 rounded-2xl px-4 py-3'>

                <div className='flex items-center gap-3 overflow-hidden'>

                  <div className='bg-violet-500/20 p-2 rounded-xl'>
                    <FileText className='w-5 h-5 text-violet-400' />
                  </div>

                  <div className='flex flex-col overflow-hidden'>

                    <p className='text-sm text-white truncate max-w-[220px] sm:max-w-xs'>
                      {fileName}
                    </p>

                    <p className='text-xs text-zinc-400'>
                      Uploaded file
                    </p>

                  </div>

                </div>

                {/* Remove file */}
                <button
                  onClick={() => {

                    localStorage.removeItem(
                      'fileId'
                    );

                    localStorage.removeItem(
                      'fileName'
                    );

                    setFileName(null);

                    toast.success(
                      'File removed'
                    );
                  }}
                  className='text-zinc-400 hover:text-red-400 transition-all duration-300'
                >
                  <X className='w-4 h-4' />
                </button>

              </div>
            )
          }

          {/* Input */}
          <div className='flex items-center gap-3 pt-2'>

            {/* Upload Button */}
            <button
              type='button'
              onClick={() => navigate('/upload')}
              className='bg-[#0F172A] border border-white/10 hover:border-violet-400 p-4 rounded-2xl transition-all duration-300'
            >
              <Paperclip className='w-5 h-5 text-zinc-300' />
            </button>

            {/* Input */}
            <input
              type='text'
              placeholder='Ask something about your file...'
              className='flex-1 bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 outline-none text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-violet-400 transition-all duration-300'
              value={question}
              onChange={(e) => setQuestion(e.target.value)}

              onKeyDown={(e) => {
                if (e.key === 'Enter' && !loading) {
                  handleAskQuestion();
                }
              }}
            />

            {/* Send Button */}
            <button
              type='button'
              onClick={handleAskQuestion}
              disabled={loading}
              className='bg-violet-500 hover:bg-violet-400 text-white p-4 rounded-2xl transition-all duration-300 shadow-lg shadow-violet-500/10 disabled:opacity-50'
            >
              {
                loading
                  ? <Loader2 className='w-5 h-5 animate-spin' />
                  : <Send className='w-5 h-5' />
              }
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Chat;