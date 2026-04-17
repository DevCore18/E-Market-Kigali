// src/store/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // ── State ──────────────────────────────────────────────────────────────────
  const items = ref([])

  // ── Getters ────────────────────────────────────────────────────────────────
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0)
  )

  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Add a product to the cart. If it already exists, increase quantity. */
  const addItem = (product) => {
    const existing = items.value.find(i => i.id === product.id)
    if (existing) {
      existing.quantity += 1
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
  }

  /** Remove a product from the cart completely. */
  const removeItem = (productId) => {
    items.value = items.value.filter(i => i.id !== productId)
  }

  /** Set the quantity of a cart item directly. */
  const updateQuantity = (productId, quantity) => {
    const item = items.value.find(i => i.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeItem(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  /** Empty the entire cart. */
  const clearCart = () => {
    items.value = []
  }

  return { items, total, itemCount, addItem, removeItem, updateQuantity, clearCart }
})
