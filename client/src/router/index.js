import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'

// Public pages
import Home from '../pages/Home.vue'
import Shop from '../pages/Shop.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Cart from '../pages/Cart.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'

// Auth pages
import Login from '../pages/Login.vue'           // USER login/register
import AdminLogin from '../pages/Adminlogin.vue'  // ADMIN login (separate)

// Protected pages
import Checkout from '../pages/Checkout.vue'
import OrderConfirmation from '../pages/Orderconfirmation.vue'
import MyOrders from '../pages//Myorders .vue'

// Admin pages
import AdminDashboard from '../pages/AdminDashboard.vue'

const routes = [
  // ── PUBLIC ─────────────────────────────────────────────────────
  { path: '/', component: Home },
  { path: '/shop', component: Shop },
  { path: '/product/:id', component: ProductDetail },
  { path: '/cart', component: Cart },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },

  // ── AUTH ────────────────────────────────────────────────────────
  // USER login page — redirects to / if already logged in as user
  { path: '/login', component: Login, meta: { guestOnly: true } },

  // ADMIN login page — completely separate, hidden from users
  { path: '/admin/login', component: AdminLogin, meta: { adminGuestOnly: true } },

  // ── USER PROTECTED ─────────────────────────────────────────────
  // CRITICAL FIX: requiresAuth redirects to /login (NOT /admin/login)
  { path: '/checkout', component: Checkout, meta: { requiresAuth: true } },
  { path: '/order-confirmation', component: OrderConfirmation, meta: { requiresAuth: true } },
  { path: '/my-orders', component: MyOrders, meta: { requiresAuth: true } },

  // ── ADMIN PROTECTED ────────────────────────────────────────────
  { path: '/admin-dashboard', component: AdminDashboard, meta: { requiresAdmin: true } },

  // Catch all
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  // ── ADMIN GUEST ONLY (admin login page) ──────────────────────
  // If admin is already logged in, send to dashboard
  if (to.meta.adminGuestOnly && auth.isAdmin) {
    return next('/admin-dashboard')
  }

  // ── GUEST ONLY (user login page) ─────────────────────────────
  // If user already logged in, send to home
  if (to.meta.guestOnly && auth.isAuthenticated && !auth.isAdmin) {
    return next('/')
  }
  // If admin tries to go to /login, redirect to admin dashboard
  if (to.meta.guestOnly && auth.isAdmin) {
    return next('/admin-dashboard')
  }

  // ── REQUIRES ADMIN ────────────────────────────────────────────
  if (to.meta.requiresAdmin) {
    if (!auth.isAuthenticated) return next('/admin/login')
    if (!auth.isAdmin) return next('/')   // user trying to access admin → back to home
    return next()
  }

  // ── REQUIRES AUTH (user routes like /checkout) ─────────────────
  // 🔒 CRITICAL FIX: Always redirect to /login, NEVER to /admin/login
  if (to.meta.requiresAuth) {
    if (!auth.isAuthenticated) return next('/login')  // NOT /admin/login
    return next()
  }

  next()
})

export default router
