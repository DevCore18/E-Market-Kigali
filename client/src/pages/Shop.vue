<template>
  <div class="shop-container">
    <div class="shop-header">
      <div class="header-content">
        <h1 class="shop-title">E-Market</h1>
        <div class="search-bar">
          <input v-model="searchQuery" type="text" placeholder="Search for products..." />
          <button class="search-btn">🔍</button>
        </div>
        <button @click="$router.push('/cart')" class="cart-btn">
          🛒
          <span v-if="cartStore.items.length > 0" class="cart-count">{{ cartStore.items.length }}</span>
        </button>
      </div>
      <div class="categories-bar">
        <button @click="showFilters = !showFilters" class="filter-btn">☰ Show filters</button>
        <button
          v-for="category in categories"
          :key="category"
          @click="toggleCategory(category)"
          :class="{ active: selectedCategory === category }"
          class="category-btn">
          {{ category }}
        </button>
      </div>
    </div>

    <div class="shop-content">
      <aside v-if="showFilters" class="filters-sidebar">
        <div class="filter-group">
          <h3>Filters</h3>
          <div class="filter-item">
            <label>Price Range</label>
            <select v-model="priceFilter">
              <option value="">All Prices</option>
              <option value="0-10000">Under RWF 10,000</option>
              <option value="10000-30000">RWF 10,000 - 30,000</option>
              <option value="30000-60000">RWF 30,000 - 60,000</option>
              <option value="60000+">RWF 60,000+</option>
            </select>
          </div>
          <div class="filter-item">
            <label>Sort By</label>
            <select v-model="sortBy">
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
          <button @click="clearAllFilters" class="clear-filters-btn">Clear Filters</button>
        </div>
      </aside>

      <main class="products-main">
        <div v-if="loading" class="loading"><p>Loading products...</p></div>

        <div v-else-if="filteredProducts.length === 0" class="empty-state">
          <p>No products found</p>
          <button @click="clearAllFilters" class="clear-btn">Clear Filters</button>
        </div>

        <div v-else class="products-grid">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="product-card"
            @click="$router.push(`/product/${product.id}`)">
            <div class="product-image-wrapper">
              <img
                :src="product.image || 'https://placehold.co/400x300/dbeafe/1e40af?text=Bedding'"
                :alt="product.name"
                class="product-image"
                @error="onImageError($event)"
              />
            </div>
            <div class="product-info">
              <span class="product-category">{{ product.category }}</span>
              <h3 class="product-name">{{ product.name }}</h3>
              <div class="product-price">
                <span class="current-price">RWF {{ Number(product.price).toLocaleString() }}</span>
                <span v-if="product.stock === 0" class="out-badge">Sold Out</span>
              </div>
              <button
                @click.stop="addToCart(product)"
                :disabled="product.stock === 0"
                class="add-to-cart-btn">
                {{ product.stock === 0 ? 'Sold Out' : '🛒 Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>

    <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCartStore } from '../store/cart'
import api from '../api'  // ✅ THIS IS THE KEY FIX

const cartStore = useCartStore()

const products = ref([])
const loading = ref(true)  // ✅ starts as true while fetching
const successMessage = ref('')
const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('newest')
const priceFilter = ref('')
const showFilters = ref(false)

const categories = ref(['Sheets', 'Pillowcases', 'Duvets', 'Blankets'])

const filteredProducts = computed(() => {
  let list = [...products.value]
  if (searchQuery.value) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  if (selectedCategory.value) list = list.filter(p => p.category === selectedCategory.value)
  if (priceFilter.value) {
    list = list.filter(p => {
      const price = p.price
      if (priceFilter.value === '0-10000') return price < 10000
      if (priceFilter.value === '10000-30000') return price >= 10000 && price <= 30000
      if (priceFilter.value === '30000-60000') return price >= 30000 && price <= 60000
      if (priceFilter.value === '60000+') return price > 60000
      return true
    })
  }
  if (sortBy.value === 'price_asc') list.sort((a, b) => a.price - b.price)
  else if (sortBy.value === 'price_desc') list.sort((a, b) => b.price - a.price)
  return list
})

// ✅ THIS IS THE KEY FIX — fetches from your real backend
const fetchProducts = async () => {
  loading.value = true
  try {
    const { data } = await api.get('/products')
    products.value = data.products || []
  } catch (error) {
    console.error('Failed to fetch products:', error)
    products.value = []
  } finally {
    loading.value = false
  }
}

const toggleCategory = (category) => {
  selectedCategory.value = selectedCategory.value === category ? '' : category
}

const clearAllFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  sortBy.value = 'newest'
  priceFilter.value = ''
}

const addToCart = (product) => {
  cartStore.addItem(product)
  successMessage.value = `✅ ${product.name} added to cart!`
  setTimeout(() => (successMessage.value = ''), 3000)
}

