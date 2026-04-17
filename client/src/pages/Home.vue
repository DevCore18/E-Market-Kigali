<template>
  <div class="bg-gray-50 min-h-screen">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-24 px-4 text-center">
      <h1 class="text-5xl font-black mb-4 leading-tight">Premium Bedding<br/><span class="text-blue-200">for Rwanda</span></h1>
      <p class="text-xl text-blue-100 mb-8 max-w-xl mx-auto">Luxury sheets, pillowcases & duvets delivered across Kigali</p>
      <router-link to="/shop"
        class="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition text-lg shadow-lg">
        Shop Now →
      </router-link>
    </section>

    <!-- Featured Products -->
    <section class="max-w-6xl mx-auto px-4 py-16">
      <h2 class="text-3xl font-black text-gray-900 text-center mb-10">Featured Products</h2>
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="n in 4" :key="n" class="bg-gray-200 rounded-xl h-72 animate-pulse"></div>
      </div>
      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="product in products.slice(0,4)" :key="product.id"
          @click="$router.push(`/product/${product.id}`)"
          class="bg-white rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer overflow-hidden group">
          <div class="h-48 overflow-hidden">
            <img :src="product.image || 'https://placehold.co/400x300/dbeafe/1e40af?text=Product'"
              :alt="product.name" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          </div>
          <div class="p-4">
            <h3 class="font-bold text-gray-900 text-sm mb-1 truncate">{{ product.name }}</h3>
            <p class="text-blue-600 font-black text-lg">RWF {{ formatNum(product.price) }}</p>
            <button @click.stop="addToCart(product)"
              class="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-lg transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <div class="text-center mt-10">
        <router-link to="/shop" class="text-blue-600 font-bold hover:underline text-lg">View All Products →</router-link>
      </div>
    </section>

    <!-- Why Us -->
    <section class="bg-white py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-black text-center mb-12 text-gray-900">Why Choose E-Market Kigali?</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div v-for="f in features" :key="f.title" class="text-center">
            <div class="text-4xl mb-3">{{ f.icon }}</div>
            <h3 class="font-bold text-gray-900 mb-1">{{ f.title }}</h3>
            <p class="text-gray-500 text-sm">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="max-w-6xl mx-auto px-4 py-16">
      <h2 class="text-3xl font-black text-center mb-10 text-gray-900">Customer Reviews</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="t in testimonials" :key="t.id" class="bg-white p-6 rounded-xl shadow-sm">
          <div class="text-yellow-400 text-lg mb-3">★★★★★</div>
          <p class="text-gray-600 italic mb-4">"{{ t.comment }}"</p>
          <p class="font-bold text-gray-900 text-sm">— {{ t.name }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from '../store/cart'
import api from '../api'

const cartStore = useCartStore()
const products = ref([])
const loading = ref(true)

const features = [
  { icon: '✅', title: '100% Authentic', desc: 'Verified premium products only' },
  { icon: '🚚', title: 'Fast Delivery', desc: 'Across Kigali & Rwanda' },
  { icon: '💯', title: 'Quality Guarantee', desc: 'Premium materials, great durability' },
  { icon: '💬', title: '24/7 Support', desc: 'Chat via WhatsApp anytime' },
]

const testimonials = [
  { id: 1, name: 'Jane Doe', comment: 'Best bedding quality I have ever purchased in Rwanda!' },
  { id: 2, name: 'John Smith', comment: 'Fast delivery and excellent customer service.' },
  { id: 3, name: 'Marie Keza', comment: 'Premium quality at fair prices. Highly recommended!' },
]

const formatNum = (n) => Number(n || 0).toLocaleString()

const addToCart = (product) => {
  cartStore.addItem(product)
  alert(`✅ ${product.name} added to cart!`)
}

onMounted(async () => {
  try {
    const { data } = await api.get('/products')
    products.value = data.products
  } catch {
    products.value = []
  } finally {
    loading.value = false
  }
})
</script>