<template>
  <div class="admin-dashboard">
    <!-- Sidebar -->
    <aside class="sidebar">
      <nav class="sidebar-nav">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="['nav-item', { active: activeTab === tab.id }]"
        >
          <span class="nav-icon">{{ tab.icon }}</span>
          {{ tab.label }}
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="main-content">

      <!-- ── OVERVIEW ── -->
      <div v-if="activeTab === 'overview'">
        <h2 class="page-title">Dashboard Overview</h2>
        <div class="stats-grid">
          <div class="stat-card blue">
            <div class="stat-icon">📦</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.orders }}</div>
              <div class="stat-label">Total Orders</div>
            </div>
          </div>
          <div class="stat-card green">
            <div class="stat-icon">💰</div>
            <div class="stat-info">
              <div class="stat-value">RWF {{ formatNum(stats.revenue) }}</div>
              <div class="stat-label">Total Revenue</div>
            </div>
          </div>
          <div class="stat-card purple">
            <div class="stat-icon">🛍️</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.products }}</div>
              <div class="stat-label">Products</div>
            </div>
          </div>
          <div class="stat-card yellow">
            <div class="stat-icon">⏳</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.pending }}</div>
              <div class="stat-label">Pending Orders</div>
            </div>
          </div>
        </div>

        <!-- Recent Orders -->
        <div class="section-card">
          <h3 class="section-title">Recent Orders</h3>
          <div v-if="loadingOrders" class="loading">Loading...</div>
          <table v-else class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td class="mono">#{{ order.id.slice(0,8).toUpperCase() }}</td>
                <td>{{ order.user_name || order.user_email }}</td>
                <td>{{ order.item_count || order.products?.length || 0 }} item(s)</td>
                <td>RWF {{ formatNum(order.total_price) }}</td>
                <td><span :class="['status-badge', order.status]">{{ order.status }}</span></td>
                <td>{{ formatDate(order.created_at) }}</td>
              </tr>
              <tr v-if="recentOrders.length === 0">
                <td colspan="6" class="empty">No orders yet</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ── ORDERS ── -->
      <div v-if="activeTab === 'orders'">
        <h2 class="page-title">All Orders</h2>
        <div class="section-card">
          <div class="table-toolbar">
            <input v-model="orderSearch" placeholder="Search by customer or ID..." class="search-input" />
            <select v-model="orderFilter" class="filter-select">
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div v-if="loadingOrders" class="loading">Loading orders...</div>
          <table v-else class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in filteredOrders" :key="order.id">
                <td class="mono">#{{ order.id.slice(0,8).toUpperCase() }}</td>
                <td>
                  <p class="font-semibold">{{ order.user_name }}</p>
                  <p style="font-size:0.75rem;color:#64748b">{{ order.user_email }}</p>
                </td>
                <td>{{ order.phone || '—' }}</td>
                <td>{{ order.products?.length || 0 }}</td>
                <td>RWF {{ formatNum(order.total_price) }}</td>
                <td>
                  <select
                    :value="order.status"
                    @change="updateOrderStatus(order.id, $event.target.value)"
                    class="status-select"
                    :class="order.status"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td>{{ formatDate(order.created_at) }}</td>
                <td>
                  <button @click="viewOrder(order)" class="btn-view">View</button>
                </td>
              </tr>
              <tr v-if="filteredOrders.length === 0">
                <td colspan="8" class="empty">No orders found</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ── PRODUCTS ── -->
      <div v-if="activeTab === 'products'">
        <div class="page-header">
          <h2 class="page-title">Products</h2>
          <button @click="openAddProduct" class="btn-primary">+ Add Product</button>
        </div>
        <div class="section-card">
          <div v-if="loadingProducts" class="loading">Loading products...</div>
          <table v-else class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price (RWF)</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in allProducts" :key="product.id">
                <td>{{ product.name }}</td>
                <td>{{ product.category }}</td>
                <td>{{ formatNum(product.price) }}</td>
                <td>
                  <span :class="['stock-badge', product.stock > 0 ? 'in-stock' : 'out']">
                    {{ product.stock > 0 ? product.stock + ' left' : 'Out of stock' }}
                  </span>
                </td>
                <td>
                  <div class="action-btns">
                    <button @click="openEditProduct(product)" class="btn-edit">Edit</button>
                    <button @click="deleteProduct(product.id)" class="btn-delete">Delete</button>
                  </div>
                </td>
              </tr>
              <tr v-if="allProducts.length === 0">
                <td colspan="5" class="empty">No products yet. Add your first product!</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- Order Detail Modal -->
    <div v-if="selectedOrder" class="modal-overlay" @click.self="selectedOrder = null">
      <div class="modal">
        <div class="modal-header">
          <h3>Order #{{ selectedOrder.id.slice(0,8).toUpperCase() }}</h3>
          <button @click="selectedOrder = null" class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="detail-row"><span>Customer:</span><strong>{{ selectedOrder.user_name }}</strong></div>
          <div class="detail-row"><span>Email:</span><strong>{{ selectedOrder.user_email }}</strong></div>
          <div class="detail-row"><span>Phone:</span><strong>{{ selectedOrder.phone || '—' }}</strong></div>
          <div class="detail-row"><span>Address:</span><strong>{{ selectedOrder.address || '—' }}</strong></div>
          <div class="detail-row"><span>Payment:</span><strong>{{ selectedOrder.payment_method }}</strong></div>
          <div class="detail-row"><span>Total:</span><strong>RWF {{ formatNum(selectedOrder.total_price) }}</strong></div>
          <div class="detail-row"><span>Status:</span><strong :class="selectedOrder.status">{{ selectedOrder.status }}</strong></div>
          <div class="detail-row"><span>Date:</span><strong>{{ formatDate(selectedOrder.created_at) }}</strong></div>
          <div v-if="selectedOrder.products?.length" class="order-items">
            <h4>Items Ordered</h4>
            <div v-for="item in selectedOrder.products" :key="item.id" class="order-item-row">
              <span>{{ item.name }}</span>
              <span>×{{ item.quantity }}</span>
              <span>RWF {{ formatNum(item.price * item.quantity) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Product Modal -->
    <div v-if="showAddProduct" class="modal-overlay" @click.self="showAddProduct = false">
      <div class="modal">
        <div class="modal-header">
          <h3>{{ editingProduct ? 'Edit Product' : 'Add New Product' }}</h3>
          <button @click="showAddProduct = false; editingProduct = null" class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label>Product Name *</label>
              <input v-model="productForm.name" placeholder="e.g. Luxury Cotton Sheets" />
            </div>
            <div class="field">
              <label>Category</label>
              <select v-model="productForm.category">
                <option value="">Select category</option>
                <option>Sheets</option>
                <option>Pillowcases</option>
                <option>Duvets</option>
                <option>Blankets</option>
                <option>Towels</option>
              </select>
            </div>
            <div class="field">
              <label>Price (RWF) *</label>
              <input v-model="productForm.price" type="number" placeholder="15000" />
            </div>
            <div class="field">
              <label>Stock</label>
              <input v-model="productForm.stock" type="number" placeholder="50" />
            </div>
            <div class="field full">
              <label>Description</label>
              <textarea v-model="productForm.description" rows="3" placeholder="Product description..."></textarea>
            </div>
            <div class="field full">
              <label>Image URL</label>
              <input v-model="productForm.image" placeholder="https://..." />
            </div>
          </div>
          <div v-if="formError" class="error-msg">⚠️ {{ formError }}</div>
          <div class="modal-actions">
            <button @click="saveProduct" :disabled="savingProduct" class="btn-primary">
              {{ savingProduct ? 'Saving...' : (editingProduct ? 'Save Changes' : 'Add Product') }}
            </button>
            <button @click="showAddProduct = false; editingProduct = null" class="btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'

const activeTab = ref('overview')
const tabs = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'orders', icon: '📦', label: 'Orders' },
  { id: 'products', icon: '🛍️', label: 'Products' },
]

