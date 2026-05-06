<template>
  <header class="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
    <!-- Announcement Bar -->
    <div class="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-2 text-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div class="flex items-center space-x-6">
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
            </svg>
            🇷🇼 Kigali, Rwanda
          </span>
          <span class="hidden sm:flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            +250 788 123 456
          </span>
        </div>
        <div class="flex items-center">
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/>
            </svg>
            Free delivery over 50,000 RWF
          </span>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <nav class="py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <RouterLink to="/" class="flex items-center space-x-3 group">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <span class="text-white font-bold text-xl">KTS</span>
            </div>
            <div>
              <span class="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Kigali Tech Store</span>
              <div class="text-xs text-gray-500">Your Trusted Tech Partner</div>
            </div>
          </RouterLink>

          <!-- Search Bar -->
          <div class="hidden md:flex flex-1 max-w-xl mx-8">
            <div class="relative w-full">
              <input
                v-model="searchQuery"
                @keyup.enter="handleSearch"
                type="text"
                placeholder="Search for smartphones, laptops, accessories..."
                class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500"
                aria-label="Search products"
              >
              <div class="absolute left-4 top-3.5 text-gray-400">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <div class="absolute right-2 top-2">
                <button
                  @click="handleSearch"
                  class="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  aria-label="Search"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Navigation Links & Actions -->
          <div class="flex items-center space-x-6">
            <!-- Desktop navigation -->
            <div class="hidden lg:flex items-center space-x-8">
              <RouterLink to="/products" class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Products
              </RouterLink>
              <RouterLink to="/about" class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
                About
              </RouterLink>
              <RouterLink to="/contact" class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Contact
              </RouterLink>
            </div>

            <!-- Cart & Wishlist Icons -->
            <div class="flex items-center space-x-4">
              <RouterLink to="/wishlist" class="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 group">
                <svg class="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                <span v-if="wishlistStore.itemCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {{ wishlistStore.itemCount }}
                </span>
              </RouterLink>

              <RouterLink to="/cart" class="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 group">
                <svg class="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <span v-if="cartStore.itemCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {{ cartStore.itemCount }}
                </span>
              </RouterLink>
            </div>

            <!-- User menu -->
            <div class="relative">
              <button
                @click="toggleUserMenu"
                class="flex items-center space-x-1 text-gray-700 hover:text-rwanda-blue transition-colors"
                aria-label="User menu"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
                <span class="hidden md:block">{{ authStore.isAuthenticated ? authStore.userFullName : 'Account' }}</span>
              </button>

              <!-- User dropdown -->
              <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                <template v-if="authStore.isAuthenticated">
                  <RouterLink
                    to="/profile"
                    class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    @click="showUserMenu = false"
                  >
                    My Profile
                  </RouterLink>
                  <RouterLink
                    to="/profile/orders"
                    class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    @click="showUserMenu = false"
                  >
                    Order History
                  </RouterLink>
                  <button
                    @click="handleLogout"
                    class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Logout
                  </button>
                </template>
                <template v-else>
                  <RouterLink
                    to="/login"
                    class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    @click="showUserMenu = false"
                  >
                    Login
                  </RouterLink>
                  <RouterLink
                    to="/register"
                    class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    @click="showUserMenu = false"
                  >
                    Register
                  </RouterLink>
                </template>
              </div>
            </div>

            <!-- Mobile menu button -->
            <button
              @click="toggleMobileMenu"
              class="md:hidden text-gray-700 hover:text-rwanda-blue"
              aria-label="Toggle mobile menu"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile search -->
        <div class="md:hidden mt-4">
          <div class="relative">
            <input
              v-model="searchQuery"
              @keyup.enter="handleSearch"
              type="text"
              placeholder="Search for products..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search products"
            >
            <div class="absolute left-3 top-2.5 text-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      </nav>

      <!-- Mobile navigation menu -->
    <div v-if="showMobileMenu" class="md:hidden py-4 border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col space-y-4">
          <RouterLink
            to="/products"
            class="text-gray-700 hover:text-blue-600 transition-colors"
            @click="showMobileMenu = false"
          >
            Products
          </RouterLink>
          <RouterLink
            to="/cart"
            class="text-gray-700 hover:text-blue-600 transition-colors"
            @click="showMobileMenu = false"
          >
            Cart ({{ cartStore.itemCount }})
          </RouterLink>
          <RouterLink
            to="/wishlist"
            class="text-gray-700 hover:text-blue-600 transition-colors"
            @click="showMobileMenu = false"
          >
            Wishlist ({{ wishlistStore.itemCount }})
          </RouterLink>
          <template v-if="authStore.isAuthenticated">
            <RouterLink
              to="/profile"
              class="text-gray-700 hover:text-blue-600 transition-colors"
              @click="showMobileMenu = false"
            >
              My Profile
            </RouterLink>
            <button
              @click="handleLogout"
              class="text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <RouterLink
              to="/login"
              class="text-gray-700 hover:text-blue-600 transition-colors"
              @click="showMobileMenu = false"
            >
              Login
            </RouterLink>
            <RouterLink
              to="/register"
              class="text-gray-700 hover:text-blue-600 transition-colors"
              @click="showMobileMenu = false"
            >
              Register
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useAuthStore } from '@/stores/auth'
import { useProductsStore } from '@/stores/products'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()
const productsStore = useProductsStore()

const searchQuery = ref('')
const showUserMenu = ref(false)
const showMobileMenu = ref(false)

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    productsStore.searchProducts(searchQuery.value)
    router.push('/products')
    showMobileMenu.value = false
  }
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
  showMobileMenu.value = false
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
  showUserMenu.value = false
}

const handleLogout = () => {
  authStore.logout()
  showUserMenu.value = false
  showMobileMenu.value = false
  router.push('/')
}

// Close menus when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showUserMenu.value = false
    showMobileMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
