<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-800">Products</h1>
        <p class="text-gray-600 mt-2">
          {{ productsStore.filteredProducts.length }} products found
        </p>
      </div>
      
      <!-- Sort Dropdown -->
      <div class="flex items-center space-x-4">
        <label for="sort" class="text-sm font-medium text-gray-700">Sort by:</label>
        <select 
          id="sort"
          v-model="productsStore.filters.sortBy"
          class="input-field max-w-xs"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
    </div>

    <!-- Filters and Products Grid -->
    <div class="grid lg:grid-cols-4 gap-8">
      <!-- Filters Sidebar -->
      <div class="lg:col-span-1">
        <div class="card p-6 sticky top-24">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-lg font-semibold">Filters</h2>
            <button 
              @click="resetFilters"
              class="text-sm text-rwanda-blue hover:underline"
            >
              Reset All
            </button>
          </div>

          <!-- Search -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              v-model="searchQuery"
              @input="handleSearch"
              type="text"
              placeholder="Search products..."
              class="input-field"
            >
          </div>

          <!-- Categories -->
          <div class="mb-6">
            <h3 class="text-sm font-medium text-gray-700 mb-3">Categories</h3>
            <div class="space-y-2">
              <label 
                v-for="category in productsStore.categories" 
                :key="category"
                class="flex items-center cursor-pointer"
              >
                <input
                  type="radio"
                  :value="category"
                  v-model="selectedCategory"
                  @change="handleCategoryChange"
                  class="mr-2 text-rwanda-blue focus:ring-rwanda-blue"
                >
                <span class="text-sm capitalize">{{ category }}</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  :value="null"
                  v-model="selectedCategory"
                  @change="handleCategoryChange"
                  class="mr-2 text-rwanda-blue focus:ring-rwanda-blue"
                >
                <span class="text-sm">All Categories</span>
              </label>
            </div>
          </div>

          <!-- Price Range -->
          <div class="mb-6">
            <h3 class="text-sm font-medium text-gray-700 mb-3">Price Range</h3>
            <div class="space-y-3">
              <div class="flex items-center space-x-2">
                <input
                  type="number"
                  v-model="minPrice"
                  @input="handlePriceChange"
                  placeholder="Min"
                  class="input-field text-sm"
                  min="0"
                >
                <span class="text-gray-500">-</span>
                <input
                  type="number"
                  v-model="maxPrice"
                  @input="handlePriceChange"
                  placeholder="Max"
                  class="input-field text-sm"
                  min="0"
                >
              </div>
              <div class="text-xs text-gray-500">
                RWF {{ formatPrice(minPrice) }} - RWF {{ formatPrice(maxPrice) }}
              </div>
            </div>
          </div>

          <!-- Rating Filter -->
          <div class="mb-6">
            <h3 class="text-sm font-medium text-gray-700 mb-3">Rating</h3>
            <div class="space-y-2">
              <label 
                v-for="rating in [4, 3, 2, 1]" 
                :key="rating"
                class="flex items-center cursor-pointer"
              >
                <input
                  type="checkbox"
                  :value="rating"
                  v-model="selectedRatings"
                  @change="handleRatingChange"
                  class="mr-2 text-rwanda-blue focus:ring-rwanda-blue"
                >
                <div class="flex items-center">
                  <div class="flex text-yellow-400 text-sm">
                    <span v-for="star in 5" :key="star">
                      {{ star <= rating ? '⭐' : '☆' }}
                    </span>
                  </div>
                  <span class="text-sm ml-2">& up</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="lg:col-span-3">
        <!-- Loading State -->
        <div v-if="productsStore.loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-rwanda-blue"></div>
          <p class="mt-4 text-gray-600">Loading products...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="productsStore.error" class="text-center py-12">
          <p class="text-red-600">{{ productsStore.error }}</p>
          <button @click="productsStore.fetchProducts()" class="btn-primary mt-4">
            Try Again
          </button>
        </div>

        <!-- No Results -->
        <div v-else-if="productsStore.filteredProducts.length === 0" class="text-center py-12">
          <div class="text-gray-400 mb-4">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-800 mb-2">No products found</h3>
          <p class="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
          <button @click="resetFilters" class="btn-primary">
            Reset Filters
          </button>
        </div>

        <!-- Products Grid -->
        <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard 
            v-for="product in productsStore.filteredProducts" 
            :key="product.id" 
            :product="product"
          />
        </div>

        <!-- Pagination (if needed for larger datasets) -->
        <div v-if="productsStore.filteredProducts.length > 12" class="mt-8 flex justify-center">
          <nav class="flex space-x-2">
            <button class="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50" disabled>
              Previous
            </button>
            <button class="px-3 py-2 bg-rwanda-blue text-white rounded-md">1</button>
            <button class="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">2</button>
            <button class="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">3</button>
            <button class="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Next</button>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

// Local filter state
const searchQuery = ref('')
const selectedCategory = ref(null)
const minPrice = ref(0)
const maxPrice = ref(10000)
const selectedRatings = ref([])

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const handleSearch = () => {
  productsStore.setFilter('searchQuery', searchQuery.value)
  updateURL()
}

const handleCategoryChange = () => {
  productsStore.setFilter('category', selectedCategory.value)
  updateURL()
}

const handlePriceChange = () => {
  productsStore.setFilter('priceRange', [minPrice.value, maxPrice.value])
  updateURL()
}

const handleRatingChange = () => {
  // This would need to be implemented in the products store
  updateURL()
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = null
  minPrice.value = 0
  maxPrice.value = 10000
  selectedRatings.value = []
  productsStore.resetFilters()
  router.push('/products')
}

const updateURL = () => {
  const query = {}
  
  if (searchQuery.value) query.search = searchQuery.value
  if (selectedCategory.value) query.category = selectedCategory.value
  if (minPrice.value > 0) query.minPrice = minPrice.value
  if (maxPrice.value < 10000) query.maxPrice = maxPrice.value
  
  router.push({ path: '/products', query })
}

const loadFiltersFromURL = () => {
  if (route.query.search) {
    searchQuery.value = route.query.search
    productsStore.setFilter('searchQuery', route.query.search)
  }
  
  if (route.query.category) {
    selectedCategory.value = route.query.category
    productsStore.setFilter('category', route.query.category)
  }
  
  if (route.query.minPrice) {
    minPrice.value = parseInt(route.query.minPrice)
  }
  
  if (route.query.maxPrice) {
    maxPrice.value = parseInt(route.query.maxPrice)
  }
  
  productsStore.setFilter('priceRange', [minPrice.value, maxPrice.value])
}

onMounted(() => {
  // Load products and categories
  productsStore.fetchProducts()
  productsStore.fetchCategories()
  
  // Load filters from URL
  loadFiltersFromURL()
})

// Watch for route changes to update filters
watch(() => route.query, () => {
  loadFiltersFromURL()
}, { deep: true })
</script>
