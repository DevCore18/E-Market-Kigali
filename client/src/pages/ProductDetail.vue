<template>
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div v-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <!-- Images -->
      <div>
        <img :src="product.images[0] || '/placeholder.svg'" alt="Product" class="w-full rounded-lg shadow-lg">
        <div class="grid grid-cols-4 gap-2 mt-4">
          <img v-for="(image, idx) in product.images" :key="idx" 
               :src="image" alt="Thumbnail"
               class="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
               @click="selectedImage = image">
        </div>
      </div>

      <!-- Product Details -->
      <div>
        <h1 class="text-4xl font-bold mb-4">{{ product.name }}</h1>
        
        <div class="flex items-center gap-4 mb-6">
          <div class="text-yellow-400">★★★★★ ({{ product.reviewCount }} reviews)</div>
          <span class="text-green-600 font-bold">Rating: {{ product.rating }}/5</span>
        </div>

        <div class="text-3xl font-bold text-blue-600 mb-6">
          ₦{{ product.salePrice || product.price }}
          <span v-if="product.salePrice" class="line-through text-gray-400 text-xl ml-4">₦{{ product.price }}</span>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-6 bg-gray-100 p-4 rounded">
          <div>
            <p class="text-gray-600 font-bold">Material</p>
            <p class="text-lg">{{ product.material }}</p>
          </div>
          <div>
            <p class="text-gray-600 font-bold">Size</p>
            <p class="text-lg">{{ product.size }}</p>
          </div>
          <div>
            <p class="text-gray-600 font-bold">Color</p>
            <p class="text-lg">{{ product.color }}</p>
          </div>
          <div>
            <p class="text-gray-600 font-bold">Stock</p>
            <p class="text-lg" :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'">
              {{ product.stock > 0 ? `${product.stock} available` : 'Out of stock' }}
            </p>
          </div>
        </div>

        <div class="mb-6">
          <label class="block text-lg font-bold mb-2">Quantity</label>
          <div class="flex items-center gap-4">
            <button @click="quantity = Math.max(1, quantity - 1)" class="bg-gray-200 px-4 py-2 rounded">-</button>
            <span class="text-2xl font-bold">{{ quantity }}</span>
            <button @click="quantity = Math.min(product.stock, quantity + 1)" class="bg-gray-200 px-4 py-2 rounded">+</button>
          </div>
        </div>

        <button @click="addToCart" :disabled="product.stock === 0" class="w-full bg-blue-600 text-white py-4 text-lg font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
          {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
        </button>

        <div class="border-t pt-6 mt-6">
          <h3 class="text-lg font-bold mb-4">Product Description</h3>
          <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-2xl text-gray-600">Loading product...</p>
    </div>

    <!-- Reviews Section -->
    <div v-if="product" class="mt-16 border-t pt-12">
      <h2 class="text-2xl font-bold mb-8">Customer Reviews</h2>
      <div class="space-y-6">
        <div v-for="review in product.reviews" :key="review.id" class="bg-gray-50 p-6 rounded-lg">
          <div class="flex items-center justify-between mb-2">
            <span class="font-bold">{{ review.user?.firstName }} {{ review.user?.lastName }}</span>
            <span class="text-yellow-400">{{ '★'.repeat(review.rating) }}</span>
          </div>
          <p class="font-semibold text-lg mb-2">{{ review.title }}</p>
          <p class="text-gray-600">{{ review.comment }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../store/cart'
import api from '../api'

const route = useRoute()
const cartStore = useCartStore()
const product = ref(null)
const quantity = ref(1)
const selectedImage = ref(null)

const fetchProduct = async () => {
  try {
    const response = await api.get(`/products/${route.params.id}`)
    product.value = response.data
    selectedImage.value = product.value.images[0]
  } catch (error) {
    console.error('Failed to fetch product:', error)
  }
}

const addToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value)
    alert('Added to cart!')
    quantity.value = 1
  }
}

onMounted(fetchProduct)
</script>
