<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h2 class="text-2xl font-bold text-gray-800">Order History</h2>
      <div class="flex items-center space-x-4">
        <select v-model="statusFilter" class="input-field text-sm">
          <option value="">All Orders</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredOrders.length === 0" class="text-center py-12">
      <div class="text-gray-400 mb-6">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-800 mb-2">No orders found</h3>
      <p class="text-gray-600 mb-8">You haven't placed any orders yet.</p>
      <RouterLink to="/products" class="btn-primary">
        Start Shopping
      </RouterLink>
    </div>

    <!-- Orders List -->
    <div v-else class="space-y-4">
      <div 
        v-for="order in filteredOrders" 
        :key="order.id"
        class="card p-6"
      >
        <!-- Order Header -->
        <div class="flex justify-between items-start mb-4">
          <div>
            <div class="flex items-center space-x-4 mb-2">
              <h3 class="text-lg font-semibold">Order #{{ order.id }}</h3>
              <span :class="getStatusClass(order.status)">
                {{ formatStatus(order.status) }}
              </span>
            </div>
            <p class="text-sm text-gray-600">
              Placed on {{ formatDate(order.createdAt) }}
            </p>
          </div>
          <div class="text-right">
            <p class="text-lg font-semibold text-rwanda-blue">
              RWF {{ formatPrice(order.totals.total) }}
            </p>
            <p class="text-sm text-gray-600">{{ order.items.length }} items</p>
          </div>
        </div>

        <!-- Order Items -->
        <div class="space-y-3 mb-4">
          <div 
            v-for="item in order.items.slice(0, 3)" 
            :key="item.id"
            class="flex items-center space-x-4"
          >
            <img 
              :src="item.image" 
              :alt="item.title"
              class="w-16 h-16 object-cover rounded"
            >
            <div class="flex-1">
              <h4 class="font-medium text-gray-800">{{ item.title }}</h4>
              <p class="text-sm text-gray-600">Qty: {{ item.quantity }}</p>
            </div>
            <p class="font-medium">
              RWF {{ formatPrice(item.price * item.quantity) }}
            </p>
          </div>
          
          <!-- Show more items indicator -->
          <div v-if="order.items.length > 3" class="text-center text-sm text-gray-600">
            +{{ order.items.length - 3 }} more items
          </div>
        </div>

        <!-- Order Actions -->
        <div class="flex justify-between items-center pt-4 border-t">
          <div class="flex space-x-4">
            <button 
              @click="toggleOrderDetails(order.id)"
              class="text-rwanda-blue hover:underline text-sm"
            >
              {{ expandedOrders.includes(order.id) ? 'Hide Details' : 'View Details' }}
            </button>
            <button 
              v-if="order.status === 'delivered'"
              class="text-rwanda-blue hover:underline text-sm"
            >
              Reorder
            </button>
            <button 
              v-if="order.status === 'processing'"
              class="text-red-600 hover:underline text-sm"
            >
              Cancel Order
            </button>
          </div>
          
          <!-- Track Order Button -->
          <button 
            v-if="order.status === 'shipped'"
            class="btn-primary text-sm"
          >
            Track Order
          </button>
        </div>

        <!-- Expanded Order Details -->
        <div v-if="expandedOrders.includes(order.id)" class="mt-6 pt-6 border-t space-y-4">
          <!-- Shipping Information -->
          <div>
            <h4 class="font-semibold mb-2">Shipping Information</h4>
            <div class="text-sm text-gray-600 space-y-1">
              <p>{{ order.shipping.firstName }} {{ order.shipping.lastName }}</p>
              <p>{{ order.shipping.address }}</p>
              <p>{{ order.shipping.city }}, {{ order.shipping.province }}</p>
              <p>{{ order.shipping.phone }}</p>
            </div>
          </div>

          <!-- Payment Information -->
          <div>
            <h4 class="font-semibold mb-2">Payment Information</h4>
            <div class="text-sm text-gray-600">
              <p>Method: {{ formatPaymentMethod(order.payment.method) }}</p>
              <p v-if="order.payment.method === 'card'">
                Card ending in {{ order.payment.card?.number?.slice(-4) || '****' }}
              </p>
            </div>
          </div>

          <!-- Order Timeline -->
          <div>
            <h4 class="font-semibold mb-2">Order Timeline</h4>
            <div class="space-y-2">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                <div class="text-sm">
                  <p class="font-medium">Order Placed</p>
                  <p class="text-gray-600">{{ formatDate(order.createdAt) }}</p>
                </div>
              </div>
              
              <div v-if="order.status !== 'processing'" class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div class="text-sm">
                  <p class="font-medium">Order Shipped</p>
                  <p class="text-gray-600">{{ formatDate(order.shippedAt || order.createdAt) }}</p>
                </div>
              </div>
              
              <div v-if="order.status === 'delivered'" class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                <div class="text-sm">
                  <p class="font-medium">Order Delivered</p>
                  <p class="text-gray-600">{{ formatDate(order.deliveredAt || order.createdAt) }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Price Breakdown -->
          <div>
            <h4 class="font-semibold mb-2">Price Breakdown</h4>
            <div class="space-y-1 text-sm">
              <div class="flex justify-between">
                <span>Subtotal</span>
                <span>RWF {{ formatPrice(order.totals.subtotal) }}</span>
              </div>
              <div class="flex justify-between">
                <span>Shipping</span>
                <span>{{ order.totals.shipping === 0 ? 'FREE' : `RWF ${formatPrice(order.totals.shipping)}` }}</span>
              </div>
              <div class="flex justify-between">
                <span>Tax (18%)</span>
                <span>RWF {{ formatPrice(order.totals.tax) }}</span>
              </div>
              <div class="flex justify-between font-semibold pt-2 border-t">
                <span>Total</span>
                <span>RWF {{ formatPrice(order.totals.total) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const statusFilter = ref('')
const expandedOrders = ref([])

const filteredOrders = computed(() => {
  if (!statusFilter.value) {
    return authStore.orders
  }
  return authStore.orders.filter(order => order.status === statusFilter.value)
})

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatStatus = (status) => {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

const formatPaymentMethod = (method) => {
  const methods = {
    card: 'Credit/Debit Card',
    mobile: 'Mobile Money',
    cash: 'Cash on Delivery'
  }
  return methods[method] || method
}

const getStatusClass = (status) => {
  const classes = {
    processing: 'bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded',
    shipped: 'bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded',
    delivered: 'bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded',
    cancelled: 'bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded'
  }
  return classes[status] || classes.processing
}

const toggleOrderDetails = (orderId) => {
  const index = expandedOrders.value.indexOf(orderId)
  if (index > -1) {
    expandedOrders.value.splice(index, 1)
  } else {
    expandedOrders.value.push(orderId)
  }
}

// Load user orders on mount
onMounted(() => {
  authStore.loadUserOrders()
})
</script>
