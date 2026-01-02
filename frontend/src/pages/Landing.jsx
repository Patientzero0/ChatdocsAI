import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Upload, Zap, Shield } from 'lucide-react'
import { useAuthContext } from '../context/AuthContext'
import ThemeSwitcher from '../components/ThemeSwitcher'

// Reusing your simple button style locally if needed
const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 active:scale-95"
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground"
  }
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

export default function Landing() {
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuthContext()

  const handleQuickDemo = () => {
    login({ email: 'demo@example.com', password: 'demo' }, {
      onSuccess: () => navigate('/dashboard')
    })
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tight">ChatDocs AI</div>
        <div className="flex gap-4 items-center">
          <ThemeSwitcher />
          {!isAuthenticated && (
            <Button variant="ghost" onClick={() => navigate('/auth')}>Login</Button>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary text-sm text-secondary-foreground backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Powered by Gemini 2.5 Pro
          </motion.div>

          <motion.h1 variants={item} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
            Chat with your <br/>
            <span className="text-primary">Documents</span>
          </motion.h1>

          <motion.p variants={item} className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Stop scrolling through endless pages. Upload PDFs or Docs and get instant, accurate answers using advanced AI.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Button onClick={() => navigate('/dashboard')} className="w-full sm:w-auto">
                Go to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <>
                <Button onClick={() => navigate('/auth')} className="w-full sm:w-auto">
                  Get Started Free
                </Button>
                <Button variant="outline" onClick={handleQuickDemo} className="w-full sm:w-auto">
                  Try Live Demo
                </Button>
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mt-24"
        >
          {[
            { icon: Upload, title: 'Easy Upload', desc: 'Drag & drop PDF and DOCX files securely.' },
            { icon: Zap, title: 'Instant Analysis', desc: 'Get summaries and key insights in seconds.' },
            { icon: Shield, title: 'Secure & Private', desc: 'Your documents are processed securely.' },
          ].map((feature, i) => (
            <div key={i} className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}