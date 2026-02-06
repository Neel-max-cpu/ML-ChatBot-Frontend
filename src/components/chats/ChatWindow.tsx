import React from 'react'
import { Message } from './ChatContainer'
import ChatBubble from './ChatBubble'

type Props={
  messages : Message[];
}

const ChatWindow = ({messages}:Props) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg, idx) => (
        <ChatBubble key={idx} message={msg} />
      ))}
    </div>
  )
}

export default ChatWindow