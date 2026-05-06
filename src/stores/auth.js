import { defineStore } from 'pinia'
import axios from 'axios'

// Mock user data for demonstration
const mockUsers = [
  {
    id: 1,
    email: 'user@example.com',
    password: 'password123',
    name: 'John Doe',
    phone: '+250788123456',
    address: {
      street: 'KG 123 Ave',
      city: 'Kigali',
      province: 'Kigali',
      country: 'Rwanda',
      postalCode: '12345'
    }
  },
  {
    id: 2,
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    phone: '+250787654321',
    address: {
      street: 'KN 456 St',
      city: 'Kigali',
      province: 'Kigali',
      country: 'Rwanda',
      postalCode: '67890'
    },
    role: 'admin'
  }
]

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    loading: false,
    error: null,
    orders: []
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin',
    userFullName: (state) => state.user ? `${state.user.name}` : '',
    userAddress: (state) => state.user?.address || null
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Find user in mock data
        const user = mockUsers.find(u => u.email === email && u.password === password)
        
        if (user) {
          // Create mock JWT token
          const token = btoa(JSON.stringify({ 
            id: user.id, 
            email: user.email, 
            exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
          }))
          
          this.user = { ...user }
          delete this.user.password // Remove password from user object
          this.token = token
          
          this.saveToLocalStorage()
          this.loadUserOrders()
          
          return { success: true, user: this.user }
        } else {
          this.error = 'Invalid email or password'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = 'Login failed. Please try again.'
        console.error('Login error:', error)
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      this.error = null
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Check if user already exists
        const existingUser = mockUsers.find(u => u.email === userData.email)
        if (existingUser) {
          this.error = 'User with this email already exists'
          return { success: false, error: this.error }
        }
        
        // Create new user
        const newUser = {
          id: mockUsers.length + 1,
          email: userData.email,
          password: userData.password,
          name: userData.name,
          phone: userData.phone || '',
          address: userData.address || {
            street: '',
            city: '',
            province: '',
            country: 'Rwanda',
            postalCode: ''
          }
        }
        
        // In a real app, this would be saved to a database
        mockUsers.push(newUser)
        
        // Auto-login after registration
        return await this.login(userData.email, userData.password)
      } catch (error) {
        this.error = 'Registration failed. Please try again.'
        console.error('Registration error:', error)
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.orders = []
      this.clearFromLocalStorage()
    },

    async updateProfile(profileData) {
      this.loading = true
      this.error = null
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Update user data
        this.user = { ...this.user, ...profileData }
        this.saveToLocalStorage()
        
        return { success: true }
      } catch (error) {
        this.error = 'Failed to update profile. Please try again.'
        console.error('Profile update error:', error)
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async changePassword(currentPassword, newPassword) {
      this.loading = true
      this.error = null
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // In a real app, this would validate current password and update in database
        // For demo, we'll just simulate success
        return { success: true }
      } catch (error) {
        this.error = 'Failed to change password. Please try again.'
        console.error('Password change error:', error)
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    loadUserOrders() {
      try {
        const savedOrders = localStorage.getItem(`kigali-tech-orders-${this.user.id}`)
        if (savedOrders) {
          this.orders = JSON.parse(savedOrders)
        }
      } catch (error) {
        console.error('Failed to load user orders:', error)
        this.orders = []
      }
    },

    addOrder(order) {
      if (this.user) {
        const newOrder = {
          ...order,
          id: Date.now(),
          userId: this.user.id,
          createdAt: new Date().toISOString(),
          status: 'processing'
        }
        
        this.orders.unshift(newOrder)
        this.saveOrdersToLocalStorage()
        
        return newOrder
      }
      return null
    },

    saveOrdersToLocalStorage() {
      try {
        if (this.user) {
          localStorage.setItem(`kigali-tech-orders-${this.user.id}`, JSON.stringify(this.orders))
        }
      } catch (error) {
        console.error('Failed to save orders to localStorage:', error)
      }
    },

    saveToLocalStorage() {
      try {
        localStorage.setItem('kigali-tech-auth', JSON.stringify({
          user: this.user,
          token: this.token
        }))
      } catch (error) {
        console.error('Failed to save auth to localStorage:', error)
      }
    },

    loadFromLocalStorage() {
      try {
        const savedAuth = localStorage.getItem('kigali-tech-auth')
        if (savedAuth) {
          const authData = JSON.parse(savedAuth)
          
          // Check if token is still valid (not expired)
          if (authData.token) {
            const tokenData = JSON.parse(atob(authData.token))
            if (tokenData.exp > Date.now()) {
              this.user = authData.user
              this.token = authData.token
              this.loadUserOrders()
            } else {
              // Token expired, clear auth
              this.clearFromLocalStorage()
            }
          }
        }
      } catch (error) {
        console.error('Failed to load auth from localStorage:', error)
        this.clearFromLocalStorage()
      }
    },

    clearFromLocalStorage() {
      try {
        localStorage.removeItem('kigali-tech-auth')
      } catch (error) {
        console.error('Failed to clear auth from localStorage:', error)
      }
    },

    // Initialize auth state on app load
    init() {
      this.loadFromLocalStorage()
    }
  }
})
