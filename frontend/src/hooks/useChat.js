import { useState } from 'react'
import chatService from '../services/chatservice'

// Minimal chat hook stub — expand as needed
export default function useChat() {
  const [messages, setMessages] = useState([])

  const sendMessage = async (fileId, text) => {
    const res = await chatService.sendMessage(fileId, text)
    // append reply or update state as appropriate
    setMessages((m) => [...m, { id: Date.now(), text: res?.reply || text }])
    return res
  }

  return {
    messages,
    sendMessage,
  }
}
