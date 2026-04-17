<template>
  <div class="bg-gray-50 min-h-screen flex items-center justify-center py-10 px-4">
    <div class="bg-white rounded-2xl shadow-md p-10 max-w-md w-full text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h1 class="text-2xl font-black text-gray-900 mb-2">Order Placed!</h1>
      <p class="text-gray-500 mb-4">Thank you for your order. We'll contact you shortly to confirm delivery.</p>
      <div class="bg-blue-50 rounded-xl p-4 mb-6">
        <p class="text-sm text-blue-600 font-semibold">Order Reference</p>
        <p class="font-black text-blue-800 font-mono text-lg">#{{ orderId }}</p>
      </div>
      <div class="space-y-3">
        <router-link to="/my-orders"
          class="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition">
          View My Orders
        </router-link>
        <router-link to="/shop"
          class="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition">
          Continue Shopping
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const orderId = computed(() => (route.query.id || '').slice(0, 8).toUpperCase())
</script>