<template>
  <div class="max-w-2xl mx-auto text-center">
    <!-- Success Icon -->
    <div class="mb-8">
      <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <svg class="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
    </div>

    <!-- Success Message -->
    <h1 class="text-3xl font-bold text-gray-800 mb-4">Order Successful!</h1>
    <p class="text-lg text-gray-600 mb-8">
      Thank you for your order. We've received your order and will begin processing it right away.
    </p>

    <!-- Order Details -->
    <div class="card p-6 mb-8 text-left">
      <h2 class="text-xl font-semibold mb-4">Order Details</h2>
      
      <div class="space-y-3">
        <div class="flex justify-between">
          <span class="text-gray-600">Order Number:</span>
          <span class="font-medium">#{{ orderId }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Order Date:</span>
          <span class="font-medium">{{ formatDate(new Date()) }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Payment Method:</span>
          <span class="font-medium">{{ paymentMethod }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Estimated Delivery:</span>
          <span class="font-medium">{{ estimatedDelivery }}</span>
        </div>
        <div class="border-t pt-3">
          <div class="flex justify-between text-lg font-semibold">
            <span>Total Amount:</span>
            <span class="text-rwanda-blue">RWF {{ formatPrice(orderTotal) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Next Steps -->
    <div class="card p-6 mb-8 text-left">
      <h2 class="text-xl font-semibold mb-4">What's Next?</h2>
      
      <div class="space-y-4">
        <div class="flex items-start space-x-3">
          <div class="w-8 h-8 bg-rwanda-blue text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            1
          </div>
          <div>
            <h3 class="font-medium">Order Confirmation</h3>
            <p class="text-gray-600 text-sm">You'll receive an email confirmation shortly with your order details.</p>
          </div>
        </div>
        
        <div class="flex items-start space-x-3">
          <div class="w-8 h-8 bg-rwanda-blue text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            2
          </div>
          <div>
            <h3 class="font-medium">Order Processing</h3>
            <p class="text-gray-600 text-sm">We'll process your order within 24 hours and prepare it for shipping.</p>
          </div>
        </div>
        
        <div class="flex items-start space-x-3">
          <div class="w-8 h-8 bg-rwanda-blue text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            3
          </div>
          <div>
            <h3 class="font-medium">Shipping</h3>
            <p class="text-gray-600 text-sm">Your order will be shipped and you'll receive tracking information.</p>
          </div>
        </div>
        
        <div class="flex items-start space-x-3">
          <div class="w-8 h-8 bg-rwanda-blue text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            4
          </div>
          <div>
            <h3 class="font-medium">Delivery</h3>
            <p class="text-gray-600 text-sm">Your order will be delivered to your specified address.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <RouterLink to="/profile/orders" class="btn-primary">
        View Order History
      </RouterLink>
      <RouterLink to="/products" class="btn-secondary">
        Continue Shopping
      </RouterLink>
    </div>

    <!-- Customer Support -->
    <div class="mt-12 p-6 bg-gray-50 rounded-lg">
      <h3 class="text-lg font-semibold mb-2">Need Help?</h3>
      <p class="text-gray-600 mb-4">
        Our customer support team is here to help you with any questions about your order.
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
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// Generate order details (in a real app, these would come from the order data)
const orderId = computed(() => {
  return route.query.orderId || Math.floor(Math.random() * 1000000)
})

const orderTotal = computed(() => {
  return parseFloat(route.query.total) || 0
})

const paymentMethod = computed(() => {
  return route.query.paymentMethod || 'Credit/Debit Card'
})

const estimatedDelivery = computed(() => {
  const date = new Date()
  date.setDate(date.getDate() + 3) // 3 days from now
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
})

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Redirect to login if not authenticated
onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login?redirect=/order-success')
  }
})
</script>
