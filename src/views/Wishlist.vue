<template>
  <div class="max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>

    <!-- Empty Wishlist -->
    <div v-if="wishlistStore.items.length === 0" class="text-center py-12">
      <div class="text-gray-400 mb-6">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </div>
      <h2 class="text-2xl font-semibold text-gray-800 mb-4">Your wishlist is empty</h2>
      <p class="text-gray-600 mb-8">Save your favorite products for later by adding them to your wishlist.</p>
      <RouterLink to="/products" class="btn-primary">
        Browse Products
      </RouterLink>
    </div>

    <!-- Wishlist with Items -->
    <div v-else>
      <!-- Wishlist Actions -->
      <div class="flex justify-between items-center mb-6">
        <p class="text-gray-600">{{ wishlistStore.items.length }} items in your wishlist</p>
        <div class="flex space-x-4">
          <button
            @click="moveAllToCart"
            class="btn-secondary"
          >
            Move All to Cart
          </button>
          <button
            @click="wishlistStore.clearWishlist()"
            class="text-red-500 hover:text-red-700 transition-colors"
          >
            Clear Wishlist
          </button>
        </div>
      </div>

      <!-- Wishlist Items Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="item in wishlistStore.items" 
          :key="item.id"
          class="card p-6"
        >
          <!-- Product Image -->
          <div class="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img 
              :src="item.image" 
              :alt="item.title"
              class="w-full h-full object-cover"
            >
            
            <!-- Remove Button -->
            <button
              @click="removeFromWishlist(item.id)"
              class="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              aria-label="Remove from wishlist"
            >
              <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Product Info -->
          <div class="space-y-3">
            <!-- Category -->
            <p class="text-sm text-gray-500 capitalize">{{ item.category }}</p>
            
            <!-- Title -->
            <h3 class="font-semibold text-gray-800 line-clamp-2">{{ item.title }}</h3>
            
            <!-- Rating -->
            <div class="flex items-center">
              <div class="flex text-yellow-400 text-sm">
                <span v-for="star in 5" :key="star">
                  {{ star <= Math.floor(item.rating?.rate || 0) ? '⭐' : '☆' }}
                </span>
              </div>
              <span class="text-sm text-gray-500 ml-2">
                ({{ item.rating?.count || 0 }})
              </span>
            </div>
            
            <!-- Price -->
            <div class="flex items-center justify-between">
              <span class="text-xl font-bold text-rwanda-blue">
                RWF {{ formatPrice(item.price) }}
              </span>
              <span class="text-sm text-gray-500 line-through" v-if="item.price > 100">
                RWF {{ formatPrice(item.price * 1.2) }}
              </span>
            </div>
            
            <!-- Actions -->
            <div class="flex space-x-2">
              <button
                @click="moveToCart(item)"
                class="flex-1 btn-primary text-sm"
              >
                Add to Cart
              </button>
              <RouterLink
                :to="`/products/${item.id}`"
                class="flex-1 btn-outline text-sm text-center"
              >
                View Details
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Wishlist Summary -->
      <div class="mt-8 card p-6">
        <h2 class="text-xl font-semibold mb-4">Wishlist Summary</h2>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="text-center">
            <div class="text-3xl font-bold text-rwanda-blue mb-2">
              {{ wishlistStore.items.length }}
            </div>
            <p class="text-gray-600">Total Items</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-rwanda-blue mb-2">
              RWF {{ formatPrice(wishlistTotal) }}
            </div>
            <p class="text-gray-600">Total Value</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-rwanda-blue mb-2">
              {{ inStockCount }}
            </div>
            <p class="text-gray-600">In Stock</p>
          </div>
        </div>
      </div>

      <!-- Recently Added -->
      <div v-if="recentItems.length > 0" class="mt-12">
        <h2 class="text-2xl font-bold mb-6">Recently Added</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in recentItems" 
            :key="product.id" 
            :product="product"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useWishlistStore } from '@/stores/wishlist'
import { useCartStore } from '@/stores/cart'
import ProductCard from '@/components/ProductCard.vue'

const wishlistStore = useWishlistStore()
const cartStore = useCartStore()

const wishlistTotal = computed(() => {
  return wishlistStore.items.reduce((total, item) => total + item.price, 0)
})

const inStockCount = computed(() => {
  // In a real app, you'd check actual stock status
  return wishlistStore.items.length
})

const recentItems = computed(() => {
  return wishlistStore.getRecentItems().slice(0, 4)
})

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const removeFromWishlist = (productId) => {
  wishlistStore.removeFromWishlist(productId)
  window.showToast('Item removed from wishlist', 'info')
}

const moveToCart = (product) => {
  const moved = wishlistStore.moveToCart(product, cartStore)
  if (moved) {
    window.showToast(`${product.title} moved to cart!`, 'success')
  }
}

const moveAllToCart = () => {
  const movedCount = wishlistStore.moveAllToCart(cartStore)
  if (movedCount > 0) {
    window.showToast(`${movedCount} items moved to cart!`, 'success')
  } else {
    window.showToast('No items to move to cart', 'info')
  }
}

// Load wishlist from localStorage on mount
wishlistStore.loadFromLocalStorage()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
