<template>
  <div class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200">
    <!-- Product Image Container -->
    <div class="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        loading="lazy"
      >
      
      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <!-- Badge -->
      <div class="absolute top-3 left-3">
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-500 text-white">
          Hot Deal
        </span>
      </div>
      
      <!-- Wishlist Button -->
      <button
        @click="toggleWishlist"
        class="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
        :aria-label="isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <svg 
          class="w-5 h-5 transition-colors duration-300" 
          :class="isInWishlist ? 'text-red-500 fill-current' : 'text-gray-600 hover:text-red-500'"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </button>

      <!-- Quick View Actions -->
      <div class="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <div class="flex gap-2">
          <button
            @click="quickAddToCart"
            class="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-3 px-4 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
            Add to Cart
          </button>
          <RouterLink
            :to="`/products/${product.id}`"
            class="flex-1 bg-white/90 backdrop-blur-sm text-gray-800 font-semibold py-3 px-4 rounded-xl hover:bg-white transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
            Quick View
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Product Information -->
    <div class="p-5">
      <!-- Category Badge -->
      <div class="mb-3">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
          {{ product.category }}
        </span>
      </div>
      
      <!-- Product Title -->
      <h3 class="font-semibold text-gray-900 mb-3 line-clamp-2 text-lg leading-tight group-hover:text-blue-600 transition-colors duration-300">
        {{ product.title }}
      </h3>
      
      <!-- Rating and Reviews -->
      <div class="flex items-center gap-3 mb-4">
        <div class="flex items-center">
          <div class="flex text-yellow-400">
            <span v-for="star in 5" :key="star" class="text-sm">
              {{ star <= Math.floor(product.rating?.rate || 0) ? '⭐' : '☆' }}
            </span>
          </div>
          <span class="text-sm text-gray-600 ml-1">({{ product.rating?.count || 0 }})</span>
        </div>
        <div class="text-sm text-green-600 font-medium">
          In Stock
        </div>
      </div>
      
      <!-- Price Section -->
      <div class="flex items-end justify-between mb-4">
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-bold text-gray-900">RWF {{ formatPrice(product.price) }}</span>
          <span class="text-sm text-gray-500 line-through" v-if="product.price > 100">
            RWF {{ formatPrice(product.price * 1.2) }}
          </span>
        </div>
        <div class="text-sm text-green-600 font-medium" v-if="product.price > 100">
          Save {{ Math.round(20) }}%
        </div>
      </div>
      
      <!-- Add to Cart Button -->
      <button
        @click="addToCart"
        class="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-3 px-4 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
        :disabled="cartStore.getItemQuantity(product.id) > 0"
        :class="cartStore.getItemQuantity(product.id) > 0 ? 'from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700' : ''"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <span v-if="cartStore.getItemQuantity(product.id) > 0">
          In Cart ({{ cartStore.getItemQuantity(product.id) }})
        </span>
        <span v-else>Add to Cart</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const isInWishlist = computed(() => wishlistStore.isInWishlist(props.product.id))

const formatPrice = (price) => {
  // Convert USD to RWF (approximate rate: 1 USD = 1300 RWF)
  return Math.round(price * 1300).toLocaleString()
}

const addToCart = () => {
  cartStore.addToCart(props.product)
  window.showToast(`${props.product.title} added to cart!`, 'success')
}

const quickAddToCart = () => {
  cartStore.addToCart(props.product)
  window.showToast(`${props.product.title} added to cart!`, 'success')
}

const toggleWishlist = () => {
  const added = wishlistStore.toggleWishlist(props.product)
  if (added) {
    window.showToast(`${props.product.title} added to wishlist!`, 'success')
  } else {
    window.showToast(`${props.product.title} removed from wishlist!`, 'info')
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
