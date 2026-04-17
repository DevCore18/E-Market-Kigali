<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 to-blue-950 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

      <div class="text-center mb-8">
        <div class="text-4xl mb-3">🛡️</div>
        <h1 class="text-2xl font-black text-gray-900">Admin Login</h1>
        <p class="text-gray-500 text-sm mt-1">E-Market Kigali Administration</p>
      </div>

      <div v-if="error" class="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm mb-4">
        ⚠️ {{ error }}
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Admin Email</label>
          <input v-model="email" type="email" placeholder="admin@emarket.com" required
            class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Password</label>
          <input v-model="password" type="password" placeholder="••••••••" required
            class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        </div>
        <button type="submit" :disabled="loading"
          class="w-full bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition text-sm mt-2">
          {{ loading ? 'Signing in...' : 'Sign In as Admin' }}
        </button>
      </form>

      <p class="text-center mt-6">
        <router-link to="/" class="text-gray-400 text-xs hover:text-blue-600">← Back to Store</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    await auth.adminLogin(email.value, password.value)
    router.push('/admin-dashboard')
  } catch (e) {
    error.value = e.response?.data?.message || 'Invalid admin credentials.'
  } finally {
    loading.value = false
  }
}
</script>