// State
const recentOrders = ref([])
const allOrders = ref([])
const allProducts = ref([])
const loadingOrders = ref(true)
const loadingProducts = ref(true)
const selectedOrder = ref(null)
const orderSearch = ref('')
const orderFilter = ref('')
const showAddProduct = ref(false)
const editingProduct = ref(null)
const savingProduct = ref(false)
const formError = ref('')
const productForm = ref({ name: '', category: '', price: '', stock: 0, description: '', image: '' })
const stats = ref({ orders: 0, revenue: 0, products: 0, pending: 0 })

// Computed
const filteredOrders = computed(() => {
  return allOrders.value.filter(o => {
    const q = orderSearch.value.toLowerCase()
    const matchSearch = !q ||
      (o.user_name || '').toLowerCase().includes(q) ||
      (o.user_email || '').toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q)
    const matchStatus = !orderFilter.value || o.status === orderFilter.value
    return matchSearch && matchStatus
  })
})

// Helpers
const formatNum = (n) => Number(n || 0).toLocaleString()
const formatDate = (d) => d ? new Date(d).toLocaleString() : '—'

// Fetch orders
const fetchOrders = async () => {
  loadingOrders.value = true
  try {
    const { data } = await api.get('/orders')
    allOrders.value = data.orders || []
    recentOrders.value = allOrders.value.slice(0, 5)
    stats.value.orders = allOrders.value.length
    stats.value.revenue = allOrders.value.reduce((s, o) => s + (o.total_price || 0), 0)
    stats.value.pending = allOrders.value.filter(o => o.status === 'pending').length
  } catch (e) {
    console.error('Orders error:', e)
  } finally {
    loadingOrders.value = false
  }
}

