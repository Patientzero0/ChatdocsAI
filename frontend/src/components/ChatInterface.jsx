import React, { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import ReactMarkdown from 'react-markdown' // Assuming you might have this, if not plain text is fine
import Navbar from '../components/Navbar'
import useChat from '../hooks/useChat'
import { Button } from '../components/ui/button'

export default function Chat() {
  const { fileId } = useParams()
  const navigate = useNavigate()
  const { sendMessage } = useChat()
  
  const [messages, setMessages] = useState([
    { id: 'intro', author: 'bot', text: 'Hello! I am ready to answer questions about your document.' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const idOrFilename = decodeURIComponent(fileId || '')

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = async (e) => {
    e?.preventDefault()
    if (!input.trim() || isTyping) return

    const userText = input.trim()
    setInput('')
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now(), author: 'user', text: userText }])
    setIsTyping(true)

    try {
      const res = await sendMessage(idOrFilename, userText)
      const replyText = res?.reply || "I couldn't find an answer in the document."
      
      setMessages(prev => [...prev, { id: Date.now() + 1, author: 'bot', text: replyText }])
    } catch (err) {
      toast.error('Failed to get response')
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        author: 'bot', 
        text: 'Sorry, I encountered an error processing your request.',
        isError: true 
      }])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <Navbar />
      
      {/* Header for Chat */}
      <div className="border-b bg-card/50 backdrop-blur-sm px-6 py-3 flex items-center gap-4 sticky top-16 z-40">
        <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="font-semibold text-sm">Chatting with</h2>
          <p className="text-xs text-muted-foreground truncate max-w-[200px] md:max-w-md">
            {idOrFilename}
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
        <div className="max-w-3xl mx-auto space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${m.author === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                  ${m.author === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border'}
                `}>
                  {m.author === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                <div className={`
                  max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm
                  ${m.author === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                    : 'bg-card border border-border text-card-foreground rounded-tl-sm'}
                  ${m.isError ? 'border-destructive/50 bg-destructive/10 text-destructive' : ''}
                `}>
                  {/* If you have react-markdown installed, use it here. Otherwise plain text */}
                  {/* <ReactMarkdown>{m.text}</ReactMarkdown> */}
                  <div className="whitespace-pre-wrap">{m.text}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center border">
                <Bot className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-1">
                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background border-t">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about this document..."
              className="w-full bg-muted/50 border border-input hover:border-primary/50 focus:border-primary rounded-full px-6 py-4 pr-12 outline-none transition-all shadow-sm focus:shadow-md focus:bg-background"
              disabled={isTyping}
            />
            <Button 
              type="submit" 
              size="icon"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 rounded-full w-10 h-10 transition-all active:scale-95"
            >
              {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </form>
          <p className="text-center text-xs text-muted-foreground mt-2">
            AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>
    </div>
  )
}