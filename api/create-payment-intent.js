// This is a mock backend API for Stripe payment intents
// In production, you would connect to your actual backend server

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { amount, currency = 'RWF' } = req.body
    
    // Stripe secret key from environment variables
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    
    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount),
      currency: currency.toLowerCase(),
      automatic_payment_methods: {
        enabled: ['card']
      },
      metadata: {
        integration_check: 'accept_a_payment'
      }
    })

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    })
  } catch (error) {
    console.error('Payment intent creation error:', error)
    res.status(500).json({ 
      error: 'Failed to create payment intent',
      message: error.message 
    })
  }
}
