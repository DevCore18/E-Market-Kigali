<template>
  <div class="bg-gray-50 min-h-screen py-10">
    <div class="max-w-3xl mx-auto px-4">
      <h1 class="text-3xl font-black text-gray-900 mb-8">My Orders</h1>

      <div v-if="loading" class="space-y-4">
        <div v-for="n in 3" :key="n" class="bg-gray-200 rounded-xl h-28 animate-pulse"></div>
      </div>

      <div v-else-if="orders.length === 0" class="text-center py-20 bg-white rounded-2xl shadow-sm">
        <div class="text-5xl mb-4">📦</div>
        <h2 class="text-xl font-bold text-gray-700 mb-2">No orders yet</h2>
        <p class="text-gray-500 mb-6">Start shopping and your orders will appear here.</p>
        <router-link to="/shop" class="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          Shop Now
        </router-link>
      </div>

      <div v-else class="space-y-4">
        <div v-for="order in orders" :key="order.id" class="bg-white rounded-xl shadow-sm p-5">
          <div class="flex items-center justify-between mb-3">
            <div>
              <p class="font-black text-gray-900 font-mono text-sm">#{{ order.id.slice(0,8).toUpperCase() }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ formatDate(order.created_at) }}</p>
            </div>
            <span :class="statusClass(order.status)" class="text-xs font-bold px-3 py-1 rounded-full capitalize">
              {{ order.status }}
            </span>
          </div>
          <div class="border-t pt-3">
            <div class="flex flex-wrap gap-2 mb-3">
              <span v-for="item in order.products" :key="item.id"
                class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {{ item.name }} ×{{ item.quantity }}
              </span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-500">{{ order.address }}</span>
              <span class="font-black text-blue-600">RWF {{ formatNum(order.total_price) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'

const orders = ref([])
const loading = ref(true)

const formatNum = (n) => Number(n || 0).toLocaleString()
const formatDate = (d) => new Date(d).toLocaleDateString('en-RW', { year: 'numeric', month: 'short', day: 'numeric' })

const statusClass = (status) => ({
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}[status] || 'bg-gray-100 text-gray-600')

onMounted(async () => {
  try {
    const { data } = await api.get('/orders/my')
    orders.value = data.orders
  } catch { orders.value = [] }
  finally { loading.value = false }
})
</script>