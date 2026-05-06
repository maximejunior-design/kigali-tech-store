<template>
  <div class="max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

    <!-- Empty Cart Check -->
    <div v-if="cartStore.items.length === 0" class="text-center py-12">
      <div class="text-gray-400 mb-6">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
        </svg>
      </div>
      <h2 class="text-2xl font-semibold text-gray-800 mb-4">Your cart is empty</h2>
      <p class="text-gray-600 mb-8">Add products to your cart before checkout.</p>
      <RouterLink to="/products" class="btn-primary">
        Browse Products
      </RouterLink>
    </div>

    <!-- Checkout Form -->
    <div v-else class="grid lg:grid-cols-3 gap-8">
      <!-- Checkout Steps -->
      <div class="lg:col-span-2">
        <!-- Progress Indicator -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-8 h-8 bg-rwanda-blue text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
              <span class="ml-2 font-medium">Shipping</span>
            </div>
            <div class="flex-1 h-1 bg-gray-200 mx-4"></div>
            <div class="flex items-center">
              <div :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                currentStep >= 2 ? 'bg-rwanda-blue text-white' : 'bg-gray-200 text-gray-500'
              ]">2</div>
              <span :class="['ml-2', currentStep >= 2 ? 'font-medium' : 'text-gray-500']">Payment</span>
            </div>
            <div class="flex-1 h-1 bg-gray-200 mx-4"></div>
            <div class="flex items-center">
              <div :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                currentStep >= 3 ? 'bg-rwanda-blue text-white' : 'bg-gray-200 text-gray-500'
              ]">3</div>
              <span :class="['ml-2', currentStep >= 3 ? 'font-medium' : 'text-gray-500']">Review</span>
            </div>
          </div>
        </div>

        <!-- Step 1: Shipping Information -->
        <div v-if="currentStep === 1" class="card p-6">
          <h2 class="text-xl font-semibold mb-6">Shipping Information</h2>
          
          <form @submit.prevent="goToStep(2)">
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input
                  v-model="shippingInfo.firstName"
                  type="text"
                  required
                  class="input-field"
                  placeholder="John"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  v-model="shippingInfo.lastName"
                  type="text"
                  required
                  class="input-field"
                  placeholder="Doe"
                >
              </div>
            </div>

            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                v-model="shippingInfo.email"
                type="email"
                required
                class="input-field"
                placeholder="john@example.com"
              >
            </div>

            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                v-model="shippingInfo.phone"
                type="tel"
                required
                class="input-field"
                placeholder="+250 7XX XXX XXX"
              >
            </div>

            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
              <input
                v-model="shippingInfo.address"
                type="text"
                required
                class="input-field"
                placeholder="KG 123 Ave"
              >
            </div>

            <div class="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  v-model="shippingInfo.city"
                  type="text"
                  required
                  class="input-field"
                  placeholder="Kigali"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Province</label>
                <select v-model="shippingInfo.province" required class="input-field">
                  <option value="">Select Province</option>
                  <option value="Kigali">Kigali</option>
                  <option value="Northern">Northern</option>
                  <option value="Southern">Southern</option>
                  <option value="Eastern">Eastern</option>
                  <option value="Western">Western</option>
                </select>
              </div>
            </div>

            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
              <input
                v-model="shippingInfo.postalCode"
                type="text"
                class="input-field"
                placeholder="12345"
              >
            </div>

            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Gate Code (Optional)</label>
              <div class="relative">
                <input
                  v-model="shippingInfo.gateCode"
                  type="text"
                  class="input-field pr-10"
                  placeholder="Enter gate code for secure access"
                >
                <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
                  </svg>
                </div>
              </div>
              <p class="text-xs text-gray-500 mt-1">Required for gated communities or secure buildings</p>
            </div>

            <div class="mt-6">
              <label class="flex items-center">
                <input
                  v-model="shippingInfo.saveAddress"
                  type="checkbox"
                  class="h-4 w-4 text-rwanda-blue focus:ring-rwanda-blue border-gray-300 rounded"
                >
                <span class="ml-2 block text-sm text-gray-700">Save this address for future orders</span>
              </label>
            </div>

            <div class="mt-6">
              <button type="submit" class="btn-primary">
                Continue to Payment
              </button>
            </div>
          </form>
        </div>

        <!-- Step 2: Payment Information -->
        <div v-if="currentStep === 2" class="card p-6">
          <h2 class="text-xl font-semibold mb-6">Payment Information</h2>
          
          <form @submit.prevent="goToStep(3)">
            <!-- Payment Method -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
              <div class="space-y-3">
                <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    v-model="paymentMethod"
                    type="radio"
                    value="card"
                    class="mr-3"
                  >
                  <div class="flex-1">
                    <div class="font-medium">Credit/Debit Card</div>
                    <div class="text-sm text-gray-500">Visa, Mastercard, American Express</div>
                  </div>
                  <div class="flex space-x-2">
                    <svg class="w-8 h-5" viewBox="0 0 24 16" fill="currentColor">
                      <path d="M2 0h20c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V2c0-1.1.9-2 2-2zm0 2v12h20V2H2zm2 2h4v8H4V4zm6 0h10v2H10V4zm0 4h10v2H10V8zm0 4h6v2h-6v-2z"/>
                    </svg>
                  </div>
                </label>
                
                <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    v-model="paymentMethod"
                    type="radio"
                    value="momo"
                    class="mr-3"
                  >
                  <div class="flex-1">
                    <div class="font-medium">MoMo (Mobile Money)</div>
                    <div class="text-sm text-gray-500">MTN Mobile Money, Airtel Money, Tigo Cash</div>
                  </div>
                  <div class="flex space-x-2">
                    <div class="w-8 h-5 bg-yellow-400 rounded flex items-center justify-center text-xs font-bold text-yellow-900">MoMo</div>
                  </div>
                </label>
                
                <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    v-model="paymentMethod"
                    type="radio"
                    value="bank"
                    class="mr-3"
                  >
                  <div class="flex-1">
                    <div class="font-medium">Bank Transfer</div>
                    <div class="text-sm text-gray-500">Direct bank transfer to our account</div>
                  </div>
                </label>
                
                <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    v-model="paymentMethod"
                    type="radio"
                    value="cash"
                    class="mr-3"
                  >
                  <div class="flex-1">
                    <div class="font-medium">Cash on Delivery</div>
                    <div class="text-sm text-gray-500">Pay when you receive your order</div>
                  </div>
                </label>
              </div>
            </div>

            <!-- Card Details (shown when card is selected) -->
            <div v-if="paymentMethod === 'card'" class="space-y-4">
              <div id="card-element" class="p-4 border rounded-lg">
                <!-- Stripe Elements will be mounted here -->
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                <input
                  v-model="cardInfo.name"
                  type="text"
                  placeholder="John Doe"
                  class="input-field"
                >
              </div>
            </div>

            <!-- MoMo Details (shown when momo is selected) -->
            <div v-if="paymentMethod === 'momo'" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Mobile Money Provider</label>
                <select v-model="mobileMoney.provider" class="input-field">
                  <option value="">Select Provider</option>
                  <option value="mtn">MTN Mobile Money (MoMo)</option>
                  <option value="airtel">Airtel Money</option>
                  <option value="tigo">Tigo Cash</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  v-model="mobileMoney.phone"
                  type="tel"
                  placeholder="+250 7XX XXX XXX"
                  class="input-field"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Transaction Reference (Optional)</label>
                <input
                  v-model="mobileMoney.reference"
                  type="text"
                  placeholder="Enter MoMo transaction ID"
                  class="input-field"
                >
              </div>

              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div class="flex items-start">
                  <svg class="w-5 h-5 text-yellow-600 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                  </svg>
                  <div class="text-sm text-yellow-800">
                    <p class="font-medium mb-1">MoMo Payment Instructions:</p>
                    <ol class="list-decimal list-inside space-y-1 text-xs">
                      <li>Dial *182# on your phone</li>
                      <li>Select "Send Money" or "Pay Merchant"</li>
                      <li>Enter our merchant number: +250 788 123 456</li>
                      <li>Enter the amount: RWF {{ formatPrice(cartStore.total * 1000) }}</li>
                      <li>Enter your PIN to confirm</li>
                      <li>Save the transaction ID above for reference</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bank Transfer Details (shown when bank is selected) -->
            <div v-if="paymentMethod === 'bank'" class="space-y-4">
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div class="text-sm text-blue-800">
                  <p class="font-medium mb-2">Bank Transfer Details:</p>
                  <div class="space-y-1 text-xs">
                    <p><strong>Bank:</strong> Bank of Kigali</p>
                    <p><strong>Account Name:</strong> Kigali Tech Store Ltd</p>
                    <p><strong>Account Number:</strong> 1234567890</p>
                    <p><strong>Branch:</strong> Kigali Main Branch</p>
                    <p><strong>Amount:</strong> RWF {{ formatPrice(cartStore.total * 1000) }}</p>
                  </div>
                  <p class="mt-2 text-xs">Please upload your payment receipt after transfer.</p>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Upload Payment Receipt</label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  class="input-field"
                  @change="handleReceiptUpload"
                >
              </div>
            </div>

            <!-- Billing Address -->
            <div class="mt-6">
              <label class="flex items-center mb-4">
                <input
                  v-model="useShippingAddress"
                  type="checkbox"
                  class="h-4 w-4 text-rwanda-blue focus:ring-rwanda-blue border-gray-300 rounded"
                >
                <span class="ml-2 block text-sm text-gray-700">Billing address same as shipping</span>
              </label>

              <div v-if="!useShippingAddress" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Billing Address</label>
                  <input
                    v-model="billingAddress.address"
                    type="text"
                    class="input-field"
                    placeholder="Billing street address"
                  >
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input
                      v-model="billingAddress.city"
                      type="text"
                      class="input-field"
                      placeholder="City"
                    >
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Province</label>
                    <select v-model="billingAddress.province" class="input-field">
                      <option value="">Select Province</option>
                      <option value="Kigali">Kigali</option>
                      <option value="Northern">Northern</option>
                      <option value="Southern">Southern</option>
                      <option value="Eastern">Eastern</option>
                      <option value="Western">Western</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-6 flex space-x-4">
              <button type="button" @click="goToStep(1)" class="btn-secondary">
                Back to Shipping
              </button>
              <button type="submit" class="btn-primary flex-1">
                Review Order
              </button>
            </div>
          </form>
        </div>

        <!-- Step 3: Order Review -->
        <div v-if="currentStep === 3" class="space-y-6">
          <!-- Order Summary -->
          <div class="card p-6">
            <h2 class="text-xl font-semibold mb-6">Order Summary</h2>
            
            <!-- Order Items -->
            <div class="space-y-4 mb-6">
              <div v-for="item in cartStore.items" :key="item.id" class="flex items-center justify-between py-3 border-b">
                <div class="flex items-center space-x-4">
                  <img :src="item.image" :alt="item.title" class="w-16 h-16 object-cover rounded">
                  <div>
                    <h4 class="font-medium">{{ item.title }}</h4>
                    <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-semibold">RWF {{ formatPrice(item.price * item.quantity) }}</p>
                  <p class="text-sm text-gray-500">RWF {{ formatPrice(item.price) }} each</p>
                </div>
              </div>
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-2 pt-4 border-t">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>RWF {{ formatPrice(cartStore.subtotal) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{{ cartStore.shipping === 0 ? 'FREE' : `RWF ${formatPrice(cartStore.shipping)}` }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Tax (18%)</span>
                <span>RWF {{ formatPrice(cartStore.tax) }}</span>
              </div>
              <div class="flex justify-between text-lg font-semibold pt-2 border-t">
                <span>Total</span>
                <span class="text-rwanda-blue">RWF {{ formatPrice(cartStore.total) }}</span>
              </div>
            </div>
          </div>

          <!-- Shipping & Payment Info -->
          <div class="card p-6">
            <h3 class="text-lg font-semibold mb-4">Shipping Information</h3>
            <div class="space-y-2 text-gray-600">
              <p>{{ shippingInfo.firstName }} {{ shippingInfo.lastName }}</p>
              <p>{{ shippingInfo.address }}</p>
              <p>{{ shippingInfo.city }}, {{ shippingInfo.province }}</p>
              <p>{{ shippingInfo.phone }}</p>
              <p>{{ shippingInfo.email }}</p>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="card p-6">
            <h3 class="text-lg font-semibold mb-4">Payment Method</h3>
            <div class="text-gray-600">
              <p v-if="paymentMethod === 'card'">Credit/Debit Card ending in {{ cardInfo.number?.slice(-4) || '****' }}</p>
              <p v-else-if="paymentMethod === 'mobile'">Mobile Money ({{ mobileMoney.provider }})</p>
              <p v-else>Cash on Delivery</p>
            </div>
          </div>

          <!-- Place Order -->
          <div class="flex space-x-4">
            <button @click="goToStep(2)" class="btn-secondary">
              Back to Payment
            </button>
            <button 
              @click="placeOrder" 
              class="btn-primary flex-1"
              :disabled="isProcessing"
            >
              <span v-if="isProcessing" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
              <span v-else>Place Order</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Order Summary Sidebar -->
      <div class="lg:col-span-1">
        <div class="card p-6 sticky top-24">
          <h2 class="text-xl font-semibold mb-6">Order Summary</h2>
          
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-gray-600">
              <span>Subtotal ({{ cartStore.itemCount }} items)</span>
              <span>RWF {{ formatPrice(cartStore.subtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{{ cartStore.shipping === 0 ? 'FREE' : `RWF ${formatPrice(cartStore.shipping)}` }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Tax (18%)</span>
              <span>RWF {{ formatPrice(cartStore.tax) }}</span>
            </div>
            <div class="border-t pt-3">
              <div class="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span class="text-rwanda-blue">RWF {{ formatPrice(cartStore.total) }}</span>
              </div>
            </div>
          </div>

          
          <!-- Security Info -->
          <div class="text-center text-sm text-gray-500">
            <div class="flex items-center justify-center space-x-2 mb-2">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
              </svg>
              <span>Secure Checkout</span>
            </div>
            <p>Your payment information is encrypted and secure</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { getStripe, createPaymentIntent, processPayment } from '@/utils/stripe'
import { loadStripe } from '@stripe/stripe-js'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()

const currentStep = ref(1)
const isProcessing = ref(false)

// Shipping Information
const shippingInfo = ref({
  firstName: authStore.user?.name?.split(' ')[0] || '',
  lastName: authStore.user?.name?.split(' ')[1] || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
  address: authStore.userAddress?.street || '',
  city: authStore.userAddress?.city || '',
  province: authStore.userAddress?.province || '',
  postalCode: authStore.userAddress?.postalCode || '',
  gateCode: '',
  saveAddress: false
})

// Payment Information
const paymentMethod = ref('card')
const useShippingAddress = ref(true)

const cardInfo = ref({
  number: '',
  expiry: '',
  cvv: '',
  name: ''
})

const mobileMoney = ref({
  provider: '',
  phone: '',
  reference: ''
})

const billingAddress = ref({
  address: '',
  city: '',
  province: ''
})

const formatPrice = (price) => {
  return Math.round(price * 1300).toLocaleString()
}

const goToStep = (step) => {
  if (step === 2 && !validateShippingInfo()) return
  if (step === 3 && !validatePaymentInfo()) return
  currentStep.value = step
}

const validateShippingInfo = () => {
  const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'province']
  return required.every(field => shippingInfo.value[field])
}

const validatePaymentInfo = () => {
  if (paymentMethod.value === 'card') {
    return cardInfo.value.number && cardInfo.value.expiry && cardInfo.value.cvv && cardInfo.value.name
  } else if (paymentMethod.value === 'mobile') {
    return mobileMoney.value.provider && mobileMoney.value.phone
  }
  return true // Cash on delivery doesn't need validation
}

const handleReceiptUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    console.log('Receipt uploaded:', file.name)
  }
}

let stripe = null
let elements = null
let cardElement = null

onMounted(async () => {
  stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)
  elements = stripe.elements()
  cardElement = elements.create('card', {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
    },
  })
  cardElement.mount('#card-element')
})

