import api from './api' // <-- added import so module evaluates without ReferenceError

const authService = {
  // Generate a random name
  randomName: () => {
    const firstNames = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Avery', 'Skyler']
    const lastNames = ['Smith', 'Lee', 'Patel', 'Kim', 'Garcia', 'Brown', 'Nguyen', 'Singh', 'Chen', 'Martinez']
    const first = firstNames[Math.floor(Math.random() * firstNames.length)]
    const last = lastNames[Math.floor(Math.random() * lastNames.length)]
    return `${first} ${last}`
  },

  // Generate a random avatar (using DiceBear Avatars API)
  randomAvatar: () => {
    const seed = Math.random().toString(36).substring(2, 10)
    return `https://api.dicebear.com/7.x/thumbs/svg?seed=${seed}`
  },

  // Mock Register user
  register: async (email, password, name) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || authService.randomName(),
      email: email,
      avatar: authService.randomAvatar(),
    }
    const mockToken = 'mock_token_' + Date.now()
    localStorage.setItem('authToken', mockToken)
    localStorage.setItem('user', JSON.stringify(mockUser))
    return {
      user: mockUser,
      token: mockToken,
    }
  },

  // Mock Login user
  login: async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: authService.randomName(),
      email: email,
      avatar: authService.randomAvatar(),
    }
    const mockToken = 'mock_token_' + Date.now()
    localStorage.setItem('authToken', mockToken)
    localStorage.setItem('user', JSON.stringify(mockUser))
    return {
      user: mockUser,
      token: mockToken,
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  // Update profile
  updateProfile: async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const updated = { ...authService.getCurrentUser(), ...userData }
    localStorage.setItem('user', JSON.stringify(updated))
    return updated
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken')
  },
}

export default authService