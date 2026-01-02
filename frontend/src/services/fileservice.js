import api from './api'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const fileService = {
  getFiles: async () => {
    // try common endpoints, fallback to empty array on error
    try {
      const res = await api.get('/files')
      return res.data
    } catch (e) {
      try {
        const res2 = await api.get('/api/files')
        return res2.data
      } catch (err) {
        return []
      }
    }
  },

  uploadFile: (file, onProgress) => {
    // Use XHR to provide progress events
    return new Promise((resolve, reject) => {
      const form = new FormData()
      form.append('file', file)

      const xhr = new XMLHttpRequest()
      const url = `${API_URL.replace(/\/$/, '')}/upload`
      xhr.open('POST', url)

      // Attach auth token if present
      try {
        const token = localStorage.getItem('authToken')
        if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`)
      } catch (e) {
        // ignore
      }

      xhr.upload.onprogress = (e) => {
        if (!e.lengthComputable) return
        const percent = Math.round((e.loaded * 100) / e.total)
        if (typeof onProgress === 'function') onProgress(percent)
      }

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const text = xhr.responseText
          try {
            const json = JSON.parse(text)
            resolve(json)
          } catch {
            resolve(text)
          }
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}: ${xhr.statusText}`))
        }
      }

      xhr.onerror = () => {
        reject(new Error('Network error during file upload'))
      }

      xhr.send(form)
    })
  },

  deleteFile: async (fileId) => {
    try {
      const res = await api.delete(`/files/${fileId}`)
      return res.data
    } catch (e) {
      // try alternate path
      const res2 = await api.delete(`/api/files/${fileId}`).catch(() => null)
      return res2 ? res2.data : null
    }
  },
}

export default fileService
