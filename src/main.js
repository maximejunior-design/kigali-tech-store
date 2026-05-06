import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Import Tailwind CSS
import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize stores and load persisted data
const authStore = pinia._s.get('auth')
const cartStore = pinia._s.get('cart')
const wishlistStore = pinia._s.get('wishlist')

if (authStore) {
  authStore.init()
}
if (cartStore) {
  cartStore.loadFromLocalStorage()
}
if (wishlistStore) {
  wishlistStore.loadFromLocalStorage()
}

app.mount('#app')
