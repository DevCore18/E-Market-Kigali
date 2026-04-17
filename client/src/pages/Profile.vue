<template>
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Sidebar -->
      <div class="md:col-span-1">
        <div class="bg-white p-6 rounded-lg shadow-md sticky top-20">
          <img src="/placeholder.svg" alt="Avatar" class="w-20 h-20 rounded-full mx-auto mb-4">
          <h2 class="text-2xl font-bold text-center mb-2">{{ user?.firstName }} {{ user?.lastName }}</h2>
          <p class="text-gray-600 text-center mb-6">{{ user?.email }}</p>
          
          <button v-for="item in menuItems" :key="item"
                  :class="{ 'bg-blue-100 text-blue-600': activeSection === item }"
                  @click="activeSection = item"
                  class="w-full text-left px-4 py-2 rounded hover:bg-gray-50 font-bold">
            {{ item }}
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="md:col-span-2">
        <!-- My Orders -->
        <div v-if="activeSection === 'My Orders'" class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-2xl font-bold mb-6">My Orders</h2>
          <div v-if="orders.length > 0" class="space-y-4">
            <div v-for="order in orders" :key="order.id" class="border rounded-lg p-4 hover:shadow-md transition">
              <div class="flex justify-between items-start mb-2">
                <div>
                  <p class="font-bold">Order #{{ order.orderNumber }}</p>
                  <p class="text-sm text-gray-600">{{ formatDate(order.createdAt) }}</p>
                </div>
                <span :class="statusClass(order.status)" class="px-3 py-1 rounded text-sm font-bold">
                  {{ order.status }}
                </span>
              </div>
              <p class="text-gray-600 mb-3">₦{{ order.totalAmount }} • {{ order.items.length }} items</p>
              <router-link :to="`/orders/${order.id}`" class="text-blue-600 font-bold hover:underline">
                Track Order →
              </router-link>
            </div>
          </div>
          <div v-else class="text-center py-8 text-gray-600">
            <p class="mb-4">No orders yet</p>
            <router-link to="/shop" class="text-blue-600 font-bold hover:underline">Start Shopping</router-link>
          </div>
        </div>

        <!-- Wishlist -->
        <div v-if="activeSection === 'Wishlist'" class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-2xl font-bold mb-6">My Wishlist</h2>
          <p class="text-gray-600 text-center py-8">No items in wishlist yet</p>
        </div>

        <!-- Loyalty Points -->
        <div v-if="activeSection === 'Loyalty Points'" class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-2xl font-bold mb-6">Loyalty Points</h2>
          <div class="bg-blue-50 p-6 rounded-lg mb-6">
            <p class="text-gray-600 font-bold mb-2">Total Points</p>
            <p class="text-4xl font-bold text-blue-600">{{ user?.loyaltyPoints || 0 }}</p>
          </div>
          <p class="text-gray-600">Earn 1 point for every ₦100 spent. Redeem points for discounts!</p>
        </div>

        <!-- Account Settings -->
        <div v-if="activeSection === 'Account Settings'" class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="text-2xl font-bold mb-6">Account Settings</h2>
          <form @submit.prevent="saveSettings" class="space-y-4">
            <div>
              <label class="block text-sm font-bold mb-2">Email</label>
              <input v-model="settings.email" type="email" class="w-full border rounded px-4 py-2" readonly>
            </div>
            <div>
              <label class="block text-sm font-bold mb-2">Phone</label>
              <input v-model="settings.phone" type="tel" class="w-full border rounded px-4 py-2">
            </div>
            <div>
              <label class="block text-sm font-bold mb-2">First Name</label>
              <input v-model="settings.firstName" class="w-full border rounded px-4 py-2">
            </div>
            <div>
              <label class="block text-sm font-bold mb-2">Last Name</label>
              <input v-model="settings.lastName" class="w-full border rounded px-4 py-2">
            </div>
            <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../store/auth'
import api from '../api'

const authStore = useAuthStore()
const user = ref(authStore.user)
const activeSection = ref('My Orders')
const menuItems = ['My Orders', 'Wishlist', 'Loyalty Points', 'Account Settings']
const orders = ref([])

const settings = ref({
  email: user.value?.email || '',
  phone: user.value?.phone || '',
  firstName: user.value?.firstName || '',
  lastName: user.value?.lastName || ''
})

const fetchOrders = async () => {
  try {
    const response = await api.get('/orders')
    orders.value = response.data
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  }
}

const saveSettings = async () => {
  alert('Settings saved (feature in development)')
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

const statusClass = (status) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

onMounted(fetchOrders)
</script>
