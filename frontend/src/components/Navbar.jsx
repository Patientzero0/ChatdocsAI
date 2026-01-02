import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Settings, LogOut, Sparkles } from 'lucide-react'
import { Button } from './ui/button'
import ThemeSwitcher from './ThemeSwitcher'
import { useAuthContext } from '../context/AuthContext'

export default function Navbar() {
  const navigate = useNavigate()
  const { logout } = useAuthContext()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-primary/10 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 dark:to-blue-400">
            ChatDocs
          </span>
        </motion.div>

        <div className="flex gap-2 items-center">
          <ThemeSwitcher />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/settings')}
            className="hover:bg-muted"
          >
            <Settings className="w-5 h-5" />
          </Button>

          <div className="h-6 w-px bg-border mx-2" />

          <Button
            onClick={handleLogout}
            variant="ghost"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </motion.nav>
  )
}