// Fetch products
const fetchProducts = async () => {
  loadingProducts.value = true
  try {
    const { data } = await api.get('/products')
    allProducts.value = data.products || []
    stats.value.products = allProducts.value.length
  } catch (e) {
    console.error('Products error:', e)
  } finally {
    loadingProducts.value = false
  }
}

// Update order status
const updateOrderStatus = async (orderId, status) => {
  try {
    await api.patch(`/orders/${orderId}/status`, { status })
    const order = allOrders.value.find(o => o.id === orderId)
    if (order) order.status = status
  } catch (e) {
    console.error('Status update error:', e)
  }
}

const viewOrder = (order) => {
  selectedOrder.value = order
}

// Product CRUD
const openAddProduct = () => {
  editingProduct.value = null
  productForm.value = { name: '', category: '', price: '', stock: 0, description: '', image: '' }
  formError.value = ''
  showAddProduct.value = true
}

const openEditProduct = (product) => {
  editingProduct.value = product
  productForm.value = { ...product }
  formError.value = ''
  showAddProduct.value = true
}

const saveProduct = async () => {
  formError.value = ''
  if (!productForm.value.name || !productForm.value.price) {
    formError.value = 'Name and price are required.'
    return
  }
  savingProduct.value = true
  try {
    if (editingProduct.value) {
      const { data } = await api.put(`/products/${editingProduct.value.id}`, productForm.value)
      const idx = allProducts.value.findIndex(p => p.id === editingProduct.value.id)
      if (idx !== -1) allProducts.value[idx] = data.product
    } else {
      const { data } = await api.post('/products', productForm.value)
      allProducts.value.unshift(data.product)
      stats.value.products++
    }
    showAddProduct.value = false
    editingProduct.value = null
  } catch (e) {
    formError.value = e.response?.data?.message || 'Failed to save product.'
  } finally {
    savingProduct.value = false
  }
}

const deleteProduct = async (id) => {
  if (!confirm('Delete this product?')) return
  try {
    await api.delete(`/products/${id}`)
    allProducts.value = allProducts.value.filter(p => p.id !== id)
    stats.value.products--
  } catch (e) {
    console.error('Delete error:', e)
  }
}

onMounted(() => {
  fetchOrders()
  fetchProducts()
})
</script>

