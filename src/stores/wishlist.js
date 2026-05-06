import { defineStore } from 'pinia'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    itemCount: (state) => state.items.length,

    isInWishlist: (state) => {
      return (productId) => state.items.some(item => item.id === productId)
    },

    getWishlistItem: (state) => {
      return (productId) => state.items.find(item => item.id === productId)
    }
  },

  actions: {
    addToWishlist(product) {
      if (!this.isInWishlist(product.id)) {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          description: product.description,
          addedAt: new Date().toISOString()
        })
        this.saveToLocalStorage()
        return true
      }
      return false
    },

    removeFromWishlist(productId) {
      const index = this.items.findIndex(item => item.id === productId)
      if (index > -1) {
        this.items.splice(index, 1)
        this.saveToLocalStorage()
        return true
      }
      return false
    },

    toggleWishlist(product) {
      if (this.isInWishlist(product.id)) {
        this.removeFromWishlist(product.id)
        return false // Removed from wishlist
      } else {
        this.addToWishlist(product)
        return true // Added to wishlist
      }
    },

    clearWishlist() {
      this.items = []
      this.saveToLocalStorage()
    },

    moveToCart(product, cartStore) {
      if (this.isInWishlist(product.id)) {
        cartStore.addToCart(product)
        this.removeFromWishlist(product.id)
        return true
      }
      return false
    },

    moveAllToCart(cartStore) {
      const movedItems = []
      this.items.forEach(item => {
        if (cartStore.addToCart(item)) {
          movedItems.push(item.id)
        }
      })
      
      // Remove moved items from wishlist
      this.items = this.items.filter(item => !movedItems.includes(item.id))
      this.saveToLocalStorage()
      
      return movedItems.length
    },

    saveToLocalStorage() {
      try {
        localStorage.setItem('kigali-tech-wishlist', JSON.stringify(this.items))
      } catch (error) {
        console.error('Failed to save wishlist to localStorage:', error)
      }
    },

    loadFromLocalStorage() {
      try {
        const savedWishlist = localStorage.getItem('kigali-tech-wishlist')
        if (savedWishlist) {
          this.items = JSON.parse(savedWishlist)
        }
      } catch (error) {
        console.error('Failed to load wishlist from localStorage:', error)
        this.items = []
      }
    },

    // Get items recently added to wishlist (last 7 days)
    getRecentItems() {
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      
      return this.items.filter(item => 
        new Date(item.addedAt) > sevenDaysAgo
      )
    },

    // Get items by price range
    getItemsByPriceRange(minPrice, maxPrice) {
      return this.items.filter(item => 
        item.price >= minPrice && item.price <= maxPrice
      )
    }
  }
})
