import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    itemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },

    subtotal: (state) => {
      return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
    },

    tax: (state) => {
      // 18% VAT (Rwanda tax rate)
      return state.subtotal * 0.18
    },

    shipping: (state) => {
      // Free shipping for orders over 50000 RWF, otherwise 2000 RWF
      return state.subtotal > 50000 ? 0 : 2000
    },

    total: (state) => {
      return state.subtotal + state.tax + state.shipping
    },

    isInCart: (state) => {
      return (productId) => state.items.some(item => item.id === productId)
    },

    getItemQuantity: (state) => {
      return (productId) => {
        const item = state.items.find(item => item.id === productId)
        return item ? item.quantity : 0
      }
    }
  },

  actions: {
    addToCart(product, quantity = 1) {
      const existingItem = this.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: quantity,
          category: product.category
        })
      }
      
      this.saveToLocalStorage()
    },

    removeFromCart(productId) {
      const index = this.items.findIndex(item => item.id === productId)
      if (index > -1) {
        this.items.splice(index, 1)
        this.saveToLocalStorage()
      }
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          item.quantity = quantity
          this.saveToLocalStorage()
        }
      }
    },

    incrementQuantity(productId) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        item.quantity += 1
        this.saveToLocalStorage()
      }
    },

    decrementQuantity(productId) {
      const item = this.items.find(item => item.id === productId)
      if (item && item.quantity > 1) {
        item.quantity -= 1
        this.saveToLocalStorage()
      } else if (item && item.quantity === 1) {
        this.removeFromCart(productId)
      }
    },

    clearCart() {
      this.items = []
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      try {
        localStorage.setItem('kigali-tech-cart', JSON.stringify(this.items))
      } catch (error) {
        console.error('Failed to save cart to localStorage:', error)
      }
    },

    loadFromLocalStorage() {
      try {
        const savedCart = localStorage.getItem('kigali-tech-cart')
        if (savedCart) {
          this.items = JSON.parse(savedCart)
        }
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error)
        this.items = []
      }
    },

    // Calculate estimated delivery time (in days)
    getEstimatedDelivery() {
      const baseDeliveryDays = 3
      const additionalDays = this.items.length > 5 ? 2 : 0
      return baseDeliveryDays + additionalDays
    }
  }
})
