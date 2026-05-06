// This is a mock backend API for confirming Stripe payments
// In production, you would connect to your actual backend server

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { paymentIntentId, paymentMethodId } = req.body
    
    // Stripe secret key from environment variables
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    
    // Retrieve and confirm payment intent
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)
    
    if (paymentIntent.status === 'succeeded') {
      res.status(200).json({
        success: true,
        message: 'Payment confirmed successfully',
        paymentIntent: paymentIntent
      })
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment not completed',
        status: paymentIntent.status
      })
    }
  } catch (error) {
    console.error('Payment confirmation error:', error)
    res.status(500).json({ 
      error: 'Failed to confirm payment',
      message: error.message 
    })
  }
}
