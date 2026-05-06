# Stripe Integration Setup Guide

## Overview
Kigali Tech Store now supports real Stripe payment processing for credit/debit card payments.

## Setup Instructions

### 1. Get Stripe API Keys
1. Sign up for a Stripe account at [stripe.com](https://stripe.com)
2. Go to Dashboard → Developers → API keys
3. Copy your **Publishable Key** and **Secret Key**

### 2. Update Configuration

#### Frontend Configuration
Update `src/utils/stripe.js`:
```javascript
const STRIPE_PUBLISHABLE_KEY = 'pk_live_your_publishable_key' // Replace with your actual key
```

#### Backend Configuration
Update API files with your secret key:
- `api/create-payment-intent.js`
- `api/confirm-payment.js`

```javascript
const stripe = require('stripe')('sk_live_your_secret_key') // Replace with your actual key
```

### 3. Deploy Backend APIs
Deploy the API endpoints to your server:
- `/api/create-payment-intent` - Creates payment intents
- `/api/confirm-payment` - Confirms payments

### 4. Payment Flow
1. Customer fills card details
2. Frontend creates payment intent via API
3. Stripe processes payment securely
4. Payment is confirmed and order is placed

### 5. Testing
- Use test keys for development
- Use live keys for production
- Test with Stripe test cards:
  - Card Number: 4242424242424242
  - Expiry: Any future date
  - CVC: Any 3 digits
  - ZIP: Any 5 digits

### 6. Security Notes
- Never expose secret keys in frontend code
- Use HTTPS for all API calls
- Validate card details before sending to Stripe
- Implement proper error handling

### 7. Supported Payments
- ✅ Credit/Debit Cards (via Stripe)
- ✅ Mobile Money (MoMo, Airtel Money, Tigo Cash)
- ✅ Bank Transfer
- ✅ Cash on Delivery

## Currency Support
The application supports Rwandan Francs (RWF) by default.

## Need Help?
For technical support or questions about Stripe integration, contact the development team.
