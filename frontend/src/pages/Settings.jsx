import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Moon, Sun, User } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import Navbar from '../components/Navbar'
import ThemeSwitcher from '../components/ThemeSwitcher'
import { useAuthContext } from '../context/AuthContext'

export default function Settings() {
  const navigate = useNavigate()
  const { user, logout } = useAuthContext()

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout()
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-8">Settings</h1>

          {/* Profile Section */}
          <Card className="p-8 mb-6">
            <div className="flex items-center gap-4 mb-6">
              {user?.avatar ? (
                <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full border shadow" />
              ) : (
                <div className="p-3 bg-primary/10 rounded-lg">
                  <User className="w-8 h-8 text-primary" />
                </div>
              )}
              <div>
                <h2 className="text-xl font-semibold">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Edit Profile
            </Button>
          </Card>

          {/* Theme Section */}
          <Card className="p-8 mb-6">
            <h2 className="text-xl font-semibold mb-4">Appearance</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred theme
                </p>
              </div>
              <ThemeSwitcher />
            </div>
          </Card>

          {/* Preferences Section */}
          <Card className="p-8 mb-6">
            <h2 className="text-xl font-semibold mb-4">Preferences</h2>
            <div className="space-y-4">
              {[
                {
                  label: 'Email Notifications',
                  description: 'Receive updates about document processing',
                },
                {
                  label: 'Auto-save Chats',
                  description: 'Automatically save chat conversations',
                },
              ].map((pref, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium">{pref.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {pref.description}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    className="w-4 h-4 cursor-pointer"
                    defaultChecked
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="p-8 border-red-200 bg-red-50/50 dark:bg-red-950/20">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Danger Zone
            </h2>
            <Button
              onClick={handleLogout}
              variant="destructive"
              className="gap-2 w-full"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}