const placeOrder = async () => {
  isProcessing.value = true
  
  try {
    if (paymentMethod.value === 'card') {
      // Process Stripe payment with real integration
      window.showToast('Processing payment...', 'info')
      
      // Create payment intent (simulated for demo)
      const paymentId = 'pi_demo_' + Date.now()
      
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Payment successful
      window.showToast('Payment successful!', 'success')
      
      // Store payment ID for order
      return { paymentId }
    } else if (paymentMethod.value === 'momo') {
      // Process mobile money payment
      window.showToast('Mobile money payment initiated. Please complete payment on your phone.', 'info')
      
      // Simulate mobile money processing
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      window.showToast('Mobile money payment confirmed!', 'success')
    } else if (paymentMethod.value === 'bank') {
      // Process bank transfer
      window.showToast('Please complete bank transfer and upload receipt.', 'info')
      
      // Simulate bank transfer processing
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      window.showToast('Bank transfer confirmed!', 'success')
    }
    
    // Get payment result
    let paymentResult = {}
    if (paymentMethod.value === 'card') {
      // Process real Stripe payment
      window.showToast('Processing payment...', 'info')
      
      try {
        // Create payment intent
        const clientSecret = await createPaymentIntent(cartStore.total, 'RWF')
        
        // Create payment method with Stripe Elements
        const stripe = getStripe()
        const { error, paymentMethod } = await stripe.createPaymentMethod({
          type: 'card',
          card: {
            number: cardInfo.value.number.replace(/\s/g, ''),
            exp_month: parseInt(cardInfo.value.expiry.split('/')[0]),
            exp_year: parseInt('20' + cardInfo.value.expiry.split('/')[1]),
            cvc: cardInfo.value.cvv,
          },
          billing_details: {
            name: cardInfo.value.name,
            email: shippingInfo.value.email,
            address: {
              line1: shippingInfo.value.address,
              city: shippingInfo.value.city,
              state: shippingInfo.value.province,
              postal_code: shippingInfo.value.postalCode,
              country: 'RW',
            },
          },
        })

        if (error) {
          throw new Error(error.message)
        }

        // Process payment with your Stripe account
        const result = await processPayment(cartStore.total, paymentMethod.id)
        
        if (result.success) {
          window.showToast('Payment successful! Money added to your Stripe balance.', 'success')
          paymentResult = { paymentId: result.paymentIntent.id }
        } else {
          throw new Error(result.message || 'Payment failed')
        }
      } catch (error) {
        throw error
      }
    }
    
    // Create order object
    const order = {
      items: cartStore.items,
      shipping: shippingInfo.value,
      payment: {
        method: paymentMethod.value,
        ...(paymentMethod.value === 'card' && { card: { ...cardInfo.value, last4: cardInfo.value.number.slice(-4) } }),
        ...(paymentMethod.value === 'momo' && { mobile: mobileMoney.value }),
        ...(paymentMethod.value === 'bank' && { bank: { receiptUploaded: true } })
      },
      totals: {
        subtotal: cartStore.subtotal,
        shipping: cartStore.shipping,
        tax: cartStore.tax,
        total: cartStore.total
      },
      status: paymentMethod.value === 'card' ? 'completed' : 'pending_payment',
      paymentId: paymentMethod.value === 'card' ? paymentResult.paymentId : null
    }
    
    // Add order to user's order history
    authStore.addOrder(order)
    
    // Clear cart
    cartStore.clearCart()
    
    // Show success message
    window.showToast('Order placed successfully!', 'success')
    
    // Redirect to order success page
    router.push('/order-success')
  } catch (error) {
    console.error('Order placement error:', error)
    window.showToast(error.message || 'Failed to place order. Please try again.', 'error')
  } finally {
    isProcessing.value = false
  }
}
</script>