<style scoped>
.admin-dashboard { display: flex; min-height: calc(100vh - 56px); background: #f1f5f9; }
.sidebar { width: 220px; background: #1e293b; padding: 1.5rem 0; flex-shrink: 0; }
.sidebar-nav { display: flex; flex-direction: column; gap: 0.25rem; }
.nav-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.5rem; background: none; border: none; color: #94a3b8; font-size: 0.9rem; font-weight: 500; cursor: pointer; text-align: left; transition: all 0.15s; width: 100%; }
.nav-item:hover { background: #334155; color: #e2e8f0; }
.nav-item.active { background: #2563eb; color: #fff; }
.nav-icon { font-size: 1.1rem; }
.main-content { flex: 1; padding: 2rem; overflow-y: auto; }
.page-title { font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-bottom: 1.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
.page-header .page-title { margin-bottom: 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
.stat-card { background: #fff; border-radius: 12px; padding: 1.25rem; display: flex; align-items: center; gap: 1rem; box-shadow: 0 1px 4px rgba(0,0,0,0.06); border-left: 4px solid; }
.stat-card.blue { border-color: #2563eb; }
.stat-card.green { border-color: #16a34a; }
.stat-card.yellow { border-color: #d97706; }
.stat-card.purple { border-color: #7c3aed; }
.stat-icon { font-size: 1.75rem; }
.stat-value { font-size: 1.4rem; font-weight: 800; color: #0f172a; }
.stat-label { font-size: 0.8rem; color: #64748b; margin-top: 0.1rem; }
.section-card { background: #fff; border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 4px rgba(0,0,0,0.06); margin-bottom: 1.5rem; overflow-x: auto; }
.section-title { font-size: 1rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem; }
.data-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
.data-table th { text-align: left; padding: 0.6rem 0.75rem; background: #f8fafc; color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
.data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid #f1f5f9; color: #334155; }
.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: #f8fafc; }
.mono { font-family: monospace; font-size: 0.8rem; }
.empty { text-align: center; color: #94a3b8; padding: 2rem; }
.loading { text-align: center; padding: 2rem; color: #64748b; }
.status-badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; text-transform: capitalize; }
.status-badge.pending { background: #fef3c7; color: #92400e; }
.status-badge.processing { background: #dbeafe; color: #1e40af; }
.status-badge.shipped { background: #e0e7ff; color: #3730a3; }
.status-badge.delivered { background: #dcfce7; color: #166534; }
.status-badge.cancelled { background: #fee2e2; color: #991b1b; }
.status-select { padding: 3px 6px; border-radius: 6px; border: 1px solid #e2e8f0; font-size: 0.8rem; font-weight: 600; cursor: pointer; }
.status-select.pending { background: #fef3c7; color: #92400e; }
.status-select.processing { background: #dbeafe; color: #1e40af; }
.status-select.shipped { background: #e0e7ff; color: #3730a3; }
.status-select.delivered { background: #dcfce7; color: #166534; }
.status-select.cancelled { background: #fee2e2; color: #991b1b; }
.stock-badge { padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; }
.stock-badge.in-stock { background: #dcfce7; color: #166534; }
.stock-badge.out { background: #fee2e2; color: #991b1b; }
.table-toolbar { display: flex; gap: 0.75rem; margin-bottom: 1rem; }
.search-input { flex: 1; padding: 0.5rem 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.88rem; outline: none; }
.search-input:focus { border-color: #2563eb; }
.filter-select { padding: 0.5rem 0.75rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.88rem; }
.btn-primary { background: #2563eb; color: #fff; border: none; padding: 0.6rem 1.25rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.9rem; }
.btn-primary:hover { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-cancel { background: #f1f5f9; color: #475569; border: none; padding: 0.6rem 1.25rem; border-radius: 8px; font-weight: 600; cursor: pointer; }
.btn-view { background: #dbeafe; color: #1e40af; border: none; padding: 3px 10px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; font-weight: 600; }
.btn-edit { background: #fef3c7; color: #92400e; border: none; padding: 3px 10px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; font-weight: 600; }
.btn-delete { background: #fee2e2; color: #991b1b; border: none; padding: 3px 10px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; font-weight: 600; }
.action-btns { display: flex; gap: 0.4rem; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 1rem; }
.modal { background: #fff; border-radius: 14px; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; }
.modal-header { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; border-bottom: 1px solid #e2e8f0; }
.modal-header h3 { font-size: 1rem; font-weight: 700; }
.modal-close { background: none; border: none; font-size: 1.1rem; cursor: pointer; color: #64748b; }
.modal-body { padding: 1.5rem; }
.detail-row { display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
.detail-row span { color: #64748b; }
.order-items { margin-top: 1.25rem; }
.order-items h4 { font-size: 0.9rem; font-weight: 700; margin-bottom: 0.75rem; }
.order-item-row { display: flex; justify-content: space-between; padding: 0.4rem 0; font-size: 0.88rem; border-bottom: 1px solid #f1f5f9; }
.modal-actions { display: flex; gap: 0.75rem; margin-top: 1.25rem; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.field { display: flex; flex-direction: column; gap: 0.35rem; }
.field.full { grid-column: 1 / -1; }
.field label { font-size: 0.82rem; font-weight: 600; color: #374151; }
.field input, .field textarea, .field select { padding: 0.6rem 0.75rem; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 0.88rem; outline: none; font-family: inherit; background: #fff; }
.field input:focus, .field textarea:focus { border-color: #2563eb; }
.error-msg { background: #fef2f2; border: 1px solid #fca5a5; color: #dc2626; padding: 0.75rem; border-radius: 8px; font-size: 0.85rem; margin-bottom: 1rem; }
strong.pending { color: #92400e; }
strong.processing { color: #1e40af; }
strong.shipped { color: #3730a3; }
strong.delivered { color: #166534; }
strong.cancelled { color: #991b1b; }
@media (max-width: 768px) {
  .admin-dashboard { flex-direction: column; }
  .sidebar { width: 100%; padding: 0.5rem; }
  .sidebar-nav { flex-direction: row; overflow-x: auto; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .form-grid { grid-template-columns: 1fr; }
}
</style>