const onImageError = (e) => {
  e.target.src = 'https://placehold.co/300x220/dbeafe/1e40af?text=Bedding'
}

// ✅ THIS IS THE KEY FIX — calls fetchProducts not mock data
onMounted(() => {
  fetchProducts()
})
</script>

<style scoped>
.shop-container { min-height: 100vh; background: #f9f9f9; }
.shop-header { background: white; border-bottom: 1px solid #ddd; position: sticky; top: 0; z-index: 40; padding: 16px 20px; }
.header-content { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.shop-title { font-size: 28px; font-weight: bold; color: #007bff; margin: 0; white-space: nowrap; }
.search-bar { flex: 1; display: flex; align-items: center; border: 1px solid #ddd; border-radius: 24px; background: #f5f5f5; padding: 2px; }
.search-bar input { flex: 1; background: transparent; border: none; outline: none; padding: 12px 16px; font-size: 14px; }
.search-bar input::placeholder { color: #999; }
.search-btn { background: #ff9500; color: white; border: none; padding: 10px 16px; border-radius: 50%; cursor: pointer; font-size: 16px; margin-right: 4px; }
.search-btn:hover { background: #ff8500; }
.cart-btn { position: relative; background: transparent; border: none; font-size: 24px; cursor: pointer; }
.cart-count { position: absolute; top: -8px; right: -8px; background: #dc3545; color: white; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; }
.categories-bar { max-width: 1200px; margin: 0 auto; display: flex; gap: 8px; flex-wrap: wrap; padding-bottom: 8px; }
.filter-btn, .category-btn { white-space: nowrap; background: #f0f0f0; border: 1px solid #ddd; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.3s; }
.filter-btn:hover { background: #e0e0e0; }
.category-btn.active { background: #333; color: white; border-color: #333; }
.category-btn:hover:not(.active) { background: #e0e0e0; }
.shop-content { max-width: 1200px; margin: 0 auto; display: flex; gap: 20px; padding: 20px; }
.filters-sidebar { width: 200px; flex-shrink: 0; }
.filter-group { background: white; border: 1px solid #ddd; border-radius: 8px; padding: 16px; }
.filter-group h3 { margin: 0 0 16px 0; font-size: 18px; font-weight: bold; }
.filter-item { margin-bottom: 16px; }
.filter-item label { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 600; color: #333; }
.filter-item select { width: 100%; border: 1px solid #ddd; border-radius: 4px; padding: 8px; font-size: 14px; background: #f9f9f9; cursor: pointer; }
.clear-filters-btn { width: 100%; background: #333; color: white; border: none; padding: 10px; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 16px; }
.clear-filters-btn:hover { background: #555; }
.products-main { flex: 1; }
.loading, .empty-state { background: white; border: 1px solid #ddd; border-radius: 8px; padding: 60px 20px; text-align: center; color: #666; font-size: 16px; }
.empty-state { display: flex; flex-direction: column; align-items: center; gap: 20px; }
.clear-btn { background: #007bff; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; font-weight: bold; }
.clear-btn:hover { background: #0056b3; }
.products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.product-card { background: white; border: 1px solid #e8e8e8; border-radius: 12px; overflow: hidden; position: relative; transition: box-shadow 0.25s, transform 0.25s; display: flex; flex-direction: column; cursor: pointer; }
.product-card:hover { box-shadow: 0 6px 20px rgba(0,0,0,0.12); transform: translateY(-3px); }
.product-image-wrapper { width: 100%; aspect-ratio: 4/3; overflow: hidden; background: #f5f5f5; }
.product-image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.35s; }
.product-card:hover .product-image { transform: scale(1.05); }
.product-info { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.product-category { font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.5px; }
.product-name { font-size: 14px; font-weight: 600; color: #222; margin: 0; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.product-price { display: flex; align-items: center; gap: 8px; margin-top: 2px; }
.current-price { font-size: 16px; font-weight: 700; color: #007bff; }
.out-badge { background: #fee2e2; color: #dc2626; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
.add-to-cart-btn { margin-top: auto; background: #007bff; color: white; border: none; padding: 10px; border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: 600; width: 100%; transition: background 0.3s; }
.add-to-cart-btn:hover:not(:disabled) { background: #0056b3; }
.add-to-cart-btn:disabled { background: #94a3b8; cursor: not-allowed; }
.success-message { position: fixed; bottom: 20px; right: 20px; background: #28a745; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); z-index: 50; animation: slideIn 0.3s ease; }
@keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@media (max-width: 768px) { .shop-content { flex-direction: column; padding: 12px; } .filters-sidebar { width: 100%; } .products-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); } }
@media (max-width: 480px) { .products-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
</style>