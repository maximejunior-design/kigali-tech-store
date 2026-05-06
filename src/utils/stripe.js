import { loadStripe } from '@stripe/stripe-js'

// Stripe publishable key from environment variables
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51TTihTRrnCECOFRz9fWxdOwNzCyUw7znEzFVRCTjgmXhpY3UXm1iBOYDknhuYx11oRM5KQPhzlKSGjRxHDCl0RH300DtAHnx0A'

let stripeInstance = null

export const getStripe = () => {
  if (!stripeInstance) {
    stripeInstance = loadStripe(STRIPE_PUBLISHABLE_KEY)
  }
  return stripeInstance
}

export const createPaymentIntent = async (amount, currency = 'RWF') => {
  try {
    // This would normally call your backend API
    // For now, we'll create a mock payment intent
    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convert to cents
        currency: currency,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create payment intent')
    }

    const { clientSecret } = await response.json()
    return clientSecret
  } catch (error) {
    console.error('Error creating payment intent:', error)
    throw error
  }
}

export const confirmPayment = async (paymentIntentId, paymentMethodId) => {
  try {
    const response = await fetch('/api/confirm-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentIntentId,
        paymentMethodId,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to confirm payment')
    }

    return await response.json()
  } catch (error) {
    console.error('Error confirming payment:', error)
    throw error
  }
}
