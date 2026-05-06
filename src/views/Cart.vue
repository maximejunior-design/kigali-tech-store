<template>
  <div class="py-8">
    <div class="container mx-auto px-4">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div v-if="cartStore.items.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="card p-4 flex flex-col sm:flex-row gap-4"
          >
            <!-- Product Image -->
            <RouterLink :to="{ name: 'ProductDetail', params: { id: item.id } }" class="w-24 h-24 flex-shrink-0">
              <img
                :src="item.image"
                :alt="item.title"
                class="w-full h-full object-contain bg-gray-50 rounded-lg"
              />
            </RouterLink>

            <!-- Product Details -->
            <div class="flex-1 min-w-0">
              <RouterLink
                :to="{ name: 'ProductDetail', params: { id: item.id } }"
                class="font-semibold text-gray-900 hover:text-rwanda-blue transition-colors line-clamp-2"
              >
                {{ item.title }}
              </RouterLink>
              <p class="text-rwanda-blue font-bold mt-1">
                RWF {{ formatPrice(item.price * 1000) }}
              </p>
            </div>

            <!-- Quantity & Remove -->
            <div class="flex items-center sm:flex-col justify-between sm:items-end gap-4">
              <QuantitySelector
                :model-value="item.quantity"
                @update:model-value="(qty) => cartStore.updateQuantity(item.id, qty)"
                :min="1"
                :max="10"
              />

              <div class="flex items-center space-x-4">
                <span class="font-bold text-gray-900 sm:hidden">
                  RWF {{ formatPrice(item.price * item.quantity * 1000) }}
                </span>
                <button
                  @click="cartStore.removeFromCart(item.id)"
                  class="text-red-500 hover:text-red-600 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2Icon class="w-5 h-5" />
                </button>
              </div>
            </div>

            <!-- Subtotal (Desktop) -->
            <div class="hidden sm:block text-right min-w-[120px]">
              <p class="text-sm text-gray-500">Subtotal</p>
              <p class="font-bold text-gray-900">
                RWF {{ formatPrice(item.price * item.quantity * 1000) }}
              </p>
            </div>
          </div>

          <!-- Continue Shopping -->
          <RouterLink
            to="/products"
            class="inline-flex items-center text-rwanda-blue hover:text-blue-600 font-medium"
          >
            <ArrowLeftIcon class="w-5 h-5 mr-2" />
            Continue Shopping
          </RouterLink>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="card p-6 sticky top-24">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

            <div class="space-y-3 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-600">Subtotal ({{ cartStore.itemCount }} items)</span>
                <span class="font-medium">RWF {{ formatPrice(cartStore.subtotal * 1000) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Tax (18%)</span>
                <span class="font-medium">RWF {{ formatPrice(cartStore.tax * 1000) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Shipping</span>
                <span class="font-medium">
                  {{ cartStore.shipping === 0 ? 'Free' : `RWF ${formatPrice(cartStore.shipping)}` }}
                </span>
              </div>
              <div v-if="cartStore.shipping === 0" class="text-xs text-rwanda-green">
                Free shipping applied!
              </div>
            </div>

            <div class="border-t mt-4 pt-4">
              <div class="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span class="text-rwanda-blue">RWF {{ formatPrice(cartStore.total * 1000) }}</span>
              </div>
            </div>

            <button
              @click="proceedToCheckout"
              class="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-6"
            >
              Proceed to Checkout
            </button>

            <p class="text-xs text-gray-500 mt-4 text-center">
              Shipping & taxes calculated at checkout
            </p>
          </div>
        </div>
      </div>

      <!-- Empty Cart -->
      <EmptyState
        v-else
        icon="cart"
        title="Your Cart is Empty"
        description="Looks like you haven't added any items to your cart yet. Start shopping to fill it up!"
        action-text="Start Shopping"
        action-link="/products"
        variant="primary"
      />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import QuantitySelector from '@/components/QuantitySelector.vue'
import EmptyState from '@/components/EmptyState.vue'
// Using inline SVG icons instead of lucide-vue-next

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()

const formatPrice = (price) => {
  return price.toLocaleString('en-RW')
}

const proceedToCheckout = () => {
  if (authStore.isAuthenticated) {
    router.push({ name: 'Checkout' })
  } else {
    router.push({ name: 'Login', query: { redirect: '/checkout' } })
  }
}
</script>

