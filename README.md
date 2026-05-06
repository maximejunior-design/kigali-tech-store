# Kigali Tech Store

A full-featured e-commerce Single Page Application (SPA) built with Vue 3, designed for the Rwandan market. This project demonstrates modern web development practices including state management, routing, and responsive design.

## 🌟 Features

### Core E-Commerce Functionality
- **Product Catalog**: Dynamic product listings with filtering, sorting, and search
- **Product Details**: Detailed product pages with image galleries and specifications
- **Shopping Cart**: Full cart management with quantity adjustments and price calculations
- **Wishlist**: Save favorite products for later purchase
- **User Authentication**: Login, registration, and profile management
- **Checkout Process**: Multi-step checkout with multiple payment methods
- **Order History**: Track and view past orders

### Technical Features
- **Vue 3 Composition API**: Modern reactive programming
- **Vue Router**: Client-side routing with navigation guards
- **Pinia State Management**: Centralized state for cart, auth, and products
- **Tailwind CSS**: Responsive, utility-first styling with Rwanda-themed colors
- **Fake Store API Integration**: Real product data and categories
- **LocalStorage Persistence**: Cart, wishlist, and user data persistence
- **Toast Notifications**: User-friendly feedback system
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML

### Payment Methods
- Credit/Debit Cards (Stripe-ready integration)
- Mobile Money (MTN Mobile Money, Airtel Money)
- Cash on Delivery

## 🛠️ Technology Stack

- **Frontend**: Vue 3.5.33
- **Build Tool**: Vite 8.0.10
- **Routing**: Vue Router 4.6.4
- **State Management**: Pinia 3.0.4
- **HTTP Client**: Axios 1.16.0
- **Styling**: Tailwind CSS 4.2.4
- **Payment**: Stripe.js 9.4.0 (ready for integration)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kigali-tech-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
kigali-tech-store/
├── src/
│   ├── assets/          # Static assets (CSS, images)
│   ├── components/      # Reusable Vue components
│   │   ├── Header.vue
│   │   ├── Footer.vue
│   │   ├── ProductCard.vue
│   │   └── ToastContainer.vue
│   ├── composables/     # Composition API utilities
│   ├── router/          # Vue Router configuration
│   ├── stores/          # Pinia stores
│   │   ├── auth.js      # Authentication state
│   │   ├── cart.js      # Shopping cart state
│   │   ├── wishlist.js  # Wishlist state
│   │   └── products.js  # Products state
│   ├── views/           # Page components
│   │   ├── Home.vue
│   │   ├── ProductsList.vue
│   │   ├── ProductDetail.vue
│   │   ├── Cart.vue
│   │   ├── Checkout.vue
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   └── Profile.vue
│   ├── App.vue          # Root component
│   └── main.js          # Application entry point
├── public/              # Public assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── tailwind.config.js   # Tailwind CSS configuration
```

## 🔐 Authentication

### Demo Accounts
- **User**: `user@example.com` / `password123`
- **Admin**: `admin@example.com` / `admin123`

### Authentication Features
- JWT token simulation
- Protected routes with navigation guards
- Persistent login sessions
- Profile management

## 🛒 Shopping Features

### Product Management
- Dynamic product loading from Fake Store API
- Category-based filtering
- Price range filtering
- Search functionality
- Sorting options (price, rating, name)

### Cart Features
- Add/remove items
- Quantity adjustment
- Price calculations (subtotal, tax, shipping)
- LocalStorage persistence
- Promo code support

### Checkout Process
1. **Shipping Information**: Address and contact details
2. **Payment Method**: Card, Mobile Money, or Cash on Delivery
3. **Order Review**: Final confirmation before placing order

## 🎨 Design System

### Rwanda-Themed Colors
- `rwanda-blue`: #0052CC (Primary)
- `rwanda-yellow`: #FFD100 (Accent)
- `rwanda-green`: #00A651 (Success)
- `kigali-sky`: #87CEEB (Info)
- `kigali-sunset`: #FF6B6B (Warning)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface
- Optimized for all screen sizes

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific variables:

```env
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key_here
VITE_API_BASE_URL=https://fakestoreapi.com
```

### Tailwind CSS Customization
The project uses custom Rwanda-themed colors and utility classes. Modify `tailwind.config.js` for additional customizations.

## 📦 Deployment

### Netlify Deployment
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Manual Deployment
1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting provider

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 API Integration

### Fake Store API
The project uses the Fake Store API for product data:
- Products: `https://fakestoreapi.com/products`
- Categories: `https://fakestoreapi.com/products/categories`
- Product by ID: `https://fakestoreapi.com/products/{id}`

### Real API Integration
To integrate with a real API:
1. Update the `API_BASE_URL` in `src/stores/products.js`
2. Modify the data structure in stores to match your API
3. Update error handling as needed

## 💳 Payment Integration

### Stripe Setup
1. Create a Stripe account
2. Get your test API keys
3. Add keys to environment variables
4. Implement the payment processing in `Checkout.vue`

### Mobile Money Integration
The payment form is ready for Mobile Money integration with local Rwandan providers.

## 🔒 Security Considerations

- Input validation on all forms
- XSS protection through Vue's built-in sanitization
- CSRF protection considerations for real backend integration
- Secure authentication token handling
- Environment variable usage for sensitive data

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Troubleshooting

### Common Issues

1. **Tailwind CSS not working**
   - Ensure PostCSS is properly configured
   - Check that `tailwind.config.js` content paths are correct

2. **API errors**
   - Check network connectivity
   - Verify API endpoints are accessible
   - Check browser console for detailed errors

3. **State persistence issues**
   - Clear localStorage if data is corrupted
   - Check browser storage permissions

## 📊 Performance

### Optimization Features
- Lazy loading for route components
- Image lazy loading
- Efficient state management with Pinia
- Optimized bundle size with Vite
- CSS purging with Tailwind

### Performance Metrics
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## 🗺️ Roadmap

### Future Enhancements
- [ ] Real backend API integration
- [ ] Advanced search with filters
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Multi-language support (English/Kinyarwanda)
- [ ] PWA capabilities
- [ ] Real-time inventory updates
- [ ] Advanced analytics integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Lead Developer**: [Your Name]
- **Project Manager**: [Manager Name]
- **UI/UX Designer**: [Designer Name]

## 📞 Support

For support and inquiries:
- Email: info@kigalitechstore.rw
- Phone: +250 788 123 456
- Address: KG 123 Ave, Kigali, Rwanda

---

**Built with ❤️ for the Rwandan tech community**
