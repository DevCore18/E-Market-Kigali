<template>
  <div>
    <!-- ADMIN LAYOUT -->
    <template v-if="auth.isAdmin">
      <nav class="bg-gray-900 text-white px-6 h-14 flex items-center justify-between sticky top-0 z-50">
        <span class="text-blue-400 font-bold text-lg">🛡️ E-Market Admin</span>
        <div class="flex items-center gap-4">
          <router-link to="/admin-dashboard" class="text-gray-300 hover:text-white text-sm">Dashboard</router-link>
          <button @click="logout" class="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded">Logout</button>
        </div>
      </nav>
      <router-view />
    </template>

    <!-- PUBLIC LAYOUT -->
    <template v-else>
      <nav class="bg-white shadow-sm sticky top-0 z-50">
        <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

          <!-- Logo -->
          <router-link to="/" class="text-2xl font-bold text-blue-600">📦 E-Market Kigali</router-link>

          <!-- Nav Links -->
          <div class="hidden md:flex items-center gap-8">
            <router-link to="/" class="text-gray-600 hover:text-blue-600 font-medium">Home</router-link>
            <router-link to="/shop" class="text-gray-600 hover:text-blue-600 font-medium">Shop</router-link>
            <router-link to="/about" class="text-gray-600 hover:text-blue-600 font-medium">About</router-link>
            <router-link to="/contact" class="text-gray-600 hover:text-blue-600 font-medium">Contact</router-link>
          </div>

          <!-- Right Side -->
          <div class="flex items-center gap-4">
            <!-- Cart -->
            <router-link to="/cart" class="relative text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1">
              🛒 Cart
              <span v-if="cartStore.itemCount > 0"
                class="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {{ cartStore.itemCount }}
              </span>
            </router-link>

            <!-- User Icon with Dropdown -->
            <div class="relative" ref="userMenuRef">
              <button @click="toggleUserMenu"
                class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                <span class="text-lg">👤</span>
                <span class="text-sm font-semibold hidden md:block">
                  {{ auth.isAuthenticated ? auth.user?.name : 'Account' }}
                </span>
                <span class="text-xs">▾</span>
              </button>

              <!-- Dropdown Menu -->
              <div v-if="showUserMenu"
                class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">

                <!-- Not logged in -->
                <template v-if="!auth.isAuthenticated">
                  <div class="px-4 py-3 border-b bg-gray-50">
                    <p class="text-sm font-bold text-gray-700">Welcome!</p>
                    <p class="text-xs text-gray-500">Sign in or create an account</p>
                  </div>
                  <router-link to="/login" @click="showUserMenu = false"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition">
                    <span>🔑</span>
                    <div>
                      <p class="text-sm font-semibold">Sign In</p>
                      <p class="text-xs text-gray-400">Access your account</p>
                    </div>
                  </router-link>
                  <router-link to="/login" @click="goToRegister"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-green-50 text-gray-700 hover:text-green-600 transition border-t">
                    <span>✨</span>
                    <div>
                      <p class="text-sm font-semibold">Register</p>
                      <p class="text-xs text-gray-400">Create a new account</p>
                    </div>
                  </router-link>
                </template>

                <!-- Logged in as user -->
                <template v-else-if="auth.isUser">
                  <div class="px-4 py-3 border-b bg-blue-50">
                    <p class="text-sm font-bold text-blue-700">{{ auth.user?.name }}</p>
                    <p class="text-xs text-blue-500">{{ auth.user?.email }}</p>
                  </div>
                  <router-link to="/my-orders" @click="showUserMenu = false"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-gray-700 transition">
                    <span>📦</span>
                    <p class="text-sm font-semibold">My Orders</p>
                  </router-link>
                  <button @click="logout"
                    class="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 transition border-t">
                    <span>🚪</span>
                    <p class="text-sm font-semibold">Logout</p>
                  </button>
                </template>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <router-view />
      </main>

      <footer class="bg-gray-800 text-white py-10 mt-20">
        <div class="max-w-6xl mx-auto px-4 text-center">
          <p class="text-gray-400 text-sm">© 2026 E-Market Kigali. All rights reserved.</p>
        </div>
      </footer>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from './store/auth'
import { useCartStore } from './store/cart'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()

const showUserMenu = ref(false)
const userMenuRef = ref(null)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

// Close menu when clicking outside
const handleClickOutside = (e) => {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target)) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  auth.checkAuth()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const goToRegister = () => {
  showUserMenu.value = false
  router.push('/login?tab=register')
}

const logout = () => {
  const wasAdmin = auth.isAdmin
  auth.logout()
  showUserMenu.value = false
  router.push(wasAdmin ? '/admin/login' : '/')
}
</script>