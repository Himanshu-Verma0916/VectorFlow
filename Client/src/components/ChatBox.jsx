import React, { useState } from 'react'

const ChatBox = () => {

  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])

  const handleAskQuestion = () => {

    if (!question.trim()) return

    const userMessage = {
      type: 'user',
      text: question
    }

    setMessages((prev) => [...prev, userMessage])

    const aiMessage = {
      type: 'ai',
      text: 'AI response will appear here...'
    }

    setMessages((prev) => [...prev, aiMessage])

    setQuestion('')
  }

  return (
    <div className='bg-[#1E293B] rounded-3xl border border-white/10 h-full flex flex-col overflow-hidden shadow-lg'>

      {/* Header */}
      <div className='p-5 border-b border-white/10'>

        <h2 className='text-xl font-semibold text-white'>
          AI Chat
        </h2>

      </div>

      {/* Messages */}
      <div className='flex-1 overflow-y-auto p-4 flex flex-col gap-5'>

        {
          messages.length === 0 ? (
            <p className='text-zinc-300 text-sm leading-7'>
              Ask questions about uploaded files...
            </p>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] sm:max-w-[75%] px-5 py-4 rounded-2xl text-sm sm:text-base leading-7 break-words
                ${message.type === 'user'
                    ? 'bg-violet-500 text-white self-end shadow-lg shadow-violet-500/10'
                    : 'bg-[#0F172A] border border-white/10 text-zinc-200 self-start'
                  }`}
              >
                {message.text}
              </div>
            ))
          )
        }

      </div>

      {/* Input */}
      <div className='p-4 border-t border-white/10 flex flex-col sm:flex-row gap-3'>

        <input
          type='text'
          placeholder='Ask something about your file...'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className='flex-1 bg-[#0F172A] border border-white/10 rounded-2xl px-5 py-4 outline-none text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-violet-400 transition-all duration-300'
        />

        <button
          onClick={handleAskQuestion}
          className='bg-violet-500 hover:bg-violet-400 text-white px-6 py-4 rounded-2xl text-sm sm:text-base font-medium transition-all duration-300 shadow-lg shadow-violet-500/10'
        >
          Send
        </button>

      </div>

    </div>
  )
}

export default ChatBox