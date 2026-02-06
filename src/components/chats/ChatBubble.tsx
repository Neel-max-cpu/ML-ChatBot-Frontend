import React from 'react'
import { Message } from './ChatContainer'

const ChatBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === "user";
  return (
     <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] px-4 py-2 rounded-lg text-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        {message.text}
      </div>
    </div>
  )
}

export default ChatBubble