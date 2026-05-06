import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Lazy loaded components
const Home = () => import('@/views/Home.vue')
const ProductsLayout = () => import('@/views/ProductsLayout.vue')
const ProductsList = () => import('@/views/ProductsList.vue')
const ProductDetail = () => import('@/views/ProductDetail.vue')
const Cart = () => import('@/views/Cart.vue')
const Wishlist = () => import('@/views/Wishlist.vue')
const Checkout = () => import('@/views/Checkout.vue')
const Profile = () => import('@/views/Profile.vue')
const Orders = () => import('@/views/Orders.vue')
const ProfileWishlist = () => import('@/views/ProfileWishlist.vue')
const Login = () => import('@/views/Login.vue')
const Register = () => import('@/views/Register.vue')
const NotFound = () => import('@/views/NotFound.vue')
const OrderSuccess = () => import('@/views/OrderSuccess.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'Home - Kigali Tech Store' }
  },
  {
    path: '/products',
    component: ProductsLayout,
    meta: { title: 'Products - Kigali Tech Store' },
    children: [
      {
        path: '',
        name: 'ProductsList',
        component: ProductsList
      },
      {
        path: ':id',
        name: 'ProductDetail',
        component: ProductDetail,
        props: true,
        meta: { title: 'Product Details - Kigali Tech Store' }
      }
    ]
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { title: 'Shopping Cart - Kigali Tech Store' }
  },
  {
    path: '/wishlist',
    name: 'Wishlist',
    component: Wishlist,
    meta: { title: 'My Wishlist - Kigali Tech Store' }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { 
      title: 'Checkout - Kigali Tech Store',
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    component: Profile,
    meta: { 
      title: 'My Profile - Kigali Tech Store',
      requiresAuth: true
    },
    children: [
      {
        path: '',
        redirect: '/profile/orders'
      },
      {
        path: 'orders',
        name: 'Orders',
        component: Orders,
        meta: { title: 'Order History - Kigali Tech Store' }
      },
      {
        path: 'wishlist',
        name: 'ProfileWishlist',
        component: ProfileWishlist,
        meta: { title: 'My Wishlist - Kigali Tech Store' }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: 'Login - Kigali Tech Store' }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { title: 'Register - Kigali Tech Store' }
  },
  {
    path: '/order-success',
    name: 'OrderSuccess',
    component: OrderSuccess,
    meta: { 
      title: 'Order Successful - Kigali Tech Store',
      requiresAuth: true
    }
  },
  {
    path: '/404',
    name: 'NotFound',
    component: NotFound,
    meta: { title: 'Page Not Found - Kigali Tech Store' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Update page title
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  // Check authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
