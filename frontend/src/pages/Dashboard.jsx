import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Plus, MessageSquare, Clock } from 'lucide-react'
import Navbar from '../components/Navbar'
import useFiles from '../hooks/useFiles'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'

export default function Dashboard() {
  const { files = [], isLoading } = useFiles()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Manage your documents and chats</p>
          </div>
          <Link to="/upload">
            <Button className="shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4 mr-2" /> Upload New
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="h-40 rounded-xl bg-muted/50 animate-pulse" />)}
          </div>
        ) : files.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-muted rounded-xl bg-muted/5">
            <div className="bg-muted rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-1">No documents yet</h3>
            <p className="text-muted-foreground mb-6">Upload your first PDF to get started</p>
            <Link to="/upload">
              <Button variant="outline">Upload Document</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {files.map((f, idx) => {
              const id = f.id || f._id || f.filename || `file-${idx}`
              const filename = f.filename || id
              
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 border-border/60 hover:border-primary/50">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg group-hover:scale-105 transition-transform">
                          <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                      </div>
                      
                      <h3 className="font-semibold text-lg truncate mb-1" title={filename}>
                        {filename}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
                        <Clock className="w-3 h-3" />
                        <span>Just now</span>
                      </div>

                      <Link to={`/chat/${encodeURIComponent(id)}`}>
                        <Button className="w-full gap-2 group-hover:bg-primary group-hover:text-primary-foreground">
                          <MessageSquare className="w-4 h-4" />
                          Chat Now
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}