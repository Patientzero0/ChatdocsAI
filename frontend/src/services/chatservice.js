import api from './api'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const chatService = {
  getChats: async () => {
    try {
      const res = await api.get('/chats')
      return res.data
    } catch (e) {
      return []
    }
  },

  sendMessage: async (filename, message) => {
    // Map to /ask-doc?filename=...&question=...
    const encodedFilename = encodeURIComponent(filename)
    const encodedQuestion = encodeURIComponent(message)
    const url = `${API_URL.replace(/\/$/, '')}/ask-doc?filename=${encodedFilename}&question=${encodedQuestion}`

    const resp = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'text/plain, application/json',
        Authorization: localStorage.getItem('authToken') ? `Bearer ${localStorage.getItem('authToken')}` : undefined,
      },
    })

    if (!resp.ok) {
      const txt = await resp.text().catch(() => null)
      throw new Error(`Ask failed: ${resp.status} ${resp.statusText} ${txt || ''}`)
    }

    const text = await resp.text()
    // return consistent shape used by useChat
    return { reply: text }
  },

  // optional: fetch single chat
  getChatByFile: async (fileId) => {
    try {
      const res = await api.get(`/chats/${fileId}`)
      return res.data
    } catch (e) {
      // fallback: return empty chat
      return { id: fileId, messages: [] }
    }
  },
}

export default chatService
