<template>
  <div v-if="product" class="space-y-8">
    <!-- Breadcrumb -->
    <nav class="text-sm text-gray-600">
      <RouterLink to="/" class="hover:text-rwanda-blue">Home</RouterLink>
      <span class="mx-2">/</span>
      <RouterLink to="/products" class="hover:text-rwanda-blue">Products</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-gray-800">{{ product.title }}</span>
    </nav>

    <!-- Product Main Section -->
    <div class="grid lg:grid-cols-2 gap-12">
      <!-- Product Gallery -->
      <div class="space-y-4">
        <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <img 
            :src="product.image" 
            :alt="product.title"
            class="w-full h-full object-cover"
          >
        </div>
        
        <!-- Thumbnail Gallery -->
        <div class="grid grid-cols-4 gap-2">
          <div 
            v-for="i in 4" 
            :key="i"
            class="aspect-square bg-gray-100 rounded-md overflow-hidden cursor-pointer hover:opacity-75 transition-opacity"
          >
            <img 
              :src="product.image" 
              :alt="`${product.title} - Image ${i}`"
              class="w-full h-full object-cover"
            >
          </div>
        </div>
      </div>

      <!-- Product Information -->
      <div class="space-y-6">
        <!-- Category -->
        <p class="text-sm text-gray-500 capitalize">{{ product.category }}</p>
        
        <!-- Title -->
        <h1 class="text-3xl font-bold text-gray-800">{{ product.title }}</h1>
        
        <!-- Rating -->
        <div class="flex items-center space-x-4">
          <div class="flex text-yellow-400">
            <span v-for="star in 5" :key="star">
              {{ star <= Math.floor(product.rating.rate) ? '⭐' : '☆' }}
            </span>
          </div>
          <span class="text-sm text-gray-600">
            {{ product.rating.rate }} out of 5 ({{ product.rating.count }} reviews)
          </span>
        </div>

        <!-- Price -->
        <div class="flex items-center space-x-4">
          <span class="text-3xl font-bold text-rwanda-blue">
            RWF {{ formatPrice(product.price) }}
          </span>
          <span class="text-lg text-gray-500 line-through" v-if="product.price > 100">
            RWF {{ formatPrice(product.price * 1.2) }}
          </span>
          <span class="bg-red-100 text-red-800 text-sm font-semibold px-2 py-1 rounded">
            {{ Math.round((1 - product.price / (product.price * 1.2)) * 100) }}% OFF
          </span>
        </div>

        <!-- Description -->
        <div>
          <h3 class="text-lg font-semibold mb-2">Description</h3>
          <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
        </div>

        <!-- Product Actions -->
        <div class="space-y-4">
          <!-- Quantity Selector -->
          <div class="flex items-center space-x-4">
            <label class="text-sm font-medium text-gray-700">Quantity:</label>
            <div class="flex items-center border border-gray-300 rounded-md">
              <button 
                @click="decrementQuantity"
                class="px-3 py-2 hover:bg-gray-100 transition-colors"
                :disabled="quantity <= 1"
              >
                -
              </button>
              <input 
                v-model.number="quantity"
                type="number"
                min="1"
                class="w-16 text-center border-0 focus:ring-0"
              >
              <button 
                @click="incrementQuantity"
                class="px-3 py-2 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4">
            <button
              @click="addToCart"
              class="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span>Add to Cart</span>
            </button>
            
            <button
              @click="toggleWishlist"
              class="btn-outline flex-1 flex items-center justify-center space-x-2"
            >
              <svg 
                class="w-5 h-5" 
                :class="isInWishlist ? 'text-red-500 fill-current' : ''"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
              <span>{{ isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist' }}</span>
            </button>
          </div>

          <!-- Stock Status -->
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-green-500 rounded-full"></div>
            <span class="text-sm text-gray-600">In Stock - Ships within 24 hours</span>
          </div>
        </div>

        <!-- Product Features -->
        <div class="border-t pt-6">
          <h3 class="text-lg font-semibold mb-4">Key Features</h3>
          <ul class="space-y-2">
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-600">1 Year Manufacturer Warranty</span>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-600">Free Delivery Across Rwanda</span>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-600">7-Day Return Policy</span>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-600">24/7 Customer Support</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Product Details Tabs -->
    <div class="bg-white rounded-lg shadow-md">
      <div class="border-b">
        <nav class="flex space-x-8 px-6">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-rwanda-blue text-rwanda-blue'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <div class="p-6">
        <!-- Specifications Tab -->
        <div v-if="activeTab === 'specifications'" class="space-y-4">
          <h3 class="text-lg font-semibold">Product Specifications</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-3">
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Brand</span>
                <span class="font-medium">Generic</span>
              </div>
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Model</span>
                <span class="font-medium">{{ product.title.split(' ')[0] }}</span>
              </div>
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Category</span>
                <span class="font-medium capitalize">{{ product.category }}</span>
              </div>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Weight</span>
                <span class="font-medium">Varies by model</span>
              </div>
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Dimensions</span>
                <span class="font-medium">Standard size</span>
              </div>
              <div class="flex justify-between py-2 border-b">
                <span class="text-gray-600">Warranty</span>
                <span class="font-medium">1 Year</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Reviews Tab -->
        <div v-if="activeTab === 'reviews'" class="space-y-6">
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-semibold">Customer Reviews</h3>
            <button class="btn-primary">
              Write a Review
            </button>
          </div>

          <!-- Review Summary -->
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="text-4xl font-bold text-rwanda-blue">{{ product.rating.rate }}</div>
              <div class="flex text-yellow-400 justify-center my-2">
                <span v-for="star in 5" :key="star">
                  {{ star <= Math.floor(product.rating.rate) ? '⭐' : '☆' }}
                </span>
              </div>
              <p class="text-gray-600">{{ product.rating.count }} Reviews</p>
            </div>
            
            <div class="md:col-span-2 space-y-2">
              <div v-for="rating in [5, 4, 3, 2, 1]" :key="rating" class="flex items-center space-x-3">
                <span class="text-sm w-8">{{ rating }}⭐</span>
                <div class="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    class="bg-yellow-400 h-2 rounded-full" 
                    :style="{ width: `${getRatingPercentage(rating)}%` }"
                  ></div>
                </div>
                <span class="text-sm text-gray-600 w-12">{{ getRatingCount(rating) }}</span>
              </div>
            </div>
          </div>

          <!-- Sample Reviews -->
          <div class="space-y-4">
            <div v-for="i in 3" :key="i" class="border-b pb-4">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <span class="text-sm font-medium">U{{ i }}</span>
                  </div>
                  <div>
                    <p class="font-medium">User {{ i }}</p>
                    <div class="flex text-yellow-400 text-sm">
                      <span>⭐⭐⭐⭐⭐</span>
                    </div>
                  </div>
                </div>
                <span class="text-sm text-gray-500">{{ i }} days ago</span>
              </div>
              <p class="text-gray-600">
                Great product! Exactly as described and arrived quickly. 
                The quality is excellent and the price was very reasonable.
              </p>
            </div>
          </div>
        </div>

        <!-- Shipping Tab -->
        <div v-if="activeTab === 'shipping'" class="space-y-4">
          <h3 class="text-lg font-semibold">Shipping & Delivery</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-medium mb-3">Delivery Options</h4>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Standard Delivery: 3-5 business days</span>
                </li>
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Express Delivery: 1-2 business days</span>
                </li>
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Same Day Delivery (Kigali only)</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 class="font-medium mb-3">Delivery Areas</h4>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Kigali City</span>
                </li>
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>All Major Cities in Rwanda</span>
                </li>
                <li class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Rural Areas (Additional charges may apply)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <div>
      <h2 class="text-2xl font-bold mb-6">Related Products</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="relatedProduct in relatedProducts" 
          :key="relatedProduct.id" 
          :product="relatedProduct"
        />
      </div>
    </div>
  </div>

  <!-- Loading State -->
  <div v-else-if="productsStore.loading" class="text-center py-12">
    <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-rwanda-blue"></div>
    <p class="mt-4 text-gray-600">Loading product details...</p>
  </div>

  <!-- Error State -->
  <div v-else class="text-center py-12">
    <div class="text-gray-400 mb-4">
      <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    </div>
    <h3 class="text-lg font-semibold text-gray-800 mb-2">Product Not Found</h3>
    <p class="text-gray-600 mb-4">The product you're looking for doesn't exist or has been removed.</p>
    <RouterLink to="/products" class="btn-primary">
      Browse Products
    </RouterLink>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const quantity = ref(1)
const activeTab = ref('specifications')

const tabs = [
  { id: 'specifications', name: 'Specifications' },
  { id: 'reviews', name: 'Reviews' },
  { id: 'shipping', name: 'Shipping & Delivery' }
]

const product = computed(() => {
  return productsStore.getProductById(parseInt(route.params.id))
})

const isInWishlist = computed(() => {
  return product.value ? wishlistStore.isInWishlist(product.value.id) : false
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  
  return productsStore.products
    .filter(p => p.id !== product.value.id && p.category === product.value.category)
    .slice(0, 4)
})

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const incrementQuantity = () => {
  quantity.value++
}

const decrementQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = () => {
  if (product.value) {
    for (let i = 0; i < quantity.value; i++) {
      cartStore.addToCart(product.value)
    }
    window.showToast(`${product.value.title} added to cart!`, 'success')
    quantity.value = 1
  }
}

const toggleWishlist = () => {
  if (product.value) {
    const added = wishlistStore.toggleWishlist(product.value)
    if (added) {
      window.showToast(`${product.value.title} added to wishlist!`, 'success')
    } else {
      window.showToast(`${product.value.title} removed from wishlist!`, 'info')
    }
  }
}

const getRatingPercentage = (rating) => {
  // Mock distribution - in real app this would come from API
  const distribution = {
    5: 60,
    4: 25,
    3: 10,
    2: 3,
    1: 2
  }
  return distribution[rating] || 0
}

const getRatingCount = (rating) => {
  // Mock count - in real app this would come from API
  const totalReviews = product.value?.rating.count || 0
  const percentage = getRatingPercentage(rating)
  return Math.round(totalReviews * percentage / 100)
}

onMounted(async () => {
  // Ensure products are loaded
  if (productsStore.products.length === 0) {
    await productsStore.fetchProducts()
  }
  
  // If product not found, try to fetch it
  if (!product.value) {
    await productsStore.fetchProductById(parseInt(route.params.id))
  }
})

// Watch for route changes
watch(() => route.params.id, async (newId) => {
  if (!productsStore.getProductById(parseInt(newId))) {
    await productsStore.fetchProductById(parseInt(newId))
  }
})
</script>
