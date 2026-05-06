// Real Stripe payment processing backend
// This processes payments and charges your Stripe account balance

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { amount, currency = 'RWF', paymentMethodId } = req.body
    
    // Your actual Stripe secret key
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    
    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: currency.toLowerCase(),
      payment_method: paymentMethodId,
      confirm: true, // Automatically confirm the payment
      metadata: {
        integration_check: 'accept_a_payment',
        source: 'kigali-tech-store'
      }
    })

    if (paymentIntent.status === 'succeeded') {
      res.status(200).json({
        success: true,
        message: 'Payment processed successfully',
        paymentIntent: {
          id: paymentIntent.id,
          status: paymentIntent.status,
          amount: paymentIntent.amount,
          currency: paymentIntent.currency
        }
      })
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment failed',
        paymentIntent: {
          id: paymentIntent.id,
          status: paymentIntent.status,
          last_payment_error: paymentIntent.last_payment_error?.message
        }
      })
    }
  } catch (error) {
    console.error('Payment processing error:', error)
    res.status(500).json({ 
      error: 'Failed to process payment',
      message: error.message 
    })
  }
}
