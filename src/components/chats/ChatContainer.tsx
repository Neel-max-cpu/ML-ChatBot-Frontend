'use client'
import { API_PATHS } from '@/utils/apiPaths';
import axiosInstance from '@/utils/axiosInstance';
import React, { useState } from 'react'
import ChatWindow from './ChatWindow';
import ChatInput from './ChatInput';


export type Message = {
  role: "user" | "bot";
  text: string;
};

const ChatContainer = () => {
  const [messages, setMessages] = useState<Message[]>([
    // default message on start up ----
    { role: "bot", text: "Hi 👋 How can I help you today?" }
  ]);

  const sendMessage = async (text: string) => {
    const userMsg: Message = { role: "user", text };
    setMessages(prev => [...prev, userMsg]);

    try {      
      const response = await axiosInstance.post(API_PATHS.CHAT.CHAT, {
        message: text
      });

      const data = await response.data;

      const botMsg: Message = {
        role: "bot",
        text: data.reply ?? "Something went wrong"
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.log("error", e);
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Server not reachable 😕" }
      ]);
    }
  };


  return (
    <div className="flex flex-col h-full">
      <ChatWindow messages={messages} />
      <ChatInput onSend={sendMessage} />
    </div>
  )
}

export default ChatContainer