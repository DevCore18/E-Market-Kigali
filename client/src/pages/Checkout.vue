<template>
  <div class="max-w-2xl mx-auto px-4 py-12">
    <h1 class="text-4xl font-bold mb-8">Checkout</h1>

    <form @submit.prevent="submitOrder" class="space-y-8">
      <!-- Delivery Address -->
      <section class="bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4">Delivery Address</h2>
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <input v-model="form.firstName" placeholder="First Name" class="border rounded px-4 py-2 w-full" required>
            <input v-model="form.lastName" placeholder="Last Name" class="border rounded px-4 py-2 w-full" required>
          </div>
          <input v-model="form.email" placeholder="Email" type="email" class="border rounded px-4 py-2 w-full" required>
          <input v-model="form.phone" placeholder="Phone Number" class="border rounded px-4 py-2 w-full" required>
          <input v-model="form.address" placeholder="Street Address" class="border rounded px-4 py-2 w-full" required>
          <div class="grid grid-cols-2 gap-4">
            <input v-model="form.city" placeholder="City" class="border rounded px-4 py-2 w-full" required>
            <input v-model="form.district" placeholder="District" class="border rounded px-4 py-2 w-full" required>
          </div>
          <textarea v-model="form.notes" placeholder="Delivery instructions (optional)" class="border rounded px-4 py-2 w-full"></textarea>
        </div>
      </section>

      <!-- Payment Method -->
      <section class="bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4">Payment Method</h2>
        <div class="space-y-3">
          <label class="flex items-center">
            <input v-model="form.paymentMethod" type="radio" value="momo" class="mr-3">
            <span>Mobile Money (MTN/Airtel)</span>
          </label>
          <label class="flex items-center">
            <input v-model="form.paymentMethod" type="radio" value="card" class="mr-3">
            <span>Card Payment</span>
          </label>
          <label class="flex items-center">
            <input v-model="form.paymentMethod" type="radio" value="cod" class="mr-3">
            <span>Cash on Delivery</span>
          </label>
        </div>
      </section>

      <!-- Order Review -->
      <section class="bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold mb-4">Order Review</h2>
        <div class="space-y-3 mb-6 pb-6 border-b">
          <div v-for="item in cartStore.items" :key="item.id" class="flex justify-between">
            <span>{{ item.name }} x{{ item.quantity }}</span>
            <span class="font-bold">RWF {{ Number(item.price * item.quantity).toLocaleString() }}</span>
          </div>
        </div>
        <div class="space-y-3">
          <div class="flex justify-between">
            <span>Subtotal</span>
            <span>RWF {{ Number(cartStore.total).toLocaleString() }}</span>
          </div>
          <div class="flex justify-between">
            <span>Delivery</span>
            <span>RWF 2,000</span>
          </div>
          <div class="border-t pt-3 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>RWF {{ Number(cartStore.total + 2000).toLocaleString() }}</span>
          </div>
        </div>
      </section>

      <!-- Terms & Submit -->
      <div class="flex items-center mb-6">
        <input v-model="termsAccepted" type="checkbox" class="mr-3">
        <label class="text-sm text-gray-600">
          I agree to the terms and conditions and privacy policy
        </label>
      </div>

      <div v-if="errorMsg" class="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm">
        ⚠️ {{ errorMsg }}
      </div>

      <button :disabled="!termsAccepted || isProcessing"
        class="w-full bg-blue-600 text-white py-4 text-lg font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
        {{ isProcessing ? 'Processing...' : 'Place Order' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { useCartStore } from '../store/cart'
import api from '../api'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const isProcessing = ref(false)
const termsAccepted = ref(false)
const errorMsg = ref('')

const form = ref({
  firstName: authStore.user?.name?.split(' ')[0] || '',
  lastName: authStore.user?.name?.split(' ')[1] || '',
  email: authStore.user?.email || '',
  phone: '',
  address: '',
  city: 'Kigali',
  district: '',
  notes: '',
  paymentMethod: 'momo'
})

const submitOrder = async () => {
  errorMsg.value = ''
  if (!termsAccepted.value) {
    errorMsg.value = 'Please accept terms and conditions'
    return
  }
  if (!form.value.address || !form.value.phone) {
    errorMsg.value = 'Please fill in your phone number and address'
    return
  }

  isProcessing.value = true
  try {
    // ✅ Send data in the format the backend expects
    const orderData = {
      products: cartStore.items,
      totalPrice: cartStore.total + 2000,
      address: `${form.value.address}, ${form.value.city}, ${form.value.district}`,
      phone: form.value.phone,
      paymentMethod: form.value.paymentMethod,
    }

    const { data } = await api.post('/orders', orderData)
    cartStore.clearCart()
    router.push({ path: '/order-confirmation', query: { id: data.order.id } })
  } catch (error) {
    errorMsg.value = error.response?.data?.message || 'Failed to create order. Please try again.'
  } finally {
    isProcessing.value = false
  }
}
</script>