import React, { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, CheckCircle2 } from 'lucide-react'
import { Button } from './ui/button'
import { Progress } from './ui/progress'
import { toast } from 'react-hot-toast'
import useFiles from '../hooks/useFiles'
import { Link } from 'react-router-dom'

export default function FileUploader() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState(null)
  const { uploadFile, isUploading } = useFiles()

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length === 0) {
      toast.error('Only PDF and DOCX files are allowed')
      return
    }
    const file = acceptedFiles[0]
    setUploadedFile(null)

    uploadFile({ file, onProgress: setUploadProgress }, {
      onSuccess: (data) => {
        setUploadProgress(0)
        let info = data
        if (typeof data === 'string') {
          try { info = JSON.parse(data) } catch { info = { message: data } }
        }
        
        // Extract meta
        const meta = info?.file || info?.document || info || {}
        const filename = meta.filename || file.name
        const id = meta.id || meta._id || meta.filename || filename

        setUploadedFile({ id, filename, raw: info })
        toast.success('File processed successfully!')
      },
      onError: (err) => {
        toast.error(err?.message || 'Upload failed')
        setUploadProgress(0)
      }
    })
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  })

  return (
    <div className="w-full max-w-xl mx-auto">
      <AnimatePresence mode='wait'>
        {!uploadedFile ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div
              {...getRootProps()}
              className={`
                relative overflow-hidden rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 cursor-pointer
                ${isDragActive ? 'border-primary bg-primary/5 scale-[1.01]' : 'border-border hover:border-primary/50 hover:bg-muted/30'}
              `}
            >
              <input {...getInputProps()} disabled={isUploading} />
              
              <div className="flex flex-col items-center justify-center gap-4">
                <div className={`p-4 rounded-full ${isDragActive ? 'bg-primary/20' : 'bg-muted'}`}>
                  {isUploading ? (
                    <FileText className="w-8 h-8 text-primary animate-pulse" />
                  ) : (
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">
                    {isUploading ? 'Processing Document...' : 'Upload your document'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Drag & drop or click to browse
                  </p>
                </div>
              </div>

              {uploadProgress > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
                  <motion.div 
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border rounded-2xl p-8 text-center shadow-lg"
          >
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Ready to Chat!</h3>
            <p className="text-muted-foreground mb-6">
              <span className="font-semibold text-foreground">{uploadedFile.filename}</span> has been processed.
            </p>
            
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setUploadedFile(null)}>
                Upload Another
              </Button>
              <Link to={`/chat/${encodeURIComponent(uploadedFile.id)}`}>
                <Button className="gap-2 shadow-lg shadow-primary/25">
                  Start Chatting <FileText className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}