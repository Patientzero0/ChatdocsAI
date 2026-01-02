import React, { useState, useRef, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useParams, useNavigate, Link } from 'react-router-dom'
import useChat from '../hooks/useChat'
import useFiles from '../hooks/useFiles'
import { toast } from 'react-hot-toast'
import { Button } from '../components/ui/button'
import { ArrowLeft, Send, Bot, User, Loader2, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Chat() {
  const { fileId } = useParams()
  const navigate = useNavigate()
  // decode in case filename has spaces/special chars
  const idOrFilename = decodeURIComponent(fileId || '')
  
  const { sendMessage } = useChat()
  const { files = [], isLoading: filesLoading } = useFiles()

  const [messages, setMessages] = useState([
    { id: 'intro', author: 'bot', text: 'Hello! Ask me anything about the document on the left.' },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [fileMeta, setFileMeta] = useState(null)
  
  // Ref for auto-scrolling chat
  const messagesEndRef = useRef(null)

  // Find file metadata from the loaded files list
  useEffect(() => {
    if (files && files.length > 0) {
      const found = files.find(f => 
        (f.id && String(f.id) === idOrFilename) || 
        (f.filename && f.filename === idOrFilename) ||
        (f.name && f.name === idOrFilename)
      )
      
      if (found) setFileMeta(found)
      else {
        // Fallback: try partial match
        const partial = files.find(f => (f.filename || f.name || '').includes(idOrFilename))
        if (partial) setFileMeta(partial)
      }
    }
  }, [files, idOrFilename])

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending])

  const handleSend = async (e) => {
    e?.preventDefault()
    const text = input?.trim()
    if (!text || sending) return

    const userMsg = { id: Date.now(), author: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setSending(true)

    try {
      // Use the filename or ID to query the backend
      const res = await sendMessage(fileMeta?.filename || idOrFilename, text)
      const replyText = res?.reply || 'I could not find an answer in the document.'
      
      setMessages(prev => [...prev, { id: Date.now() + 1, author: 'bot', text: replyText }])
    } catch (err) {
      const msg = err?.message || 'Failed to get answer'
      toast.error(msg)
      setMessages(prev => [...prev, { id: Date.now() + 1, author: 'bot', text: "Error: " + msg, isError: true }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background via-muted/40 to-background">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-2 py-8">
        <div className="w-full max-w-2xl bg-card/80 rounded-3xl shadow-xl border border-border p-0 md:p-8 flex flex-col h-[80vh]">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3 md:px-0 md:py-0 md:mb-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2 className="font-semibold text-base truncate max-w-[200px] md:max-w-md">
              {fileMeta?.filename || idOrFilename}
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
            <div className="space-y-6">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${m.author === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
                      ${m.author === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border'}`}
                    >
                      {m.author === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
                      ${m.author === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-card border text-card-foreground rounded-tl-none'}
                      ${m.isError ? 'bg-red-50 text-red-600 border-red-200' : ''}`}
                    >
                      <p className="whitespace-pre-wrap">{m.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {sending && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted border flex items-center justify-center mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-card border rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}/>
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}/>
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}/>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
          <div className="p-4 border-t border-border bg-background/80 backdrop-blur-sm">
            <form onSubmit={handleSend} className="relative flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="w-full pl-6 pr-12 py-3 rounded-full border bg-muted/30 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                disabled={sending}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="rounded-full w-10 h-10"
                disabled={!input.trim() || sending}
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}