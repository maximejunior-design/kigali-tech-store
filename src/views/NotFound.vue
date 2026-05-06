<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full text-center">
      <!-- 404 Icon -->
      <div class="mb-8">
        <div class="w-32 h-32 bg-rwanda-blue rounded-full flex items-center justify-center mx-auto">
          <span class="text-white text-4xl font-bold">404</span>
        </div>
      </div>

      <!-- Error Message -->
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h1>
      <p class="text-lg text-gray-600 mb-8">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>

      <!-- Search Bar -->
      <div class="mb-8">
        <div class="relative">
          <input
            v-model="searchQuery"
            @keyup.enter="handleSearch"
            type="text"
            placeholder="Search for products..."
            class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
          >
          <div class="absolute left-3 top-3.5 text-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <RouterLink to="/" class="btn-primary">
          Go to Homepage
        </RouterLink>
        <RouterLink to="/products" class="btn-secondary">
          Browse Products
        </RouterLink>
      </div>

      <!-- Helpful Links -->
      <div class="mt-12">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">Looking for something?</h3>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <RouterLink to="/products" class="text-rwanda-blue hover:underline">
            All Products
          </RouterLink>
          <RouterLink to="/cart" class="text-rwanda-blue hover:underline">
            Shopping Cart
          </RouterLink>
          <RouterLink to="/wishlist" class="text-rwanda-blue hover:underline">
            Wishlist
          </RouterLink>
          <RouterLink to="/profile/orders" class="text-rwanda-blue hover:underline">
            Order History
          </RouterLink>
          <RouterLink to="/about" class="text-rwanda-blue hover:underline">
            About Us
          </RouterLink>
          <RouterLink to="/contact" class="text-rwanda-blue hover:underline">
            Contact Support
          </RouterLink>
        </div>
      </div>

      <!-- Customer Support -->
      <div class="mt-12 p-6 bg-gray-100 rounded-lg">
        <h3 class="text-lg font-semibold mb-2">Need Help?</h3>
        <p class="text-gray-600 mb-4">
          Our customer support team is here to help you find what you're looking for.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center text-sm">
          <a href="tel:+250788123456" class="flex items-center space-x-2 text-rwanda-blue hover:underline">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span>+250 788 123 456</span>
          </a>
          <a href="mailto:info@kigalitechstore.rw" class="flex items-center space-x-2 text-rwanda-blue hover:underline">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <span>info@kigalitechstore.rw</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'

const router = useRouter()
const productsStore = useProductsStore()

const searchQuery = ref('')

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    productsStore.searchProducts(searchQuery.value)
    router.push('/products')
  }
}
</script>
