import { defineStore } from 'pinia'
import axios from 'axios'

const API_BASE_URL = 'https://fakestoreapi.com'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    categories: [],
    featuredProducts: [],
    loading: false,
    error: null,
    filters: {
      category: null,
      priceRange: [0, 10000],
      searchQuery: '',
      sortBy: 'default'
    }
  }),

  getters: {
    filteredProducts: (state) => {
      let filtered = [...state.products]
      
      // Filter by category
      if (state.filters.category) {
        filtered = filtered.filter(product => 
          product.category === state.filters.category
        )
      }
      
      // Filter by price range
      filtered = filtered.filter(product => 
        product.price >= state.filters.priceRange[0] && 
        product.price <= state.filters.priceRange[1]
      )
      
      // Filter by search query
      if (state.filters.searchQuery) {
        const query = state.filters.searchQuery.toLowerCase()
        filtered = filtered.filter(product => 
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
        )
      }
      
      // Sort products
      switch (state.filters.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'rating':
          filtered.sort((a, b) => b.rating.rate - a.rating.rate)
          break
        case 'name':
          filtered.sort((a, b) => a.title.localeCompare(b.title))
          break
      }
      
      return filtered
    },

    getProductById: (state) => {
      return (productId) => state.products.find(product => product.id === productId)
    },

    getProductsByCategory: (state) => {
      return (category) => state.products.filter(product => product.category === category)
    }
  },

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/products`)
        this.products = response.data
        
        // Set featured products (top rated)
        this.featuredProducts = [...response.data]
          .sort((a, b) => b.rating.rate - a.rating.rate)
          .slice(0, 8)
      } catch (error) {
        this.error = 'Failed to fetch products. Please try again.'
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        const response = await axios.get(`${API_BASE_URL}/products/categories`)
        this.categories = response.data
      } catch (error) {
        this.error = 'Failed to fetch categories. Please try again.'
        console.error('Error fetching categories:', error)
      }
    },

    async fetchProductsByCategory(category) {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get(`${API_BASE_URL}/products/category/${category}`)
        this.products = response.data
      } catch (error) {
        this.error = 'Failed to fetch products for this category. Please try again.'
        console.error('Error fetching products by category:', error)
      } finally {
        this.loading = false
      }
    },

    async searchProducts(query) {
      this.filters.searchQuery = query
      // The actual filtering is handled by the getter
    },

    setFilter(filterType, value) {
      this.filters[filterType] = value
    },

    resetFilters() {
      this.filters = {
        category: null,
        priceRange: [0, 10000],
        searchQuery: '',
        sortBy: 'default'
      }
    },

    async fetchProductById(productId) {
      // Check if product already exists in store
      const existingProduct = this.getProductById(productId)
      if (existingProduct) {
        return existingProduct
      }
      
      try {
        const response = await axios.get(`${API_BASE_URL}/products/${productId}`)
        this.products.push(response.data)
        return response.data
      } catch (error) {
        this.error = 'Failed to fetch product details. Please try again.'
        console.error('Error fetching product by ID:', error)
        return null
      }
    }
  }
})
