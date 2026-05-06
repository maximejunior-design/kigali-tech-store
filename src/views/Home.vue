<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden animate-gradient">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-grid-white/[0.2] bg-[size:50px_50px] animate-pulse"></div>
      </div>
      
      <!-- Animated Background Elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div class="absolute top-40 right-20 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div class="absolute bottom-20 left-1/4 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <!-- Hero Content -->
          <div class="text-center lg:text-left">
            <div class="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-200 mb-6 backdrop-blur-sm border border-blue-400/30 hover:bg-blue-500/30 transition-all duration-300 transform hover:scale-105">
              <span class="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
              New arrivals every week
            </div>
            
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in">
              Premium Tech
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 animate-shimmer">
                for Rwanda
              </span>
            </h1>
            
            <p class="text-lg sm:text-xl text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Discover cutting-edge smartphones, laptops, and electronics with authentic warranties and fast delivery across Kigali and beyond.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <RouterLink 
                to="/products" 
                class="group inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-500 shadow-xl hover:shadow-3xl transform hover:-translate-y-2 text-sm sm:text-base relative overflow-hidden"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 group-hover:from-white/0 group-hover:to-white/40 transition-all duration-500"></div>
                <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
                <span class="relative z-10">Shop Now</span>
              </RouterLink>
              
              <RouterLink 
                to="/about" 
                class="group inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-500 border border-white/20 text-sm sm:text-base relative overflow-hidden"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 group-hover:from-white/0 group-hover:to-white/20 transition-all duration-500"></div>
                <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2 relative z-10 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span class="relative z-10">Learn More</span>
              </RouterLink>
            </div>
            
            <!-- Trust Indicators -->
            <div class="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 mt-12">
              <div class="text-center group cursor-pointer">
                <div class="text-2xl sm:text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">10K+</div>
                <div class="text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Happy Customers</div>
              </div>
              <div class="text-center group cursor-pointer">
                <div class="text-2xl sm:text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">500+</div>
                <div class="text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Products</div>
              </div>
              <div class="text-center group cursor-pointer">
                <div class="text-2xl sm:text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">24/7</div>
                <div class="text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Support</div>
              </div>
            </div>
          </div>
          
          <!-- Hero Image -->
          <div class="relative order-first lg:order-last">
            <div class="relative z-10 group">
              <img 
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=600&fit=crop&auto=format" 
                alt="Premium tech products" 
                class="rounded-2xl shadow-2xl w-full transform group-hover:scale-105 transition-all duration-700"
                loading="lazy"
              >
              <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl group-hover:from-black/30 transition-all duration-700"></div>
              
              <!-- Floating Elements -->
              <div class="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-bounce">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </div>
              
              <div class="absolute -bottom-4 -left-4 w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg animate-pulse">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            
            <!-- Floating Cards -->
            <div class="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 transform rotate-3">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <div class="font-semibold text-gray-900">Verified</div>
                  <div class="text-sm text-gray-500">Authentic Products</div>
                </div>
              </div>
            </div>
            
            <div class="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 transform -rotate-3">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/>
                  </svg>
                </div>
                <div>
                  <div class="font-semibold text-gray-900">Free Shipping</div>
                  <div class="text-sm text-gray-500">On orders 50K+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-24 bg-white border-t border-gray-100">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div class="text-center mb-20">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Why Choose <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Kigali Tech Store</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best tech shopping experience with quality products and exceptional service.
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div class="group text-center">
            <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Authentic Products</h3>
            <p class="text-gray-600 leading-relaxed">100% genuine electronics with manufacturer warranties and quality guarantees.</p>
          </div>
          
          <div class="group text-center">
            <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Fast Delivery</h3>
            <p class="text-gray-600 leading-relaxed">Same-day delivery in Kigali and nationwide shipping within 24-48 hours.</p>
          </div>
          
          <div class="group text-center">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Expert Support</h3>
            <p class="text-gray-600 leading-relaxed">Professional technicians available to help with setup, troubleshooting, and advice.</p>
          </div>
          
          <div class="group text-center">
            <div class="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Best Prices</h3>
            <p class="text-gray-600 leading-relaxed">Competitive pricing with regular deals, discounts, and flexible payment options.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-24 bg-gray-50 border-t border-gray-200">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div class="text-center mb-20">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">Find exactly what you're looking for in our organized categories</p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <RouterLink 
            v-for="category in categories" 
            :key="category"
            :to="`/products?category=${encodeURIComponent(category)}`"
            class="group bg-white rounded-3xl p-10 text-center hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-blue-300 transform hover:-translate-y-2"
          >
            <div class="w-24 h-24 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-md group-hover:shadow-lg">
              <span class="text-4xl">{{ getCategoryIcon(category) }}</span>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-3 capitalize">{{ category }}</h3>
            <p class="text-gray-600 mb-6">{{ getProductCount(category) }} products available</p>
            <div class="mt-6 text-green-600 font-bold text-lg group-hover:text-green-700 transition-colors duration-200">
              Shop Now →
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="py-24 bg-white border-t border-gray-100">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div class="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-20">
          <div class="text-center lg:text-left mb-8 lg:mb-0">
            <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p class="text-xl text-gray-600 max-w-2xl">Handpicked items just for you</p>
          </div>
          <RouterLink 
            to="/products" 
            class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View All Products
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </RouterLink>
        </div>
        
        <div v-if="productsStore.loading" class="text-center py-24">
          <div class="inline-flex items-center justify-center w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p class="mt-8 text-xl text-gray-600">Loading amazing products...</p>
        </div>
        
        <div v-else-if="productsStore.error" class="text-center py-24">
          <div class="max-w-md mx-auto">
            <div class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg class="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <p class="text-xl text-red-600 mb-8">{{ productsStore.error }}</p>
            <button 
              @click="productsStore.fetchProducts()" 
              class="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Try Again
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </button>
          </div>
        </div>
        
        <div v-else class="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <ProductCard 
            v-for="product in productsStore.featuredProducts" 
            :key="product.id" 
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-32 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-grid-white/[0.2] bg-[size:50px_50px]"></div>
      </div>
      
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-7xl relative">
        <div class="max-w-5xl mx-auto">
          <h2 class="text-4xl sm:text-6xl font-bold text-white mb-8 leading-tight">
            Ready to Upgrade Your Tech?
          </h2>
          <p class="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied customers who trust Kigali Tech Store for all their electronic needs.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <RouterLink 
              to="/products" 
              class="inline-flex items-center px-10 py-5 bg-white text-green-600 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
            >
              Start Shopping
              <svg class="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </RouterLink>
            
            <RouterLink 
              to="/contact" 
              class="inline-flex items-center px-10 py-5 bg-white/20 backdrop-blur-sm text-white font-bold text-lg rounded-2xl hover:bg-white/30 transition-all duration-300 border-2 border-white/40 hover:border-white/60 shadow-xl hover:shadow-2xl"
            >
              Contact Sales
              <svg class="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </RouterLink>
          </div>
          
          <!-- Trust Indicators -->
          <div class="flex items-center justify-center gap-12 mt-16">
            <div class="text-center">
              <div class="text-3xl font-bold text-white">10K+</div>
              <div class="text-sm text-blue-200">Happy Customers</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white">4.9★</div>
              <div class="text-sm text-blue-200">Customer Rating</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white">24/7</div>
              <div class="text-sm text-blue-200">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'

const productsStore = useProductsStore()

const categories = ref([
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing"
])

const getCategoryIcon = (category) => {
  const icons = {
    'electronics': '📱',
    'jewelery': '💍',
    "men's clothing": '👔',
    "women's clothing": '👗'
  }
  return icons[category] || '📦'
}

const getProductCount = (category) => {
  return productsStore.getProductsByCategory(category)?.length || 0
}

onMounted(() => {
  // Initialize products and categories
  productsStore.fetchProducts()
  productsStore.fetchCategories()
})
</script>
